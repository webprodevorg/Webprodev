import type { Metadata } from "next";
import Nav from "@/components/Nav";
import GuiaWeb from "@/components/GuiaWeb";
import LegalStrip from "@/components/LegalStrip";
import { hreflangMap } from "@/lib/i18n";

export const metadata: Metadata = {
  title: 'La web, sin tecnicismos — segura, rápida y sin fricción · WebProDev',
  description: 'Por qué tu web tiene que ser segura (el candado), rápida (nota máxima en el medidor público de Google, compruébalo tú) y cómoda de usar; qué es la IA sin humo y cómo conseguir que Google te enseñe a tus clientes.',
  openGraph: {
    title: 'La web, sin tecnicismos — segura, rápida y sin fricción · WebProDev',
    description: 'Por qué tu web tiene que ser segura (el candado), rápida (nota máxima en el medidor público de Google, compruébalo tú) y cómoda de usar; qué es la IA sin humo y cómo conseguir que Google te enseñe a tus clientes.',
    url: "https://webprodev.eu/por-que-web",
  },
  alternates: { canonical: "/por-que-web", languages: hreflangMap("/por-que-web") },
  robots: process.env.WPD_NOINDEX === "1" ? { index: false, follow: false } : { index: true, follow: true },
};

export default function Page() {
  return (
    <>
      <Nav base="/" />
      <main id="contenido" className="px-6 pb-32 pt-32 md:px-12 md:pt-44">
        <GuiaWeb />
        <LegalStrip className="mt-20" />
      </main>
    </>
  );
}
