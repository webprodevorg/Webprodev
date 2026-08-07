import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Test from "@/components/Test";
import LegalStrip from "@/components/LegalStrip";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("de", "/test",
  "Der Test — bringt deine Website Kunden oder vertreibt sie? · WebProDev",
  "Kostenlose Website-Diagnose für Geschäfte in Barcelona und Katalonien: Test, angepasst an deine Branche + gemessenes Röntgenbild deiner Website (Google-Geschwindigkeit, SEO, GEO für ChatGPT, Kunden-Lecks und öffentliche Sicherheit). Ohne Anmeldung, nichts wird gespeichert, Ergebnis in Minuten.");

export default function Page() {
  return (
    <>
      <Nav base="/" />
      <main id="contenido" className="px-6 pb-32 pt-32 md:px-12 md:pt-44">
        <Test />
        <LegalStrip className="mt-20" />
      </main>
    </>
  );
}
