// v3.22 — Shell y metadatos de los root layouts por idioma (ca/en/it/de/fr).
// El layout español, histórico, vive intacto en (es)/layout.tsx. Aquí se
// generan los demás a partir de UNA plantilla para que nunca diverjan.
import type { Metadata, Viewport } from "next";
import CookieBanner from "@/components/CookieBanner";
import EntidadJsonLd from "@/components/EntidadJsonLd";
import { FONT_VARS, JS_INIT } from "@/lib/root-shared";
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
    title: "Disseny web Barcelona · Webs a mida i IA per a pimes — WebProDev",
    desc: "Webs a mida per a clíniques dentals: cites online, SEO local i assistent amb IA 24/7. Barcelona, Cardedeu, Granollers, Girona i tota Catalunya. Preu tancat per escrit. Sense plantilles, sense fum.",
    og: "Estudi de pàgines web a Barcelona, per a tota Catalunya. Webs a mida, xatbot amb IA 24/7, manteniment mensual i vídeo amb IA. Resultat de gran agència, tracte d'artesà.",
    tw: "Estudi de pàgines web a Barcelona. Webs a mida per a clíniques dentals de Catalunya, xatbot amb IA 24/7, manteniment mensual i vídeo amb IA. Sense plantilles, sense fum.",
    kw: ["disseny web Barcelona", "pàgines web Catalunya", "disseny web autònoms", "quant costa una pàgina web", "web a mida", "disseny web clíniques dentals", "web per a clínica dental", "pàgina web dentista", "xatbot WhatsApp negoci", "IA per a pimes", "manteniment web mensual preu", "com aparèixer a ChatGPT", "SEO local Barcelona"],
  },
  en: {
    title: "Web design Barcelona · Custom websites & AI for SMBs — WebProDev",
    desc: "Custom websites for dental clinics: online bookings, local SEO and a 24/7 AI assistant. Barcelona, Cardedeu, Granollers, Girona and all of Catalonia. Fixed price in writing. No templates, no hype.",
    og: "Independent website studio in Barcelona, serving all of Catalonia. Custom websites, a 24/7 AI chatbot, monthly maintenance and AI video. Big-agency results, artisan treatment.",
    tw: "Website studio in Barcelona. Custom websites for dental clinics across Catalonia, a 24/7 AI chatbot, monthly maintenance and AI video. No templates, no hype.",
    kw: ["web design Barcelona", "custom websites Catalonia", "web design freelancers", "how much does a website cost", "custom website", "dental clinic website design", "websites for dentists", "dental website Barcelona", "chatbot WhatsApp business", "AI for small businesses", "monthly website maintenance price", "how to appear in ChatGPT", "local SEO Barcelona", "websites for small businesses"],
  },
  it: {
    title: "Web design Barcellona · Siti su misura e IA per PMI — WebProDev",
    desc: "Siti su misura per cliniche dentistiche: prenotazioni online, SEO locale e assistente IA 24/7. Barcellona, Cardedeu, Granollers, Girona e tutta la Catalogna. Prezzo chiuso per iscritto. Niente modelli, niente fumo.",
    og: "Studio di siti web indipendente a Barcellona, per tutta la Catalogna. Siti su misura, chatbot con IA 24/7, manutenzione mensile e video con IA. Risultato da grande agenzia, cura artigianale.",
    tw: "Studio di siti web a Barcellona. Siti su misura per cliniche dentistiche della Catalogna, chatbot con IA 24/7, manutenzione mensile e video IA. Niente template, niente fumo.",
    kw: ["web design Barcellona", "siti web Catalogna", "sito web su misura", "quanto costa un sito web", "siti web cliniche dentistiche", "sito web dentista", "chatbot WhatsApp attività", "IA per piccole imprese", "manutenzione sito web mensile", "SEO locale Barcellona"],
  },
  de: {
    title: "Webdesign Barcelona · Websites nach Maß & KI für KMU — WebProDev",
    desc: "Maßgeschneiderte Websites für Zahnarztpraxen: Online-Termine, lokales SEO und KI-Assistent 24/7. Barcelona, Cardedeu, Granollers, Girona und ganz Katalonien. Festpreis schriftlich. Keine Baukästen, keine heiße Luft.",
    og: "Unabhängiges Webstudio in Barcelona, für ganz Katalonien. Maßgeschneiderte Websites, 24/7-KI-Chatbot, monatliche Pflege und KI-Video. Agentur-Qualität, Handwerker-Betreuung.",
    tw: "Webstudio in Barcelona. Maßgeschneiderte Websites für Zahnarztpraxen in Katalonien, 24/7-KI-Chatbot, monatliche Pflege und KI-Video. Keine Templates, kein Hype.",
    kw: ["Webdesign Barcelona", "Websites Katalonien", "Website Selbstständige", "was kostet eine Website", "Zahnarztpraxis Website erstellen", "Website Zahnarzt Katalonien", "Webdesign Zahnarztpraxis", "KI Chatbot WhatsApp Business", "KI für kleine Unternehmen", "Website Wartung monatlich Preis", "lokales SEO Barcelona"],
  },
  fr: {
    title: "Création web Barcelone · Sites sur mesure et IA — WebProDev",
    desc: "Des sites sur mesure pour les cliniques dentaires : rendez-vous en ligne, SEO local et assistant IA 24 h/24. Barcelone, Cardedeu, Granollers, Gérone et toute la Catalogne. Prix ferme par écrit. Ni gabarits, ni fumée.",
    og: "Studio de sites web indépendant à Barcelone, pour toute la Catalogne. Sites sur mesure, chatbot IA 24 h/24, maintenance mensuelle et vidéo IA. Résultat de grande agence, traitement d'artisan.",
    tw: "Studio de sites web à Barcelone. Sites sur mesure pour les cliniques dentaires de Catalogne, chatbot IA 24 h/24, maintenance mensuelle et vidéo IA. Pas de templates, pas de fumée.",
    kw: ["design web Barcelone", "sites web Catalogne", "site web sur mesure", "combien coûte un site web", "création site web clinique dentaire", "site internet dentiste", "site web dentiste Barcelone", "chatbot WhatsApp commerce", "IA pour les PME", "maintenance site web mensuelle prix", "SEO local Barcelone"],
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
    alternates: { canonical: `/${lang}`, languages: hreflangMap("/") },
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
