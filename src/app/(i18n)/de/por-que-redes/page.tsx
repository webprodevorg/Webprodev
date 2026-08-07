import type { Metadata } from "next";
import Nav from "@/components/Nav";
import GuiaRedes from "@/components/GuiaRedes";
import LegalStrip from "@/components/LegalStrip";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("de", "/por-que-redes",
  'Social Media ohne Nebel — warum Konstanz die Eile schlägt · WebProDev',
  'Was der Algorithmus wirklich belohnt (Konstanz, vertikale Videos mit Untertiteln, Unterhaltung), was die meisten tun und warum sie stillstehen, und was hier jeden Monat passiert. Keine Viral-Versprechen: Methode in klaren Worten und Belege in echten Zahlen.');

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
