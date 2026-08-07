"use client";
import Link from "next/link";
import { WordReveal, OriginButton } from "./fx";
import { useLang, useLocalized } from "@/lib/useLang";
import { tr } from "@/lib/i18n";

export default function Hero() {
  const lang = useLang();
  const L = useLocalized();
  return (
    <section id="taller" className="relative flex min-h-[100svh] flex-col justify-between px-6 pt-24 md:px-12">
      {/* meta superior */}
      <div className="flex items-start justify-between gap-8">
        <p className="lbl text-mute">{tr(lang,
          "Taller digital · Barcelona, ES — 41.38°N, 2.17°E · para toda Catalunya",
          "Taller digital · Barcelona, CAT — 41.38°N, 2.17°E · per a tota Catalunya",
          "Digital studio · Barcelona, ES — 41.38°N, 2.17°E · serving all of Catalonia",
          "Studio digitale · Barcellona, ES — 41.38°N, 2.17°E · per tutta la Catalogna",
          "Digitales Studio · Barcelona, ES — 41.38°N, 2.17°E · für ganz Katalonien",
          "Atelier numérique · Barcelone, ES — 41.38°N, 2.17°E · pour toute la Catalogne")}</p>
        <p className="hidden max-w-[320px] text-right font-mono text-[13px] leading-relaxed text-mute md:block">
          {tr(lang,
            "Estudio web independiente. Webs hechas a mano e IA que trabaja de verdad — para negocios que facturan, no para portfolios que miran. Te ganas la vida con tu oficio; que tu web lo demuestre.",
            "Estudi web independent. Webs fetes a mà i IA que treballa de veritat — per a negocis que facturen, no per a portfolis que miren. Et guanyes la vida amb el teu ofici; que la teva web ho demostri.",
            "Independent web studio. Handmade websites and AI that actually works — for businesses that invoice, not portfolios that get stared at. You earn your living with your craft; let your website prove it.",
            "Studio web indipendente. Siti fatti a mano e IA che lavora davvero — per attività che fatturano, non per portfolio da guardare. Ti guadagni da vivere col tuo mestiere; che il tuo sito lo dimostri.",
            "Unabhängiges Webstudio. Handgemachte Websites und KI, die wirklich arbeitet — für Betriebe, die Rechnungen schreiben, nicht für Portfolios zum Anschauen. Du verdienst dein Geld mit deinem Handwerk; deine Website soll es beweisen.",
            "Studio web indépendant. Sites faits main et IA qui travaille vraiment — pour des commerces qui facturent, pas pour des portfolios que l'on regarde. Tu gagnes ta vie avec ton métier ; que ton site le prouve.")}
        </p>
      </div>

      {/* titular */}
      <div className="pb-8 md:pb-12">
        <h1 className="font-sans font-medium text-display">
          <WordReveal as="span" text={tr(lang, "Diseño de estudio grande,", "Disseny d'estudi gran,", "Big-studio design,", "Design da grande studio,", "Design wie im großen Studio,", "Design de grand studio,")} className="block" />
          <span className="block">
            <WordReveal as="span" text={tr(lang, "trato de", "tracte d'", "with the touch of an", "cura da", "Betreuung wie beim", "soin d'")} delay={0.2} className="mr-[0.28em]" />
            <em className="font-serif italic">
              <WordReveal as="span" text={tr(lang, "artesano.", "artesà.", "artisan.", "artigiano.", "Handwerker.", "artisan.")} delay={0.3} />
            </em>
          </span>
        </h1>

        {/* v3.33 (Gerard): «la frase me encanta, pero nadie sabe qué vendo
            al entrar, y si no les interesa se van de primeras». La oferta,
            en cristiano y sin humo, antes de cualquier botón. */}
        <p className="mt-8 max-w-xl font-mono text-[13.5px] leading-relaxed text-mute md:text-[14px]">
          {tr(lang,
            "Webs rápidas, vídeos para tus redes y una empleada digital que atiende 24/7. Para peluquerías, clínicas, tiendas y oficios que se juegan clientela cada día.",
            "Webs ràpides, vídeos per a les teves xarxes i una empleada digital que atén 24/7. Per a perruqueries, clíniques, botigues i oficis que es juguen clientela cada dia.",
            "Fast websites, videos for your socials and a digital employee that answers 24/7. For salons, clinics, shops and trades that fight for customers every day.",
            "Siti veloci, video per i tuoi social e una dipendente digitale che risponde 24/7. Per parrucchieri, cliniche, negozi e artigiani che si giocano i clienti ogni giorno.",
            "Schnelle Websites, Videos für deine Kanäle und eine digitale Angestellte, die 24/7 antwortet. Für Salons, Kliniken, Geschäfte und Betriebe, die täglich um Kunden kämpfen.",
            "Des sites rapides, des vidéos pour tes réseaux et une employée numérique qui répond 24/7. Pour les salons, cliniques, boutiques et artisans qui se battent pour chaque client.")}
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5 border-t border-ink/18 pt-8">
          <OriginButton href="#obra" variant="solid">
            {tr(lang, "Ver la obra", "Veure l'obra", "See the work", "Vedi i lavori", "Arbeiten ansehen", "Voir les travaux")}
          </OriginButton>
          <a href="#contacto" className="group lbl text-ink">
            {tr(lang, "Cuéntame tu caso", "Explica'm el teu cas", "Tell me your case", "Raccontami il tuo caso", "Erzähl mir von deinem Projekt", "Raconte-moi ton cas")}{" "}
            <span className="inline-block transition-transform duration-500 group-hover:translate-x-1">→</span>
          </a>
          <a href="#trato" className="group lbl text-ink">
            {tr(lang, "ver precios", "veure preus", "see prices", "vedi prezzi", "Preise ansehen", "voir les prix")}{" "}
            <span className="inline-block transition-transform duration-500 group-hover:translate-y-1">↓</span>
          </a>
          <Link href={L("/test")} className="group lbl text-ochre">
            {tr(lang, "Pásale el diagnóstico a tu web", "Passa-li el diagnòstic a la teva web", "Run the diagnosis on your website", "Fai la diagnosi al tuo sito", "Stell deine Website auf den Prüfstand", "Fais passer le diagnostic à ton site")}{" "}
            <span className="inline-block transition-transform duration-500 group-hover:translate-x-1">↗</span>
          </Link>
          {/* v3.27: pr para que el launcher de Aurora no se coma el final */}
          <p className="lbl ml-auto hidden pr-40 text-mute md:block">{tr(lang,
            "Sin plantillas · sin plantilla de empleados",
            "Sense plantilles · sense plantilla d'empleats",
            "No templates · no payroll",
            "Niente template · niente dipendenti",
            "Keine Templates · keine Angestellten",
            "Pas de templates · pas de salariés")}</p>
        </div>
      </div>

      {/* cue de scroll */}
      <div aria-hidden className="absolute bottom-10 left-6 hidden md:left-12 md:block">
        <span className="cue block h-14 w-px bg-ink/25" />
      </div>
    </section>
  );
}
