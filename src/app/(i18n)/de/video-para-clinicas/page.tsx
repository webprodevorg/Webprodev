import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Voces from "@/components/Voces";
import LegalStrip from "@/components/LegalStrip";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("de", "/video-para-clinicas",
  "Video für die Kanäle deiner Praxis — WebProDev",
  "3 Videos im Monat für die Kanäle deiner Zahnarztpraxis: Skript, KI-Generierung und Schnitt. Deine Marke, dein Ton, dein Viertel.");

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
