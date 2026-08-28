// v3.22 — Shell y metadatos de los root layouts por idioma (ca/en/it/de/fr).
// El layout español, histórico, vive intacto en (es)/layout.tsx. Aquí se
// generan los demás a partir de UNA plantilla para que nunca diverjan.
import type { Metadata, Viewport } from "next";
import CookieBanner from "@/components/CookieBanner";
import EntidadJsonLd from "@/components/EntidadJsonLd";
import { ANALYTICS_INIT, FONT_VARS, JS_INIT } from "@/lib/root-shared";
import { OG_LOCALE, hreflangMap, type Lang } from "@/lib/i18n";
import "@/app/globals.css";

const SKIP: Record<Lang, string> = {
  es: "Saltar al contenido",
  ca: "Saltar al contingut",
  en: "Skip to content",
  it: "Salta al contenuto",
  de: "Zum Inhalt springen",
  fr: "Aller au contenu",
};

type HomeMeta = { title: string; desc: string; og: string; tw: string; kw: string[] };

const HOME_META: Record<Exclude<Lang, "es">, HomeMeta> = {
  ca: {
    title: "Webs per a clíniques dentals a Catalunya · 1.200 €, 7 dies — WebProDev",
    desc: "Webs a mida per a clíniques dentals: cites online, SEO local i assistent amb IA 24/7. Barcelona, Cardedeu, Granollers, Girona i tota Catalunya. Preu tancat per escrit. Sense plantilles, sense fum.",
    og: "Taller web de Cardedeu, per a tota Catalunya. Webs a mida per a clíniques dentals: cites amb un dit, assistent 24/7 amb els teus preus, SEO local. 1.200 € tancats per escrit i 90/100 garantits o no es paga.",
    tw: "Sense plantilles ni fum: codi fet a mà, preu tancat i mesures públiques (eina de Google) a la vista.",
    kw: ["disseny web Barcelona", "pàgines web Catalunya", "disseny web autònoms", "quant costa una pàgina web", "web a mida", "disseny web clíniques dentals", "web per a clínica dental", "pàgina web dentista", "xatbot WhatsApp negoci", "manteniment web mensual preu", "com aparèixer a ChatGPT", "SEO local Barcelona"],
  },
  en: {
    title: "Websites for dental clinics in Catalonia · €1,200, 7 days — WebProDev",
    desc: "Custom websites for dental clinics: online bookings, local SEO and a 24/7 AI assistant. Barcelona, Cardedeu, Granollers, Girona and all of Catalonia. Fixed price in writing. No templates, no hype.",
    og: "A one-person web studio (Cardedeu) serving all of Catalonia: hand-built websites for dental clinics — one-finger booking, a 24/7 assistant with your own prices, local SEO. €1,200 fixed in writing, 90/100 or you don't pay.",
    tw: "No templates, no hype: hand-made code, a fixed price and public measurements (Google's own tool) shown live.",
    kw: ["web design Barcelona", "custom websites Catalonia", "web design freelancers", "how much does a website cost", "custom website", "dental clinic website design", "websites for dentists", "dental website Barcelona", "chatbot WhatsApp business", "AI for small businesses", "monthly website maintenance price", "how to appear in ChatGPT", "local SEO Barcelona"],
  },
  it: {
    title: "Siti web per cliniche odontoiatriche in Catalogna · 1.200 €, 7 giorni — WebProDev",
    desc: "Siti su misura per cliniche dentistiche: prenotazioni online, SEO locale e assistente IA 24/7. Barcellona, Cardedeu, Granollers, Girona e tutta la Catalogna. Prezzo chiuso per iscritto. Niente modelli, niente fumo.",
    og: "Uno studio web di una persona (Cardedeu) per tutta la Catalogna: siti su misura per cliniche odontoiatriche — prenotazioni con un dito, assistente 24/7 con i tuoi prezzi, SEO locale. 1.200 € chiusi per iscritto, 90/100 o non paghi.",
    tw: "Niente template né fumo: codice fatto a mano, prezzo chiuso e misure pubbliche (lo strumento di Google) mostrate dal vivo.",
    kw: ["web design Barcellona", "siti web Catalogna", "sito web su misura", "quanto costa un sito web", "siti web cliniche dentistiche", "sito web dentista", "chatbot WhatsApp attività", "manutenzione sito web mensile", "SEO locale Barcellona"],
  },
  de: {
    title: "Websites für Zahnarztpraxen in Katalonien · 1.200 €, 7 Tage — WebProDev",
    desc: "Maßgeschneiderte Websites für Zahnarztpraxen: Online-Termine, lokales SEO und KI-Assistent 24/7. Barcelona, Cardedeu, Granollers, Girona und ganz Katalonien. Festpreis schriftlich. Keine Baukästen, keine heiße Luft.",
    og: "Ein-Personen-Webstudio (Cardedeu) für ganz Katalonien: handgemachte Websites für Zahnarztpraxen — Buchung mit einem Finger, 24/7-Assistent mit Ihren Preisen, lokales SEO. 1.200 € Festpreis schriftlich, 90/100 oder Sie zahlen nicht.",
    tw: "Keine Templates, kein Hype: handgemachter Code, Festpreis und öffentliche Messwerte (Googles eigenes Tool), live gezeigt.",
    kw: ["Webdesign Barcelona", "Websites Katalonien", "Website Selbstständige", "was kostet eine Website", "Zahnarztpraxis Website erstellen", "Website Zahnarzt Katalonien", "Webdesign Zahnarztpraxis", "KI Chatbot WhatsApp Business", "Website Wartung monatlich Preis", "lokales SEO Barcelona"],
  },
  fr: {
    title: "Sites web pour cliniques dentaires en Catalogne · 1 200 €, 7 jours — WebProDev",
    desc: "Des sites sur mesure pour les cliniques dentaires : rendez-vous en ligne, SEO local et assistant IA 24 h/24. Barcelone, Cardedeu, Granollers, Gérone et toute la Catalogne. Prix ferme par écrit. Ni gabarits, ni fumée.",
    og: "Un atelier web d'une personne (Cardedeu) pour toute la Catalogne : sites sur mesure pour cliniques dentaires — rendez-vous du bout du doigt, assistant 24/7 avec vos prix, SEO local. 1 200 € fermes par écrit, 90/100 ou vous ne payez pas.",
    tw: "Pas de templates, pas de fumée : code fait main, prix ferme et mesures publiques (l'outil de Google) montrées en direct.",
    kw: ["design web Barcelone", "sites web Catalogne", "site web sur mesure", "combien coûte un site web", "création site web clinique dentaire", "site internet dentiste", "site web dentiste Barcelone", "chatbot WhatsApp commerce", "maintenance site web mensuelle prix", "SEO local Barcelone"],
  },
};

