import type { Metadata } from "next";
import Nav from "@/components/Nav";
import GuiaRedes from "@/components/GuiaRedes";
import LegalStrip from "@/components/LegalStrip";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("fr", "/por-que-redes",
  'Les réseaux, sans fumée — pourquoi la constance bat la hâte · WebProDev',
  "Ce que l'algorithme récompense vraiment (constance, vidéo verticale sous-titrée, conversation), ce que fait la majorité et pourquoi elle cale, et ce qui se passe ici chaque mois. Sans promesse de buzz : la méthode en mots simples et des preuves en vrais chiffres.");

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
