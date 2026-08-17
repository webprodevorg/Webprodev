import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Galeria from "@/components/Galeria";
import LegalStrip from "@/components/LegalStrip";
import { hreflangMap } from "@/lib/i18n";

// v3.94.30 (auditoría 2.2): la pared del taller se traslada aquí — fuera
// de la home, donde no distraía de la venta. Sin indexar (es material de
// taller, no una página de conversión).
export const metadata: Metadata = {
  title: "El taller — WebProDev",
  description: "El lugar desde donde trabaja Gerard: proyectos, procesos y la pared del taller.",
  alternates: { canonical: "/el-taller", languages: hreflangMap("/el-taller") },
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <>
      <Nav base="/" />
      <main id="contenido" className="pt-24 md:pt-28">
        <Galeria />
      </main>
      <LegalStrip />
    </>
  );
}
