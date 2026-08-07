import type { Metadata } from "next";
import LegalShortPage from "@/components/LegalShortPage";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("de", "/legal/privacidad",
  "Datenschutzerklärung (Kurzfassung) · WebProDev",
  "Deutsche Kurzfassung der Datenschutzerklärung von webprodev.eu: welche Daten, warum, mit wem — und deine DSGVO-Rechte. Volltext auf Spanisch.");

export default function Page() {
  return <LegalShortPage lang="de" doc="privacidad" />;
}
