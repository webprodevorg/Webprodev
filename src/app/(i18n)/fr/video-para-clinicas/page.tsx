import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Voces from "@/components/Voces";
import LegalStrip from "@/components/LegalStrip";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("fr", "/video-para-clinicas",
  "Vidéo pour les réseaux de ta clinique — WebProDev",
  "3 vidéos par mois pour les réseaux de ta clinique dentaire : script, génération IA et montage. Ta marque, ton ton, ton quartier.");

export default function Page() {
  return (
    <>
      <Nav base="/" />
      <main id="contenido" className="pt-24 md:pt-28">
        <Voces />
      </main>
      <LegalStrip />
    </>
  );
}
