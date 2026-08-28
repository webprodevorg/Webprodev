import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Galeria from "@/components/Galeria";
import LegalStrip from "@/components/LegalStrip";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("fr", "/el-taller",
  "L’atelier — qui est WebProDev en 2026 · sites faits main pour cliniques dentaires",
  "Gerard, un atelier d’une personne à Cardedeu (Vallès Oriental) pour toute la Catalogne : sites faits main et assistants 24/7 pour cliniques dentaires. 1 200 € prix ferme, livraison en 7 jours ouvrés, 90/100 ou vous ne payez pas.");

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
