import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LandingCiudadDental from "@/components/LandingCiudadDental";
import { CIUDADES_DENTAL, ciudadPorSlug } from "@/lib/ciudadesDental";
import { pageMeta } from "@/lib/page-meta";

export const dynamicParams = false;

export function generateStaticParams() {
  return CIUDADES_DENTAL.map((c) => ({ ciudad: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ ciudad: string }>;
}): Promise<Metadata> {
  const { ciudad } = await params;
  const c = ciudadPorSlug(ciudad);
  if (!c) return { title: "WebProDev", robots: { index: false, follow: false } };
  const path = `/sectores/clinicas-dentales/${c.slug}`;
  return pageMeta("ca", path,
    `Disseny web per a clíniques dentals a ${c.nombre} · Catalunya — WebProDev`,
    `Webs a mida per a clíniques dentals a ${c.nombre} (${c.n} clíniques autoritzades, Generalitat): cites online, assistent 24/7, SEO local. 1.200 € tancats per escrit, 90/100 o no la pagues.`);
}

export default async function Page({ params }: { params: Promise<{ ciudad: string }> }) {
  const { ciudad } = await params;
  const c = ciudadPorSlug(ciudad);
  if (!c) notFound();
  return <LandingCiudadDental lang="ca" slug={ciudad} />;
}
