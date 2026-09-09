import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { FONT_VARS, JS_INIT } from "@/lib/root-shared";
import "../globals.css";

/* Layout propio de /mail (fuera de los grupos de idioma): sin banner de
   cookies, sin JSON-LD, sin analítica — herramienta privada del taller.

   v3.101 (09-09-2026, a petición de Gerard): el buzón se lee con tipos de palo
   seco. La tipografía del sitio es Space Grotesk + Instrument Serif SOLO en
   cursiva + JetBrains Mono. En un sitio de escaparate queda bien; en una
   herramienta donde hay que LEER correos significaba esto:
     · el cuerpo de cada mensaje, en una serif de display inclinada a 15 px;
     · los asuntos, igual, a 17 px;
     · las etiquetas (`.lbl`), en mono MAYÚSCULA con 0,22em de espacio y
       bajadas a 9-10 px dentro del panel.
   La corrección vive AQUÍ y solo aquí: este layout es la raíz del panel, así
   que al redefinir las tres variables de fuente en su <html>, los `font-sans`,
   `font-serif` y `font-mono` de Tailwind resuelven a Arial/mono estándar
   DENTRO del buzón y siguen intactos en todo lo demás. MailApp y globals.css
   no se tocan: cero riesgo para la portada y el resto del sitio. */

const PALO_SECO = `Arial, "Helvetica Neue", Helvetica, "Liberation Sans", "DejaVu Sans", system-ui, sans-serif`;
const PALO_SECO_MONO = `"DejaVu Sans Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;

const VARIABLES: CSSProperties = {
  ["--sg" as string]: PALO_SECO, //   font-sans  → Arial
  ["--is" as string]: PALO_SECO, //   font-serif → Arial (antes: cursiva de display)
  ["--jm" as string]: PALO_SECO_MONO, // font-mono → mono estándar del sistema
};

/* Ajustes finos, todos colgados de .mail-legible (la clase del <body> de este
   layout): solo existen dentro del panel. */
const AJUSTES = `
/* la cursiva era lo que no se entendía: aquí todo recto */
.mail-legible .italic, .mail-legible em, .mail-legible i { font-style: normal; }
/* "ss01" es un juego glifos de Space Grotesk; con Arial no pinta nada */
.mail-legible { font-feature-settings: normal; text-rendering: optimizeLegibility; }
/* .lbl = mono 12,5 px + MAYÚSCULAS + 0,22em. En el buzón: frase normal, sin
   estirar las letras y nunca por debajo de 12 px (el umbral de Google móvil) */
.mail-legible .lbl { text-transform: none; letter-spacing: 0.01em; font-size: 12.5px; line-height: 1.45; }
.mail-legible .text-\\[9px\\], .mail-legible .text-\\[10px\\], .mail-legible .text-\\[11px\\] { font-size: 12px; }
/* lo que estaba al 50-60 % de tinta se veía lavado a 12 px */
.mail-legible .text-mute\\/50 { color: rgb(var(--mute) / .82); }
.mail-legible .text-mute\\/60 { color: rgb(var(--mute) / .88); }
.mail-legible .text-mute\\/70 { color: rgb(var(--mute) / .92); }
/* el cuerpo de los correos: un punto más de aire, 16 px, sin cursiva */
.mail-legible .mail-body { font-size: 16px; line-height: 1.72; }
@media (max-width: 640px) { .mail-legible .mail-body { font-size: 15.5px; line-height: 1.66; } }
/* los botones y campos del panel se ven mejor con las ligaduras de la mono
   desactivadas (los guiones de los IDs de mensaje se comían) */
.mail-legible input, .mail-legible textarea, .mail-legible button { font-variant-ligatures: none; }
`;

export const metadata: Metadata = {
  title: "Correo — WebProDev",
  robots: { index: false, follow: false },
};

export default function MailLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={FONT_VARS} style={VARIABLES} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: JS_INIT }} />
        <style dangerouslySetInnerHTML={{ __html: AJUSTES }} />
      </head>
      <body className="mail-legible">{children}</body>
    </html>
  );
}
