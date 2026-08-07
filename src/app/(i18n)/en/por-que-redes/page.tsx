import type { Metadata } from "next";
import Nav from "@/components/Nav";
import GuiaRedes from "@/components/GuiaRedes";
import LegalStrip from "@/components/LegalStrip";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("en", "/por-que-redes",
  'Social media, no smoke — why consistency beats hurry · WebProDev',
  'What the algorithm actually rewards (consistency, vertical subtitled video, conversation), what most people do and why they stall, and what happens here every month. No viral promises: method in plain words and proof in real numbers.');

export default function Page() {
  return (
    <>
      <Nav base="/" />
      <main id="contenido" className="px-6 pb-32 pt-32 md:px-12 md:pt-44">
        <GuiaRedes />
        <LegalStrip className="mt-20" />
      </main>
    </>
  );
}
