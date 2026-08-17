import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Voces from "@/components/Voces";
import LegalStrip from "@/components/LegalStrip";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("ca", "/video-para-clinicas",
  "Vídeo per a les xarxes de la teva clínica — WebProDev",
  "3 vídeos al mes per a les xarxes de la teva clínica dental: guió, generació amb IA i muntatge. La teva marca, el teu to, el teu barri.");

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
