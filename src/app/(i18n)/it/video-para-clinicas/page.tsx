import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Voces from "@/components/Voces";
import LegalStrip from "@/components/LegalStrip";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("it", "/video-para-clinicas",
  "Video per i social della tua clinica — WebProDev",
  "3 video al mese per i social della tua clinica dentale: sceneggiatura, generazione con IA e montaggio. Il tuo brand, il tuo tono, il tuo quartiere.");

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
