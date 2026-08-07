import type { Metadata } from "next";
import LegalShortPage from "@/components/LegalShortPage";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("it", "/legal/privacidad",
  "Informativa privacy (sintesi) · WebProDev",
  "Sintesi in italiano della privacy policy di webprodev.eu: quali dati trattiamo, perché, con chi e i tuoi diritti GDPR. Il testo completo è quello in spagnolo.");

export default function Page() {
  return <LegalShortPage lang="it" doc="privacidad" />;
}
