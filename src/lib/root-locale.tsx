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
    title: "Disseny web Barcelona i Catalunya · Webs a mida i IA per a negocis — WebProDev",
    desc: "Estudi web independent a Barcelona. Pàgines web a mida per a autònoms i pimes de Catalunya: disseny web, xatbot amb IA que atén 24/7, manteniment 100€/mes (primer mes gratis al Combo B) i vídeo per a xarxes amb IA. Preus tancats abans de començar. Sense plantilles, sense fum.",
    og: "Estudi web independent a Barcelona, per a tota Catalunya. Webs a mida, xatbot amb IA 24/7, manteniment mensual i vídeo amb IA. Disseny d'estudi gran, tracte d'artesà.",
    tw: "Estudi web independent a Barcelona. Webs a mida per a Catalunya, xatbot amb IA 24/7, manteniment mensual i vídeo amb IA. Sense plantilles, sense fum.",
    kw: ["disseny web Barcelona", "pàgines web Catalunya", "disseny web autònoms", "quant costa una pàgina web", "web a mida", "xatbot WhatsApp negoci", "IA per a pimes", "manteniment web mensual preu", "com aparèixer a ChatGPT", "SEO local Barcelona"],
  },
  en: {
    title: "Web design Barcelona & Catalonia · Custom websites and AI for businesses — WebProDev",
    desc: "Independent web studio in Barcelona. Custom websites for freelancers and small businesses across Catalonia: web design, an AI chatbot that answers 24/7, €100/month maintenance (first month free on Combo B) and AI-generated social video. Fixed prices agreed before we start. No templates, no hype.",
    og: "Independent web studio in Barcelona, serving all of Catalonia. Custom websites, a 24/7 AI chatbot, monthly maintenance and AI video. Big-studio design, artisan care.",
    tw: "Independent web studio in Barcelona. Custom websites across Catalonia, a 24/7 AI chatbot, monthly maintenance and AI video. No templates, no hype.",
    kw: ["web design Barcelona", "custom websites Catalonia", "web design freelancers", "how much does a website cost", "custom website", "chatbot WhatsApp business", "AI for small businesses", "monthly website maintenance price", "how to appear in ChatGPT", "local SEO Barcelona", "websites for small businesses"],
  },
  it: {
    title: "Design web a Barcellona e in Catalogna · Siti su misura e IA per attività — WebProDev",
    desc: "Studio web indipendente a Barcellona. Siti web su misura per freelance e piccole imprese in tutta la Catalogna: web design, chatbot con IA che risponde 24/7, manutenzione a 100 €/mese (primo mese gratis con il Combo B) e video per i social generati con IA. Prezzi chiusi prima di iniziare. Niente template, niente fumo.",
    og: "Studio web indipendente a Barcellona, per tutta la Catalogna. Siti su misura, chatbot con IA 24/7, manutenzione mensile e video con IA. Design da grande studio, cura artigianale.",
    tw: "Studio web indipendente a Barcellona. Siti su misura per la Catalogna, chatbot con IA 24/7, manutenzione mensile e video IA. Niente template, niente fumo.",
    kw: ["web design Barcellona", "siti web Catalogna", "sito web su misura", "quanto costa un sito web", "chatbot WhatsApp attività", "IA per piccole imprese", "manutenzione sito web mensile", "SEO locale Barcellona"],
  },
  de: {
    title: "Webdesign Barcelona & Katalonien · Maßgeschneiderte Websites und KI für Betriebe — WebProDev",
    desc: "Unabhängiges Webstudio in Barcelona. Maßgeschneiderte Websites für Selbstständige und kleine Betriebe in ganz Katalonien: Webdesign, ein KI-Chatbot, der rund um die Uhr antwortet, Pflege für 100 €/Monat (erster Monat gratis im Combo B) und KI-Videos für Social Media. Festpreise stehen vor Beginn fest. Keine Templates, kein Hype.",
    og: "Unabhängiges Webstudio in Barcelona, für ganz Katalonien. Maßgeschneiderte Websites, 24/7-KI-Chatbot, monatliche Pflege und KI-Video. Design wie im großen Studio, Betreuung wie beim Handwerker.",
    tw: "Unabhängiges Webstudio in Barcelona. Maßgeschneiderte Websites für Katalonien, 24/7-KI-Chatbot, monatliche Pflege und KI-Video. Keine Templates, kein Hype.",
    kw: ["Webdesign Barcelona", "Websites Katalonien", "Website Selbstständige", "was kostet eine Website", "KI Chatbot WhatsApp Business", "KI für kleine Unternehmen", "Website Wartung monatlich Preis", "lokales SEO Barcelona"],
  },
  fr: {
    title: "Design web à Barcelone et en Catalogne · Sites sur mesure et IA pour commerces — WebProDev",
    desc: "Studio web indépendant à Barcelone. Sites web sur mesure pour indépendants et PME dans toute la Catalogne : design web, chatbot IA qui répond 24 h/24 et 7 j/7, maintenance à 100 €/mois (premier mois offert avec le Combo B) et vidéos IA pour les réseaux. Prix fermes annoncés avant de commencer. Pas de templates, pas de fumée.",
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
