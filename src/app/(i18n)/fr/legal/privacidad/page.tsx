import type { Metadata } from "next";
import LegalShortPage from "@/components/LegalShortPage";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("fr", "/legal/privacidad",
  "Politique de confidentialité (résumé) · WebProDev",
  "Résumé en français de la politique de confidentialité de webprodev.eu : quelles données, pourquoi, avec qui — et tes droits RGPD. Texte complet en espagnol.");

export default function Page() {
  return <LegalShortPage lang="fr" doc="privacidad" />;
}
