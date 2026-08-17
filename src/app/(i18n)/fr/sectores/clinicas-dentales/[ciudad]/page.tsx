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
  return pageMeta("fr", path,
    `Sites web pour cliniques dentaires à ${c.nombre} · Catalogne — WebProDev`,
    `Sites sur mesure pour cliniques dentaires à ${c.nombre} (${c.n} cliniques autorisées, Generalitat) : rendez-vous en ligne, assistant 24 h/24, SEO local. 1 200 € par écrit, 90/100 ou tu ne paies pas.`);
}

export default async function Page({ params }: { params: Promise<{ ciudad: string }> }) {
  const { ciudad } = await params;
  const c = ciudadPorSlug(ciudad);
  if (!c) notFound();
  return <LandingCiudadDental lang="fr" slug={ciudad} />;
}
