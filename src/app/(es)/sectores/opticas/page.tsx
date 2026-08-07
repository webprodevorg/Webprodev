import type { Metadata } from "next";
import OpticasPage from "@/components/OpticasPage";
import { hreflangMap } from "@/lib/i18n";

/* /sectores/opticas — v3.20 (mejora 1.6); v3.22: cuerpo compartido ×6 idiomas. */

export const metadata: Metadata = {
  title: "Diseño web para ópticas — que te encuentren y entren por la puerta · WebProDev",
  description:
    "Webs a medida para ópticas en Catalunya: SEO local para que te encuentren en tu ciudad, asistente que atiende 24/7 en cuatro idiomas y campaña ilustrada con IA. Caso real publicado, con resultados medidos y comprobables. Pago por hitos.",
  alternates: { canonical: "/sectores/opticas", languages: hreflangMap("/sectores/opticas") },
  openGraph: {
    title: "Diseño web para ópticas · WebProDev",
    description:
      "Que quien busca óptica en tu ciudad te encuentre a ti: web medida, SEO local y asistente 24/7. Caso real: una óptica de Cardedeu, medida en producción.",
    url: "https://webprodev.eu/sectores/opticas",
  },
  robots: process.env.WPD_NOINDEX === "1" ? { index: false, follow: false } : { index: true, follow: true },
};

export default function Page() {
  return <OpticasPage lang="es" />;
}
