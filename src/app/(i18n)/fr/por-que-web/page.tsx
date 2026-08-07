import type { Metadata } from "next";
import Nav from "@/components/Nav";
import GuiaWeb from "@/components/GuiaWeb";
import LegalStrip from "@/components/LegalStrip";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("fr", "/por-que-web",
  'Le site, sans jargon — sûr, rapide et sans friction · WebProDev',
  "Pourquoi ton site doit être sûr (le cadenas), rapide (note maximale sur l'outil public de Google — vérifie-le toi-même) et confortable à utiliser ; ce qu'est vraiment l'IA, sans fumée, et comment faire pour que Google te montre à tes clients.");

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
