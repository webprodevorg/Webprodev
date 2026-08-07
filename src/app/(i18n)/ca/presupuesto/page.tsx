import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Presupuesto from "@/components/Presupuesto";
import LegalStrip from "@/components/LegalStrip";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("ca", "/presupuesto",
  "La calculadora — pressupost orientatiu amb preus congelats · WebProDev",
  "Quant costa una pàgina web a Barcelona i Catalunya? Calcula la teva forquilla en un minut amb els preus públics i congelats del taller: landing des de 600€, web amb funcions 1.200€, IA a mida des de 2.500€, manteniment 100€/mes. Sense registre ni sorpreses.");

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
