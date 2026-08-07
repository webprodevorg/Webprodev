import type { Metadata } from "next";
import LegalShortPage from "@/components/LegalShortPage";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("de", "/legal/aviso-legal",
  "Impressum (Kurzfassung) · WebProDev",
  "Deutsche Kurzfassung des Impressums von webprodev.eu: Betreiber, Nutzungsbedingungen und geistiges Eigentum. Der vollständige, verbindliche Text steht auf Spanisch.");

export default function Page() {
  return <LegalShortPage lang="de" doc="aviso-legal" />;
}
