import type { Metadata } from "next";
import OpticasPage from "@/components/OpticasPage";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("de", "/sectores/opticas",
  "Webdesign für Optiker — gefunden werden und Kunden in den Laden holen · WebProDev",
  "Maßgeschneiderte Websites für Optiker in Katalonien: lokales SEO, damit man dich in deiner Stadt findet, ein Assistent, der 24/7 in vier Sprachen antwortet, und eine KI-illustrierte Kampagne. Ein echter, veröffentlichter Fall mit gemessenen, prüfbaren Ergebnissen. Meilenstein-Zahlungen.");

export default function Page() {
  return <OpticasPage lang="de" />;
}
