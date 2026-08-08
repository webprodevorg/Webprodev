import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Comparativa from "@/components/Comparativa";
import LegalStrip from "@/components/LegalStrip";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta("it", "/comparativa",
  "Quanto costa davvero un sito: confronto onesto con prezzi reali · WebProDev",
  "Confronto oggettivo per modelli —fai da te (Wix, IONOS, Arsys), marketplace freelance (Fiverr, Upwork), agenzia con tariffario (PROWEB), agenzie senza tariffario e il laboratorio— con i prezzi pubblicati sulle loro stesse pagine, linkati e datati (8-08-2026). Senza fumo: ogni modello ha il suo momento.");

export default function Page() {
  return (
    <>
      <Nav base="/" />
      <main id="contenido" className="px-6 pb-32 pt-32 md:px-12 md:pt-44">
        <Comparativa />
        <LegalStrip className="mt-20" />
      </main>
    </>
  );
}
