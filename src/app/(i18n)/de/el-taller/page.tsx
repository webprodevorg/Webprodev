import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Galeria from "@/components/Galeria";
import LegalStrip from "@/components/LegalStrip";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("de", "/el-taller",
  "Das Studio — wer WebProDev 2026 ist · handgemachte Websites für Zahnarztpraxen",
  "Gerard, ein Ein-Personen-Studio in Cardedeu (Vallès Oriental) für ganz Katalonien: handgemachte Websites und 24/7-Assistenten für Zahnarztpraxen. 1.200 € Festpreis, Lieferung in 7 Werktagen, 90/100 oder Sie zahlen nicht.");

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
