import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Galeria from "@/components/Galeria";
import LegalStrip from "@/components/LegalStrip";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("en", "/el-taller",
  "The studio — who WebProDev is in 2026 · hand-built websites for dental clinics",
  "Gerard, a one-person studio in Cardedeu (Vallès Oriental) serving all of Catalonia: hand-built websites and 24/7 assistants for dental clinics. €1,200 fixed price, delivered in 7 working days, 90/100 or you don't pay. The code stays yours forever.");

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
