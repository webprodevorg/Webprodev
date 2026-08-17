import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Galeria from "@/components/Galeria";
import LegalStrip from "@/components/LegalStrip";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("it", "/el-taller",
  "Il laboratorio — WebProDev",
  "Il luogo da cui lavora Gerard: progetti, processi e la parete del laboratorio.");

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
