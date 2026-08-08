import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Comparativa from "@/components/Comparativa";
import LegalStrip from "@/components/LegalStrip";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("fr", "/comparativa",
  "Combien coûte vraiment un site : comparatif honnête avec prix réels · WebProDev",
  "Comparaison objective par modèles —fais-le toi (Wix, IONOS, Arsys), places de marché freelance (Fiverr, Upwork), agence avec tarif public (PROWEB), agences sans tarif et l'atelier— avec les prix publiés sur leurs propres pages, liés et datés (08-08-2026). Sans fumée : chaque modèle a son moment.");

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
