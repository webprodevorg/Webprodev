import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CASOS, NEXT_CASO, getCaso } from "@/lib/casos";
import { hreflangMap, withLang } from "@/lib/i18n";
import CasoView from "@/components/CasoView";
import Nav from "@/components/Nav";
import { CursorFX, SmoothScroll } from "@/components/fx";

const LANG = "ca" as const;
const EXP = "expedient";

export function generateStaticParams() {
  return CASOS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata(props: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const params = await props.params;
  const c = getCaso(params.slug, LANG);
  if (!c) return { title: `${EXP} — WebProDev` };
  const title = `${c.name} — ${EXP} · WebProDev`;
  const desc = `${c.resultado} — ${c.sector} · ${c.lugar}.`;
  const canonical = withLang(LANG, `/casos/${c.slug}`);
  return {
    title,
    description: desc,
    alternates: { canonical, languages: hreflangMap(`/casos/${c.slug}`) },
    openGraph: {
      type: "article",
      title,
      description: desc,
      url: `https://webprodev.eu${canonical}`,
      images: [{ url: c.cover, width: 1200, height: 675, alt: `${c.name} — ${c.sector}` }],
    },
    twitter: { card: "summary_large_image", title, description: desc },
    robots: process.env.WPD_NOINDEX === "1" ? { index: false, follow: false } : { index: true, follow: true },
  };
}

export default async function CasoPage(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const caso = getCaso(params.slug, LANG);
  if (!caso) notFound();
  const siguiente = getCaso(NEXT_CASO[caso.slug], LANG)!;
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
