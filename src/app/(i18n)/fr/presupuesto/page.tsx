import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Presupuesto from "@/components/Presupuesto";
import LegalStrip from "@/components/LegalStrip";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("fr", "/presupuesto",
  "La calculette — devis indicatif à prix gelés · WebProDev",
  "Combien coûte un site web à Barcelone et en Catalogne ? Calcule ta fourchette en une minute avec les prix publics et gelés de l'atelier : landing à partir de 600€, site avec fonctions 1.200€, IA sur mesure à partir de 2.500€, maintenance 100€/mois. Sans inscription ni surprise.");

export default function Page() {
  return (
    <>
      <Nav base="/" />
      <main id="contenido" className="px-6 pb-32 pt-32 md:px-12 md:pt-44">
        <Presupuesto />
        <LegalStrip className="mt-20" />
      </main>
    </>
  );
}
