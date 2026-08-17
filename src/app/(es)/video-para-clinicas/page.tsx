import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Voces from "@/components/Voces";
import LegalStrip from "@/components/LegalStrip";
import { hreflangMap } from "@/lib/i18n";

// v3.94.30 (auditoría 2.2): el servicio de vídeo para redes se traslada
// aquí — es un producto distinto para un comprador distinto; en la home
// diluía el mensaje dental. Se enlaza desde precios (plan C).
export const metadata: Metadata = {
  title: "Vídeo para las redes de tu clínica — WebProDev",
  description: "3 vídeos al mes para las redes de tu clínica dental: guion, generación con IA y montaje. Tu marca, tu tono, tu barrio.",
  alternates: { canonical: "/video-para-clinicas", languages: hreflangMap("/video-para-clinicas") },
  robots: process.env.WPD_NOINDEX === "1" ? { index: false, follow: false } : { index: true, follow: true },
};

export default function Page() {
  return (
    <>
      <Nav base="/" />
      <main id="contenido" className="pt-24 md:pt-28">
        <Voces />
      </main>
      <LegalStrip />
    </>
  );
}
