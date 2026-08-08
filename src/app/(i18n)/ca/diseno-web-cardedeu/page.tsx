import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Cardedeu from "@/components/Cardedeu";
import LegalStrip from "@/components/LegalStrip";
import { hreflangMap } from "@/lib/i18n";

const TITLE = "Disseny web Cardedeu · Webs a mida sense plantilles — WebProDev";
const DESC = "Webs a mida per a negocis de Cardedeu i el Vallès Oriental: ràpides de veritat, xatbot amb IA, preu tancat. Servei presencial, del poble, sense plantilles.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  openGraph: { title: TITLE, description: DESC, url: "https://webprodev.eu/ca/diseno-web-cardedeu" },
  alternates: { canonical: "/ca/diseno-web-cardedeu", languages: hreflangMap("/diseno-web-cardedeu") },
  robots: process.env.WPD_NOINDEX === "1" ? { index: false, follow: false } : { index: true, follow: true },
};

export default function Page() {
  return (
    <>
      <Nav base="/" />
      <main id="contenido" className="px-6 pb-32 pt-32 md:px-12 md:pt-44">
        <Cardedeu />
        <LegalStrip className="mt-20" />
      </main>
    </>
  );
}
