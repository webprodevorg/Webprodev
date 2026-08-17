import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Galeria from "@/components/Galeria";
import LegalStrip from "@/components/LegalStrip";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("fr", "/el-taller",
  "L'atelier — WebProDev",
  "L'endroit où travaille Gerard : projets, processus et le mur de l'atelier.");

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
