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
  keywords: [
    "diseño web Barcelona",
    "páginas web Catalunya",
    "SEO Cardedeu",
    "diseño web Cardedeu",
    "páginas web Cardedeu",
    "diseño web Vallès Oriental",
    "creador de webs",
    "creador de páginas web en Cataluña",
    "SEO local Catalunya",
    "página web para negocio precio",
    "diseño web autónomos",
    "cuánto cuesta una página web",
    "cuánto cuesta una página web en Barcelona",
    "web a medida",
    "web para restaurante reservas sin comisión",
    "web para clínica citas online",
    "diseño web clínicas dentales",
    "web para clínicas dentales",
    "página web dentista",
    "web dentista Barcelona",
    "chatbot WhatsApp negocio",
    "chatbot para negocio precio",
    "IA para pymes y autónomos",
    "mantenimiento web mensual precio",
    "mantenimiento web",
    "cómo aparecer en ChatGPT",
    "SEO local Barcelona",
    "web para pymes",
    "agencia IA Barcelona",
  ],
  openGraph: {
    type: "website",
    locale: "es_ES",
    alternateLocale: ["ca_ES"],
    siteName: "WebProDev",
    title: TITLE,
    description:
      "Estudio web independiente en Barcelona, para toda Catalunya. Webs a medida, chatbot con IA 24/7, mantenimiento mensual y vídeo con IA. Diseño de gran estudio, trato de artesano.",
    url: "https://webprodev.eu",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description:
      "Estudio web independiente en Barcelona. Webs a medida para Catalunya, chatbot con IA 24/7, mantenimiento mensual y vídeo con IA. Sin plantillas, sin humo.",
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
  // v3.20 (1.1): canonical explícita por página. v3.22: hreflang de los 6
  // idiomas + x-default en TODAS las rutas.
  alternates: {
    canonical: "/",
    languages: hreflangMap("/"),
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
