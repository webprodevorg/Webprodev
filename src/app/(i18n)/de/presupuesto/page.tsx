import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Presupuesto from "@/components/Presupuesto";
import LegalStrip from "@/components/LegalStrip";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("de", "/presupuesto",
  "Der Rechner — grober Kostenvoranschlag auf eingefrorenen Preisen · WebProDev",
  "Was kostet eine Website in Barcelona und Katalonien? Rechne deinen Rahmen in einer Minute mit den öffentlichen, eingefrorenen Preisen der Werkstatt: Landing ab 600€, Website mit Funktionen 1.200€, maßgeschneiderte KI ab 2.500€, Wartung 100€/Monat. Ohne Anmeldung, ohne Überraschungen.");

export default function Page() {
  return (
    <>
      <Nav base="/" />
      <main id="contenido" className="px-6 pb-32 pt-32 md:px-12 md:pt-44">
        <Presupuesto />
        <LegalStrip className="mt-20" />
      </main>
    </>
  );
}
