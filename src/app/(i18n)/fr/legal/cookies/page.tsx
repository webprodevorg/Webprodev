import type { Metadata } from "next";
import LegalShortPage from "@/components/LegalShortPage";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("fr", "/legal/cookies",
  "Politique de cookies (résumé) · WebProDev",
  "Résumé en français : webprodev.eu n'utilise ni cookies de suivi, ni analytics, ni publicité. Seulement du stockage local technique qui ne quitte pas ton navigateur.");

export default function Page() {
  return <LegalShortPage lang="fr" doc="cookies" />;
}
