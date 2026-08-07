import type { Metadata } from "next";
import Nav from "@/components/Nav";
import GuiaWeb from "@/components/GuiaWeb";
import LegalStrip from "@/components/LegalStrip";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("ca", "/por-que-web",
  'La web, sense tecnicismes — segura, ràpida i sense fricció · WebProDev',
  'Per què la teva web ha de ser segura (el cadenat), ràpida (nota màxima al mesurador públic de Google, comprova-ho tu) i còmoda de fer servir; què és la IA sense fum i com aconseguir que Google et mostri als teus clients.');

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
