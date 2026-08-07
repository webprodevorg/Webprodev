import type { Metadata } from "next";
import LegalShortPage from "@/components/LegalShortPage";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("de", "/legal/cookies",
  "Cookie-Richtlinie (Kurzfassung) · WebProDev",
  "Deutsche Kurzfassung: webprodev.eu nutzt keine Tracking-Cookies, keine Analytics, keine Werbung. Nur technischer Lokalspeicher, der deinen Browser nie verlässt.");

export default function Page() {
  return <LegalShortPage lang="de" doc="cookies" />;
}