/** Metadatos de la home de un idioma (canonical, hreflang completo, og). */
export function localeMetadata(lang: Exclude<Lang, "es">): Metadata {
  const m = HOME_META[lang];
  return {
    metadataBase: new URL("https://webprodev.eu"),
    title: m.title,
    description: m.desc,
    keywords: m.kw,
    openGraph: {
      type: "website",
      locale: OG_LOCALE[lang],
      alternateLocale: ["es_ES"],
      siteName: "WebProDev",
      title: m.title,
      description: m.og,
      url: `https://webprodev.eu/${lang}`,
    },
    twitter: { card: "summary_large_image", title: m.title, description: m.tw },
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
    alternates: {
      canonical: `/${lang}`,
      languages: hreflangMap("/"),
      types: { "application/rss+xml": "https://webprodev.eu/rss.xml" },
    },
  };
}

export const localeViewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF9F6" },
    { media: "(prefers-color-scheme: dark)", color: "#0C0A10" },
  ],
  width: "device-width",
  initialScale: 1,
};

/** Root html/body por idioma (fuentes, init de tema, skip-link, cookies). */
export function LocaleHtml({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang} className={FONT_VARS} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: JS_INIT }} />
        {ANALYTICS_INIT && <script dangerouslySetInnerHTML={{ __html: ANALYTICS_INIT }} />}
      </head>
      <body>
        <a href="#contenido" className="skip">
          {SKIP[lang]}
        </a>
        {children}
        <CookieBanner />
        <EntidadJsonLd />
      </body>
    </html>
  );
}
