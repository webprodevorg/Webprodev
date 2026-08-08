import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Comparativa from "@/components/Comparativa";
import LegalStrip from "@/components/LegalStrip";
import { hreflangMap } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Cuánto cuesta una web de verdad: comparativa con precios reales · WebProDev",
  description:
    "Comparación objetiva por modelos —hazlo tú (Wix, IONOS, Arsys), marketplace freelance (Fiverr, Upwork), agencia con tarifa (PROWEB), agencias sin tarifa y el taller— con los precios publicados en sus propias páginas, enlazados y fechados (8-08-2026). Sin humo: cada modelo tiene su momento.",
  openGraph: {
    title: "Cuánto cuesta una web de verdad: comparativa con precios reales · WebProDev",
    description:
      "Comparación objetiva por modelos —hazlo tú (Wix, IONOS, Arsys), marketplace freelance (Fiverr, Upwork), agencia con tarifa (PROWEB), agencias sin tarifa y el taller— con los precios publicados en sus propias páginas, enlazados y fechados (8-08-2026). Sin humo: cada modelo tiene su momento.",
    url: "https://webprodev.eu/comparativa",
  },
  alternates: { canonical: "/comparativa", languages: hreflangMap("/comparativa") },
  robots: process.env.WPD_NOINDEX === "1" ? { index: false, follow: false } : { index: true, follow: true },
};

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
