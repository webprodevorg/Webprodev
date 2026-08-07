import type { Metadata } from "next";
import LegalShortPage from "@/components/LegalShortPage";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("it", "/legal/aviso-legal",
  "Avviso legale (sintesi) · WebProDev",
  "Sintesi in italiano dell'avviso legale di webprodev.eu: titolare, condizioni d'uso e proprietà intellettuale. Il testo completo e vincolante è quello in spagnolo.");

export default function Page() {
  return <LegalShortPage lang="it" doc="aviso-legal" />;
}
