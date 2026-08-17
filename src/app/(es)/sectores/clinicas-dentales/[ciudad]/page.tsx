import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LandingCiudadDental from "@/components/LandingCiudadDental";
import { hreflangMap } from "@/lib/i18n";
import { CIUDADES_DENTAL, ciudadPorSlug } from "@/lib/ciudadesDental";

/* Landings ciudad × dental (auditoría 5.2, v3.94.37): una URL por ciudad.
   Si añades una ciudad a CIUDADES_DENTAL, entra sola aquí y en el sitemap. */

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
  return {
    title: `Diseño web para clínicas dentales en ${c.nombre} · Cataluña — WebProDev`,
    description: `Webs a medida para clínicas dentales en ${c.nombre} (${c.n} clínicas autorizadas, Generalitat): citas online, asistente 24/7, SEO local. 1.200 € cerrados por escrito, 90/100 o no la pagas.`,
    alternates: { canonical: path, languages: hreflangMap(path) },
    openGraph: {
      title: `Diseño web para clínicas dentales en ${c.nombre} · WebProDev`,
      description: `Que quien busque dentista en ${c.nombre} te encuentre a ti: web medida, citas online, asistente 24/7 y SEO local.`,
      url: `https://webprodev.eu${path}`,
    },
    robots: process.env.WPD_NOINDEX === "1" ? { index: false, follow: false } : { index: true, follow: true },
  };
}

export default async function Page({ params }: { params: Promise<{ ciudad: string }> }) {
  const { ciudad } = await params;
  const c = ciudadPorSlug(ciudad);
  if (!c) notFound();
  return <LandingCiudadDental lang="es" slug={ciudad} />;
}
