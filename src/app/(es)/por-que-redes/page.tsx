import type { Metadata } from "next";
import Nav from "@/components/Nav";
import GuiaRedes from "@/components/GuiaRedes";
import LegalStrip from "@/components/LegalStrip";
import { hreflangMap } from "@/lib/i18n";

export const metadata: Metadata = {
  title: 'Las redes, sin humo — por qué la constancia le gana a la prisa · WebProDev',
  description: 'Qué premia el algoritmo de verdad (constancia, vídeo vertical con subtítulos, conversación), qué hace la mayoría y por qué se estanca, y qué pasa aquí cada mes. Sin promesas de viral: método explicado en cristiano y pruebas con números reales.',
  openGraph: {
    title: 'Las redes, sin humo — por qué la constancia le gana a la prisa · WebProDev',
    description: 'Qué premia el algoritmo de verdad (constancia, vídeo vertical con subtítulos, conversación), qué hace la mayoría y por qué se estanca, y qué pasa aquí cada mes. Sin promesas de viral: método explicado en cristiano y pruebas con números reales.',
    url: "https://webprodev.eu/por-que-redes",
  },
  alternates: { canonical: "/por-que-redes", languages: hreflangMap("/por-que-redes") },
  robots: process.env.WPD_NOINDEX === "1" ? { index: false, follow: false } : { index: true, follow: true },
};

export default function Page() {
  return (
    <>
      <Nav base="/" />
      <main id="contenido" className="px-6 pb-32 pt-32 md:px-12 md:pt-44">
        <GuiaRedes />
        <LegalStrip className="mt-20" />
      </main>
    </>
  );
}
