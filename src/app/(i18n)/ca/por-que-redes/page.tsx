import type { Metadata } from "next";
import Nav from "@/components/Nav";
import GuiaRedes from "@/components/GuiaRedes";
import LegalStrip from "@/components/LegalStrip";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("ca", "/por-que-redes",
  'Les xarxes, sense fum — per què la constància guanya la pressa · WebProDev',
  "Què premia l'algorisme de veritat (constància, vídeo vertical amb subtítols, conversa), què fa la majoria i per què s'encalla, i què passa aquí cada mes. Sense promeses de viral: mètode explicat en cristià i proves amb xifres reals.");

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
