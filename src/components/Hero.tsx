"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { WordReveal, OriginButton } from "./fx";
import { useLang, useLocalized } from "@/lib/useLang";
import { tr } from "@/lib/i18n";

export default function Hero() {
  const lang = useLang();
  const L = useLocalized();

  return (
    <section
      id="taller"
      className="relative flex min-h-[100svh] flex-col justify-between px-6 pt-24 md:px-12"
    >
      {/* meta superior */}
      <div className="relative z-10 flex items-start justify-between gap-8">
        <p className="lbl text-mute">{tr(lang,
          "Taller de webs para clínicas dentales · Barcelona, ES — 41.38°N, 2.17°E · para toda Catalunya",
          "Taller de webs i IA · Barcelona, CAT — 41.38°N, 2.17°E · per a tota Catalunya",
          "Website & AI studio · Barcelona, ES — 41.38°N, 2.17°E · serving all of Catalonia",
          "Studio di siti web e IA · Barcellona, ES — 41.38°N, 2.17°E · per tutta la Catalogna",
          "Website- & KI-Studio · Barcelona, ES — 41.38°N, 2.17°E · für ganz Katalonien",
          "Atelier de sites web et IA · Barcelone, ES — 41.38°N, 2.17°E · pour toute la Catalogne")}</p>
        <p className="hidden max-w-[320px] text-right font-mono text-[13px] leading-relaxed text-mute md:block">
          {tr(lang,
            "Estudio de páginas web para negocios que facturan menos de lo que querrían. Webs hechas a mano e IA que trabaja de verdad — sin plantillas de agencia, con trato de tú a tú. Que tu negocio se note en internet como se nota en la calle.",
            "Estudi de pàgines web per a negocis que facturen menys del que voldrien. Webs fetes a mà i IA que treballa de veritat — sense plantilles d'agència, amb tracte de tu a tu. Que el teu negoci es noti a internet com es nota al carrer.",
            "A website studio for businesses that bill less than they'd like to. Handmade websites and AI that actually works — no agency templates, a one-to-one treatment. Let your business show online the way it shows in real life.",
            "Uno studio di siti web per attività che fatturano meno di quanto vorrebbero. Siti fatti a mano e IA che lavora davvero — niente template da agenzia, un rapporto uno a uno. Che la tua attività si veda online come si vede nella vita reale.",
            "Ein Webstudio für Betriebe, die weniger umsetzen, als sie möchten. Handgemachte Websites und KI, die wirklich arbeitet — keine Agentur-Vorlagen, Betreuung von Mensch zu Mensch. Dein Geschäft soll im Netz so sichtbar sein wie im echten Leben.",
            "Un studio de sites web pour des commerces qui facturent moins qu'ils ne le voudraient. Des sites faits main et une IA qui travaille vraiment — pas de gabarits d'agence, un rapport de personne à personne. Que ton activité se voie en ligne comme elle se voit dans la vraie vie.")}
        </p>
      </div>

      {/* titular */}
      <div className="relative z-10 pb-8 md:pb-12">
        <h1 className="font-sans font-medium text-display">
          <WordReveal as="span" text={tr(lang, "Páginas web para clínicas dentales,", "Pàgines web per a clíniques dentals,", "Websites for dental clinics,", "Siti web per cliniche dentistiche,", "Websites für Zahnarztpraxen,", "Des sites web pour cliniques dentaires,")} className="block" />
          <span className="block">
            <WordReveal as="span" text={tr(lang, "con trato de", "amb tracte d'", "with the care of an", "con la cura di un", "mit der Betreuung eines", "avec le soin d'un")} delay={0.2} className="mr-[0.28em]" />
            <em className="font-serif italic">
              <WordReveal as="span" text={tr(lang, "artesano.", "artesà.", "artisan.", "artigiano.", "Handwerkers.", "artisan.")} delay={0.3} />
            </em>
          </span>
        </h1>

        {/* v3.33 (Gerard): «la frase me encanta, pero nadie sabe qué vendo
            al entrar, y si no les interesa se van de primeras». La oferta,
            en cristiano y sin humo, antes de cualquier botón. */}
        <p className="mt-8 max-w-xl font-mono text-[13.5px] leading-relaxed text-mute md:text-[14px]">
          {tr(lang,
            "Citas online, pacientes que llaman a las 23h y una empleada digital que atiende 24/7. Para clínicas dentales que se juegan la agenda cada día.",
            "Cites online, pacients que truquen a les 23h i una empleada digital que atén 24/7. Per a clíniques dentals que es juguen l'agenda cada dia.",
            "Online bookings, patients calling at 11pm and a digital employee that answers 24/7. For dental clinics that fight for their schedule every day.",
            "Prenotazioni online, pazienti che chiamano alle 23 e una dipendente digitale che risponde 24/7. Per cliniche dentistiche che si giocano l'agenda ogni giorno.",
            "Online-Termine, Patienten, die um 23 Uhr anrufen, und eine digitale Angestellte, die 24/7 antwortet. Für Zahnarztpraxen, die täglich um ihren Kalender kämpfen.",
            "Rendez-vous en ligne, patients qui appellent à 23 h et une employée numérique qui répond 24 h/24. Pour les cliniques dentaires qui se battent chaque jour pour leur agenda.")}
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
