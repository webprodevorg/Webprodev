import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CASOS, NEXT_CASO, getCaso } from "@/lib/casos";
import { caPath } from "@/lib/i18n";
import CasoView from "@/components/CasoView";
import Nav from "@/components/Nav";
import { CursorFX, SmoothScroll } from "@/components/fx";

export function generateStaticParams() {
  return CASOS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata(props: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const params = await props.params;
  const c = getCaso(params.slug);
  if (!c) return { title: "Expediente — WebProDev" };
  /* v3.20 (mejoras 1.1 + 1.7): canonical y OG propios por caso — la card viaja
     por WhatsApp con el dato VERIFICABLE del expediente, nunca con humo. */
  const title = `${c.name} — expediente · WebProDev`;
  const desc = `${c.resultado} — ${c.sector} en ${c.lugar}.`;
  const url = `https://webprodev.eu/casos/${c.slug}`;
  return {
    title,
    description: desc,
    alternates: {
      canonical: `/casos/${c.slug}`,
      // v3.21: hreflang es/ca/x-default en esta ruta
      languages: { es: `/casos/${c.slug}`, ca: caPath(`/casos/${c.slug}`), "x-default": `/casos/${c.slug}` },
    },
    openGraph: {
      type: "article",
      title,
      description: desc,
      url,
      images: [{ url: c.cover, width: 1200, height: 675, alt: `${c.name} — ${c.sector}` }],
    },
    twitter: { card: "summary_large_image", title, description: desc },
    robots: process.env.WPD_NOINDEX === "1" ? { index: false, follow: false } : { index: true, follow: true },
  };
}

export default async function CasoPage(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const caso = getCaso(params.slug);
  if (!caso) notFound();
  const siguiente = getCaso(NEXT_CASO[caso.slug])!;
  const idx = CASOS.findIndex((c) => c.slug === caso.slug);

  return (
    <>
      <CursorFX />
      <SmoothScroll />
      <Nav base="/" />
      <main id="contenido">
        <CasoView caso={caso} siguiente={siguiente} idx={idx} />
      </main>
    </>
  );
}
