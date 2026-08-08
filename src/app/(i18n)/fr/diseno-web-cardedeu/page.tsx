import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Cardedeu from "@/components/Cardedeu";
import LegalStrip from "@/components/LegalStrip";
import { hreflangMap } from "@/lib/i18n";

const TITLE = "Création web Cardedeu · sur mesure, sans gabarits — WebProDev";
const DESC = "Sites sur mesure pour commerces de Cardedeu et du Vallès Oriental : vraiment rapides, chatbot IA, prix ferme. Service sur place, du village, sans gabarits.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  openGraph: { title: TITLE, description: DESC, url: "https://webprodev.eu/fr/diseno-web-cardedeu" },
  alternates: { canonical: "/fr/diseno-web-cardedeu", languages: hreflangMap("/diseno-web-cardedeu") },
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
