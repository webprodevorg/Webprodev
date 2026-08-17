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
  return pageMeta("it", path,
    `Siti web per cliniche dentistiche a ${c.nombre} · Catalogna — WebProDev`,
    `Siti su misura per cliniche dentistiche a ${c.nombre} (${c.n} cliniche autorizzate, Generalitat): prenotazioni online, assistente 24/7, SEO locale. 1.200 € per iscritto, 90/100 o non lo paghi.`);
}

export default async function Page({ params }: { params: Promise<{ ciudad: string }> }) {
  const { ciudad } = await params;
  const c = ciudadPorSlug(ciudad);
  if (!c) notFound();
  return <LandingCiudadDental lang="it" slug={ciudad} />;
}
