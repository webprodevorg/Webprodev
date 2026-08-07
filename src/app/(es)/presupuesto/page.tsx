import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Presupuesto from "@/components/Presupuesto";
import LegalStrip from "@/components/LegalStrip";

export const metadata: Metadata = {
  title: "La calculadora — presupuesto orientativo con precios congelados · WebProDev",
  description:
    "¿Cuánto cuesta una página web en Barcelona y Catalunya? Calcula tu horquilla en un minuto con los precios públicos y congelados del taller: landing desde 600€, web con funciones 1.200€, IA a medida desde 2.500€, mantenimiento 100€/mes. Sin registro ni sorpresas.",
  openGraph: {
    title: "La calculadora honesta — WebProDev",
    description: "Tu presupuesto orientativo en un minuto, con precios públicos y congelados.",
    url: "https://webprodev.eu/presupuesto",
  },
  alternates: { canonical: "/presupuesto" },
  // v3.11: la calculadora también se posiciona — imán de búsqueda.
  robots: process.env.WPD_NOINDEX === "1" ? { index: false, follow: false } : { index: true, follow: true },
};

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
