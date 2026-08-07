import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Test from "@/components/Test";
import LegalStrip from "@/components/LegalStrip";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("it", "/test",
  "Il test — il tuo sito ti porta clienti o te li porta via? · WebProDev",
  "Test web gratuito per attività di Barcellona e Catalogna: quiz adattato al tuo settore + radiografia misurata del tuo sito (velocità Google, SEO, GEO per ChatGPT, fughe di clienti e sicurezza pubblica). Senza registrazione, niente viene salvato, risultato in minuti.");

export default function Page() {
  return (
    <>
      <Nav base="/" />
      <main id="contenido" className="px-6 pb-32 pt-32 md:px-12 md:pt-44">
        <Test />
        <LegalStrip className="mt-20" />
      </main>
    </>
  );
}
