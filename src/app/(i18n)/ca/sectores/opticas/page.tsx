import type { Metadata } from "next";
import OpticasPage from "@/components/OpticasPage";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("ca", "/sectores/opticas",
  "Disseny web per a òptiques — que et trobin i entrin per la porta · WebProDev",
  "Webs a mida per a òptiques a Catalunya: SEO local perquè et trobin a la teva ciutat, assistent que atén 24/7 en quatre idiomes i campanya il·lustrada amb IA. Cas real publicat, amb resultats mesurats i comprovables. Pagament per fites.");

export default function Page() {
  return <OpticasPage lang="ca" />;
}
