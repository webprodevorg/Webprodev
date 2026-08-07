import type { Metadata } from "next";
import LegalShortPage from "@/components/LegalShortPage";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("it", "/legal/cookies",
  "Cookie policy (sintesi) · WebProDev",
  "Sintesi in italiano: webprodev.eu non usa cookie di tracciamento, analytics né pubblicità. Solo archiviazione locale tecnica che non esce dal tuo browser.");

export default function Page() {
  return <LegalShortPage lang="it" doc="cookies" />;
}
