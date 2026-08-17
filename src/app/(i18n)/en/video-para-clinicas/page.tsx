import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Voces from "@/components/Voces";
import LegalStrip from "@/components/LegalStrip";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("en", "/video-para-clinicas",
  "Video for your clinic's socials — WebProDev",
  "3 videos a month for your dental clinic's socials: script, AI generation and editing. Your brand, your tone, your neighbourhood.");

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
