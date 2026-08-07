import type { Metadata } from "next";
import OpticasPage from "@/components/OpticasPage";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("fr", "/sectores/opticas",
  "Création de sites pour opticiens — qu'on te trouve et qu'on entre dans ta boutique · WebProDev",
  "Sites sur mesure pour opticiens en Catalogne : SEO local pour être trouvé dans ta ville, assistant qui répond 24/7 en quatre langues et campagne illustrée par IA. Un cas réel en ligne, avec des résultats mesurés et vérifiables. Paiement par jalons.");

export default function Page() {
  return <OpticasPage lang="fr" />;
}
