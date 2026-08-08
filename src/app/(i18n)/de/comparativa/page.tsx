import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Comparativa from "@/components/Comparativa";
import LegalStrip from "@/components/LegalStrip";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("de", "/comparativa",
  "Was eine Website wirklich kostet: ehrlicher Vergleich mit echten Preisen · WebProDev",
  "Objektiver Vergleich nach Modellen —Selber machen (Wix, IONOS, Arsys), Freelancer-Marktplätze (Fiverr, Upwork), Agentur mit Preisliste (PROWEB), Agenturen ohne Preise und die Werkstatt— mit den Preisen von deren eigenen Seiten, verlinkt und datiert (08.08.2026). Ohne Nebel: Jedes Modell hat seinen Moment.");

export default function Page() {
  return (
    <>
      <Nav base="/" />
      <main id="contenido" className="px-6 pb-32 pt-32 md:px-12 md:pt-44">
        <Comparativa />
        <LegalStrip className="mt-20" />
      </main>
    </>
  );
}
