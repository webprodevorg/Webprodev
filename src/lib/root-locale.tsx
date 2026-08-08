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
    desc: "Estudi web independent a Barcelona, presencial a Cardedeu. Webs a mida, SEO local i xatbot amb IA 24/7. Preu tancat abans de començar. Sense plantilles, sense fum.",
    og: "Estudi web independent a Barcelona, per a tota Catalunya. Webs a mida, xatbot amb IA 24/7, manteniment mensual i vídeo amb IA. Disseny de gran estudi, tracte d'artesà.",
    tw: "Estudi web independent a Barcelona. Webs a mida per a Catalunya, xatbot amb IA 24/7, manteniment mensual i vídeo amb IA. Sense plantilles, sense fum.",
    kw: ["disseny web Barcelona", "pàgines web Catalunya", "disseny web autònoms", "quant costa una pàgina web", "web a mida", "xatbot WhatsApp negoci", "IA per a pimes", "manteniment web mensual preu", "com aparèixer a ChatGPT", "SEO local Barcelona"],
  },
  en: {
    title: "Web design Barcelona · Custom websites & AI for SMBs — WebProDev",
    desc: "Independent web studio in Barcelona, on-site in Cardedeu. Custom websites, local SEO and a 24/7 AI chatbot. Fixed price agreed upfront. No templates, no hype.",
    og: "Independent web studio in Barcelona, serving all of Catalonia. Custom websites, a 24/7 AI chatbot, monthly maintenance and AI video. Grand-studio design, artisan care.",
    tw: "Independent web studio in Barcelona. Custom websites across Catalonia, a 24/7 AI chatbot, monthly maintenance and AI video. No templates, no hype.",
    kw: ["web design Barcelona", "custom websites Catalonia", "web design freelancers", "how much does a website cost", "custom website", "chatbot WhatsApp business", "AI for small businesses", "monthly website maintenance price", "how to appear in ChatGPT", "local SEO Barcelona", "websites for small businesses"],
  },
  it: {
    title: "Web design Barcellona · Siti su misura e IA per PMI — WebProDev",
    desc: "Studio web indipendente a Barcellona, di persona a Cardedeu. Siti su misura, SEO locale e chatbot IA 24/7. Prezzo chiuso in anticipo. Niente modelli, niente fumo.",
    og: "Studio web indipendente a Barcellona, per tutta la Catalogna. Siti su misura, chatbot con IA 24/7, manutenzione mensile e video con IA. Design da gran studio, cura artigianale.",
    tw: "Studio web indipendente a Barcellona. Siti su misura per la Catalogna, chatbot con IA 24/7, manutenzione mensile e video IA. Niente template, niente fumo.",
    kw: ["web design Barcellona", "siti web Catalogna", "sito web su misura", "quanto costa un sito web", "chatbot WhatsApp attività", "IA per piccole imprese", "manutenzione sito web mensile", "SEO locale Barcellona"],
  },
  de: {
    title: "Webdesign Barcelona · Websites nach Maß & KI für KMU — WebProDev",
    desc: "Unabhängiges Webstudio in Barcelona, vor Ort in Cardedeu. Maß-Websites, lokales SEO und KI-Chatbot 24/7. Festpreis vorab. Keine Baukästen, keine heiße Luft.",
    og: "Unabhängiges Webstudio in Barcelona, für ganz Katalonien. Maßgeschneiderte Websites, 24/7-KI-Chatbot, monatliche Pflege und KI-Video. Design eines großen Studios, Betreuung wie beim Handwerker.",
    tw: "Unabhängiges Webstudio in Barcelona. Maßgeschneiderte Websites für Katalonien, 24/7-KI-Chatbot, monatliche Pflege und KI-Video. Keine Templates, kein Hype.",
    kw: ["Webdesign Barcelona", "Websites Katalonien", "Website Selbstständige", "was kostet eine Website", "KI Chatbot WhatsApp Business", "KI für kleine Unternehmen", "Website Wartung monatlich Preis", "lokales SEO Barcelona"],
  },
  fr: {
    title: "Création web Barcelone · Sites sur mesure et IA — WebProDev",
    desc: "Studio web indépendant à Barcelone, sur place à Cardedeu. Sites sur mesure, SEO local et chatbot IA 24/7. Prix ferme convenu d'avance. Ni gabarits, ni fumée.",
    og: "Studio web indépendant à Barcelone, pour toute la Catalogne. Sites sur mesure, chatbot IA 24 h/24, maintenance mensuelle et vidéo IA. Design de grand studio, relation d'artisan.",
    tw: "Studio web indépendant à Barcelone. Sites sur mesure pour la Catalogne, chatbot IA 24 h/24, maintenance mensuelle et vidéo IA. Pas de templates, pas de fumée.",
    kw: ["design web Barcelone", "sites web Catalogne", "site web sur mesure", "combien coûte un site web", "chatbot WhatsApp commerce", "IA pour les PME", "maintenance site web mensuelle prix", "SEO local Barcelone"],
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
