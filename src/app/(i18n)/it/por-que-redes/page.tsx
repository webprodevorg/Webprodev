import type { Metadata } from "next";
import Nav from "@/components/Nav";
import GuiaRedes from "@/components/GuiaRedes";
import LegalStrip from "@/components/LegalStrip";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("it", "/por-que-redes",
  'I social, senza fumo — perché la costanza batte la fretta · WebProDev',
  "Cosa premia davvero l'algoritmo (costanza, video verticali con sottotitoli, conversazione), cosa fanno quasi tutti e perché si arenano, e cosa succede qui ogni mese. Senza promesse di viralità: metodo in parole semplici e prove con numeri veri.");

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
