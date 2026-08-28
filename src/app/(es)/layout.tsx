import type { Metadata, Viewport } from "next";
import CookieBanner from "@/components/CookieBanner";
import EntidadJsonLd from "@/components/EntidadJsonLd";
import { FONT_VARS, JS_INIT, ANALYTICS_INIT } from "@/lib/root-shared";
import { hreflangMap } from "@/lib/i18n";
import "../globals.css";

// v3.55: la propia radiografía lo medía largo (title 79 / desc 353 — Google
// los corta en los resultados). Ahora 64 y 170, mismo mensaje, sin humo.
const TITLE = "Diseño web para clínicas dentales · Barcelona y Catalunya — WebProDev";
const DESC =
  "Webs a medida para clínicas dentales: citas online, asistente 24/7 y SEO local. Precio cerrado por escrito. Barcelona y toda Catalunya.";

export const metadata: Metadata = {
  metadataBase: new URL("https://webprodev.eu"),
  title: TITLE,
  description: DESC,

  openGraph: {
    type: "website",
    locale: "es_ES",
    alternateLocale: ["ca_ES"],
    siteName: "WebProDev",
    title: TITLE,
    description:
      "Taller de webs de una persona (Cardedeu) para toda Catalunya: webs hechas a mano para clínicas dentales — citas con un dedo, asistente 24/7 con tus precios y SEO local. 1.200 € cerrados por escrito y 90/100 garantizados o no se paga.",
    url: "https://webprodev.eu",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description:
      "Sin plantillas ni humo: código hecho a mano, precio cerrado y medidas públicas (la herramienta de Google) delante de ti.",
  },
  // v3.11: indexable por defecto (objetivo: aparecer). WPD_NOINDEX=1 lo
  // apaga para cualquier entorno de staging si hiciera falta.
  robots:
    process.env.WPD_NOINDEX === "1"
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
        },
  /* v3.95b (SERP): Google quiere un icono cuadrado de >=48px en URL estable.
  /icon.png (PNG 512x512, ya servido por Next) es el mejor candidato y va
  primero; /favicon.ico pasa a ser el ICO real de public/ porque se ha
  borrado src/app/favicon.ico (era un PNG 32x32 y su ruta de convención
  tapaba el fichero bueno de public/). */
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
      { url: "/favicon.ico", type: "image/x-icon", sizes: "48x48 96x96 144x144 192x192 256x256" },
      { url: "/icon-48x48.png", type: "image/png", sizes: "48x48" },
      { url: "/icon-192x192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: { url: "/apple-icon.png", type: "image/png", sizes: "180x180" },
  },
  manifest: "/site.webmanifest",
  // v3.20 (1.1): canonical explícita por página. v3.22: hreflang de los 6
  // idiomas + x-default en TODAS las rutas.
  alternates: {
    canonical: "https://webprodev.eu/", // v3.94.31 (auditoría 1.7): barra final — coherente con el JSON-LD
    languages: hreflangMap("/"),
    types: { "application/rss+xml": "https://webprodev.eu/rss.xml" },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF9F6" },
    { media: "(prefers-color-scheme: dark)", color: "#0C0A10" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayoutES({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={FONT_VARS} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: JS_INIT }} />
        {ANALYTICS_INIT && <script dangerouslySetInnerHTML={{ __html: ANALYTICS_INIT }} />}
      </head>
      <body>
        <a href="#contenido" className="skip">
          Saltar al contenido
        </a>
        {children}
        <CookieBanner />
        <EntidadJsonLd />
      </body>
    </html>
  );
}
