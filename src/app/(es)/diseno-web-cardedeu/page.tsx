import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Cardedeu from "@/components/Cardedeu";
import LegalStrip from "@/components/LegalStrip";
import { hreflangMap } from "@/lib/i18n";

const TITLE = "Diseño web en Cardedeu · Webs a medida sin plantillas — WebProDev";
const DESC = "Webs a medida para negocios de Cardedeu y el Vallès Oriental: rápidas de verdad, chatbot con IA, precio cerrado. Servicio presencial, del pueblo, sin plantillas.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  openGraph: { title: TITLE, description: DESC, url: "https://webprodev.eu/diseno-web-cardedeu" },
  alternates: { canonical: "/diseno-web-cardedeu", languages: hreflangMap("/diseno-web-cardedeu") },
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
