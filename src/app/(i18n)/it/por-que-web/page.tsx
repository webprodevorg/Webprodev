import type { Metadata } from "next";
import Nav from "@/components/Nav";
import GuiaWeb from "@/components/GuiaWeb";
import LegalStrip from "@/components/LegalStrip";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("it", "/por-que-web",
  'Il sito, senza tecnicismi — sicuro, veloce e senza attriti · WebProDev',
  "Perché il tuo sito deve essere sicuro (il lucchetto), veloce (voto massimo nel misuratore pubblico di Google, verificalo tu) e comodo da usare; cos'è l'IA senza fumo e come farti mostrare da Google ai tuoi clienti.");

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
