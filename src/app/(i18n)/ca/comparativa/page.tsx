import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Comparativa from "@/components/Comparativa";
import LegalStrip from "@/components/LegalStrip";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("ca", "/comparativa",
  "Quant costa una web de veritat: comparativa amb preus reals · WebProDev",
  "Comparació objectiva per models —fes-ho tu (Wix, IONOS, Arsys), mercat freelance (Fiverr, Upwork), agència amb tarifa (PROWEB), agències sense tarifa i el taller— amb els preus publicats a les seves pròpies pàgines, enllaçats i datats (08-08-2026). Sense fum: cada model té el seu moment.");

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
