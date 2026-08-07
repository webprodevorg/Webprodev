import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Test from "@/components/Test";
import LegalStrip from "@/components/LegalStrip";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("fr", "/test",
  "Le test — ton site t'amène des clients ou te les enlève ? · WebProDev",
  "Diagnostic web gratuit pour les commerces de Barcelone et de Catalogne : test adapté à ton secteur + radiographie mesurée de ton site (vitesse Google, SEO, GEO pour ChatGPT, fuites de clients et sécurité publique). Sans inscription, rien n'est enregistré, résultat en quelques minutes.");

export default function Page() {
  return (
    <>
      <Nav base="/" />
      <main id="contenido" className="px-6 pb-32 pt-32 md:px-12 md:pt-44">
        <Test />
        <LegalStrip className="mt-20" />
      </main>
    </>
  );
}
