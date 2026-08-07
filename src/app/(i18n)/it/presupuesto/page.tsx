import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Presupuesto from "@/components/Presupuesto";
import LegalStrip from "@/components/LegalStrip";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("it", "/presupuesto",
  "La calcolatrice — preventivo orientativo con prezzi congelati · WebProDev",
  "Quanto costa un sito web a Barcellona e Catalogna? Calcola la tua forbice in un minuto con i prezzi pubblici e congelati del laboratorio: landing da 600€, sito con funzioni 1.200€, IA su misura da 2.500€, manutenzione 100€/mese. Senza registrazione né sorprese.");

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
