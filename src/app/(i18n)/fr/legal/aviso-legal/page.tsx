import type { Metadata } from "next";
import LegalShortPage from "@/components/LegalShortPage";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("fr", "/legal/aviso-legal",
  "Mentions légales (résumé) · WebProDev",
  "Résumé en français des mentions légales de webprodev.eu : éditeur, conditions d'utilisation et propriété intellectuelle. Le texte complet et contraignant est en espagnol.");

export default function Page() {
  return <LegalShortPage lang="fr" doc="aviso-legal" />;
}
