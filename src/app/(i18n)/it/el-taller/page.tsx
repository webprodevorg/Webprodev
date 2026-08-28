import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Galeria from "@/components/Galeria";
import LegalStrip from "@/components/LegalStrip";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("it", "/el-taller",
  "Lo studio — chi è WebProDev nel 2026 · siti fatti a mano per cliniche odontoiatriche",
  "Gerard, uno studio di una persona a Cardedeu (Vallès Oriental) per tutta la Catalogna: siti fatti a mano e assistenti 24/7 per cliniche odontoiatriche. 1.200 € prezzo chiuso, consegna in 7 giorni lavorativi, 90/100 o non paghi.");

export default function Page() {
  return (
    <>
      <Nav base="/" />
      <main id="contenido" className="pt-24 md:pt-28">
        <Galeria />
      </main>
      <LegalStrip />
    </>
  );
}
