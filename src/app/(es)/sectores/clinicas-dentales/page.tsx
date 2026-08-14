import type { Metadata } from "next";
import ClinicasDentalesPage from "@/components/ClinicasDentalesPage";
import { hreflangMap } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Diseño web para clínicas dentales · Barcelona y Catalunya — WebProDev",
  description:
    "Webs a medida para clínicas dentales: citas online, asistente con IA 24/7 y SEO local por ciudad (Barcelona, Cardedeu, Granollers, Girona…). Precio cerrado por escrito, medido con la herramienta pública de Google. Sin plantillas.",
  alternates: { canonical: "/sectores/clinicas-dentales", languages: hreflangMap("/sectores/clinicas-dentales") },
  openGraph: {
    title: "Diseño web para clínicas dentales · WebProDev",
    description:
      "Que quien busque dentista en tu ciudad te encuentre a ti: web medida, citas online, asistente 24/7 y SEO local.",
    url: "https://webprodev.eu/sectores/clinicas-dentales",
  },
  robots: process.env.WPD_NOINDEX === "1" ? { index: false, follow: false } : { index: true, follow: true },
};

export default function Page() {
  return <ClinicasDentalesPage lang="es" />;
}
