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
  return pageMeta("en", path,
    `Dental clinic websites in ${c.nombre} · Catalonia — WebProDev`,
    `Custom websites for dental clinics in ${c.nombre} (${c.n} authorised clinics, Generalitat): online bookings, 24/7 assistant, local SEO. €1,200 in writing, 90/100 or you don't pay.`);
}

export default async function Page({ params }: { params: Promise<{ ciudad: string }> }) {
  const { ciudad } = await params;
  const c = ciudadPorSlug(ciudad);
  if (!c) notFound();
  return <LandingCiudadDental lang="en" slug={ciudad} />;
}
