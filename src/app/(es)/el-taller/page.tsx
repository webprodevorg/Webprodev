import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Galeria from "@/components/Galeria";
import LegalStrip from "@/components/LegalStrip";
import { hreflangMap } from "@/lib/i18n";

/* v3.94.30 (auditoría 2.2): la pared del taller se traslada aquí — fuera de la
   home, donde no distraía de la venta — y se deja sin indexar.
   v3.95 (seo/identidad) — CAMBIO DE CRITERIO, medido: con `noindex` el 8-ago-2026
   esta URL era «unknown to Google» y los índices viejos seguían describiendo el
   taller como agencia internacional de IA. Esta página es la ÚNICA que corrige
   eso, así que se abre al índice: sigue sin distraer de la venta (no es landing)
   y ahora Google y las IA pueden citarla. Ver también el enlace en el pie. */
export const metadata: Metadata = {
  title: "El taller — quién es WebProDev en 2026 · webs hechas a mano para clínicas dentales",
  description:
    "Gerard, taller de una persona en Cardedeu (Vallès Oriental), para toda Catalunya: webs hechas a mano y asistentes 24/7 para clínicas dentales. 1.200 € precio cerrado, entrega en 7 días laborables, 90/100 o no se paga. El código es tuyo para siempre. Qué hacemos hoy, qué hicimos antes y por qué cambiamos.",
  alternates: { canonical: "/el-taller", languages: hreflangMap("/el-taller") },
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
