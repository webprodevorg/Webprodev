import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Test from "@/components/Test";
import LegalStrip from "@/components/LegalStrip";

export const metadata: Metadata = {
  title: "El test — ¿tu web te trae clientes o te los quita? · WebProDev",
  description:
    "Diagnóstico web gratuito para negocios de Barcelona y Catalunya: test adaptado a tu sector + radiografía medida de tu web (velocidad Google, SEO, GEO para ChatGPT, fugas de clientes y seguridad pública). Sin registro, nada se guarda, resultado en minutos.",
  openGraph: {
    title: "El test del taller — WebProDev",
    description: "¿Tu web te trae clientes o te los quita? Descúbrelo en 90 segundos.",
    url: "https://webprodev.eu/test",
  },
  alternates: { canonical: "/test" },
  // v3.11: la herramienta también se posiciona — es imán de búsqueda.
  robots: process.env.WPD_NOINDEX === "1" ? { index: false, follow: false } : { index: true, follow: true },
};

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
