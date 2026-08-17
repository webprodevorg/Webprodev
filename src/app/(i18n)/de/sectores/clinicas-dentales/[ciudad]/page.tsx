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
  return pageMeta("de", path,
    `Websites für Zahnarztpraxen in ${c.nombre} · Katalonien — WebProDev`,
    `Maßgeschneiderte Websites für Zahnarztpraxen in ${c.nombre} (${c.n} zugelassene Praxen, Generalitat): Online-Termine, 24/7-Assistent, lokales SEO. 1.200 € schriftlich, 90/100 oder du zahlst nicht.`);
}

export default async function Page({ params }: { params: Promise<{ ciudad: string }> }) {
  const { ciudad } = await params;
  const c = ciudadPorSlug(ciudad);
  if (!c) notFound();
  return <LandingCiudadDental lang="de" slug={ciudad} />;
}
