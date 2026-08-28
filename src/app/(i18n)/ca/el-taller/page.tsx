import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Galeria from "@/components/Galeria";
import LegalStrip from "@/components/LegalStrip";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("ca", "/el-taller",
  "El taller — qui és WebProDev el 2026 · webs fetes a mà per a clíniques dentals",
  "Gerard, un taller d'una persona a Cardedeu (Vallès Oriental) per a tota Catalunya: webs fetes a mà i assistents 24/7 per a clíniques dentals. 1.200 € preu tancat, lliurament en 7 dies laborables, 90/100 o no es paga. El codi és teu per sempre.");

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
