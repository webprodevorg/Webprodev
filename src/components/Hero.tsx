"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "motion/react";
import Link from "next/link";
import { WordReveal, OriginButton } from "./fx";
import { useLang, useLocalized } from "@/lib/useLang";
import { tr } from "@/lib/i18n";

export default function Hero() {
  const lang = useLang();
  const L = useLocalized();

  /* v3.73 (Gerard + consejo de su amigo, acertado en ambos puntos):
     la linterna con FÍSICA — el círculo no va pegado al cursor (1:1, rígido)
     sino que lo PERSIGUE con un muelle (inercia + fricción), y la máscara
     es un degradado suave (black 0% → transparent 82%), nada de bordes
     duros. La máscara vive sobre la IMAGEN (enfoque spotlight): solo se ve
     la foto dentro del círculo difuminado; fuera, el papel. Solo con
     puntero fino y nunca para robots/medidores (html.no-intro). */
  const [on, setOn] = useState(false);
  const secRef = useRef<HTMLElement>(null);

  // coordenadas crudas del cursor → muelle (damping/stiffness/mass)
  const mx = useMotionValue(-400);
  const my = useMotionValue(-400);
  const sx = useSpring(mx, { damping: 25, stiffness: 150, mass: 0.5 });
  const sy = useSpring(my, { damping: 25, stiffness: 150, mass: 0.5 });
  const mascara = useMotionTemplate`radial-gradient(circle 260px at ${sx}px ${sy}px, black 0%, transparent 82%)`;

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (document.documentElement.classList.contains("no-intro")) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const sec = secRef.current;
    if (!sec) return;
    const move = (e: MouseEvent) => {
      const r = sec.getBoundingClientRect();
      mx.set(e.clientX - r.left);
      my.set(e.clientY - r.top);
      setOn(true);
    };
    const leave = () => setOn(false);
    sec.addEventListener("mousemove", move, { passive: true });
    sec.addEventListener("mouseleave", leave);
    return () => {
      sec.removeEventListener("mousemove", move);
      sec.removeEventListener("mouseleave", leave);
    };
  }, [mx, my]);

  return (
    <section
      id="taller"
      ref={secRef}
      className="relative flex min-h-[100svh] flex-col justify-between px-6 pt-24 md:px-12"
    >
      {/* v3.73: la linterna con física — la imagen solo se ve dentro del
          círculo difuminado que persigue al cursor (muelle); fuera, papel */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-500"
        style={{ opacity: on ? 1 : 0 }}
      >
        <motion.div
          className="absolute inset-0 bg-cover bg-center will-change-[mask-image]"
          style={{
            backgroundImage: "url(/img/reveal-workshop.webp)",
            WebkitMaskImage: mascara,
            maskImage: mascara,
          }}
        />
      </motion.div>
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(circle 300px at 50% 45%, rgb(var(--ochre) / 0.05), transparent 70%)",
        }}
      />
      {/* meta superior */}
      <div className="relative z-10 flex items-start justify-between gap-8">
        <p className="lbl text-mute">{tr(lang,
          "Taller de webs e IA · Barcelona, ES — 41.38°N, 2.17°E · para toda Catalunya",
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
          <WordReveal as="span" text={tr(lang, "Páginas web hechas a mano,", "Pàgines web fetes a mà,", "Handmade websites,", "Siti web fatti a mano,", "Websites von Hand gemacht,", "Des sites web faits main,")} className="block" />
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
            "Webs a medida, vídeos para tus redes y una empleada digital que atiende 24/7 — para clínicas dentales que se juegan la clientela cada día.",
            "Webs a mida, vídeos per a les teves xarxes i una empleada digital que atén 24/7 — per a clíniques dentals que es juguen la clientela cada dia.",
            "Custom websites, videos for your socials and a digital employee that answers 24/7 — for dental clinics that fight for customers every day.",
            "Siti su misura, video per i tuoi social e una dipendente digitale che risponde 24/7 — per cliniche dentistiche che si giocano i clienti ogni giorno.",
            "Maßgeschneiderte Websites, Videos für deine Kanäle und eine digitale Angestellte, die 24/7 antwortet — für Zahnarztpraxen, die täglich um Patienten kämpfen.",
            "Des sites sur mesure, des vidéos pour tes réseaux et une employée numérique qui répond 24 h/24 — pour les cliniques dentaires qui se battent pour chaque patient.")}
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
