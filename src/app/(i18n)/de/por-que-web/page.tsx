import type { Metadata } from "next";
import Nav from "@/components/Nav";
import GuiaWeb from "@/components/GuiaWeb";
import LegalStrip from "@/components/LegalStrip";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("de", "/por-que-web",
  'Websites ohne Fachchinesisch — sicher, schnell und ohne Reibung · WebProDev',
  'Warum deine Website sicher sein muss (das Schloss), schnell (Bestnote in Googles öffentlichem Messwerkzeug — prüf es selbst) und bequem zu benutzen; was KI wirklich ist, ohne Nebel, und wie Google dich deinen Kunden zeigt.');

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
