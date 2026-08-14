"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { WordReveal, OriginButton } from "./fx";
import { useLang, useLocalized } from "@/lib/useLang";
import { tr } from "@/lib/i18n";

export default function Hero() {
  const lang = useLang();
  const L = useLocalized();

  /* v3.81 — SISTEMA REHECHO (Gerard: «está muy mal»). Diagnóstico:
       1) el canvas estaba DEBAJO del texto (z-0) → la foto se revelaba bajo
          el titular y lo ensuciaba. Ahora la imagen pasa POR ENCIMA (z-30,
          pointer-events-none): el texto queda tapado solo mientras el ratón
          pasa y vuelve limpio al retirarlo (como Immersive Garden).
       2) la simulación de onda era estable pero débil y borrosa. Ahora:
          estela con disipación (destination-out), inercia con lerp, gota
          radial con feathering y ruido en los bordes (salpicadura).
       3) el loop corría 60fps siempre: ahora se PAUSA cuando no hay cursor
          y la estela se ha disipado (cero CPU en reposo).
       Decisión: canvas 2D, no Three.js (peso/LCP de la home; si un día se
       quiere WebGL real, shader a medida sin librería). */
  const secRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (document.documentElement.classList.contains("no-intro")) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const sec = secRef.current;
    const canvas = canvasRef.current;
    if (!sec || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = new Image();
    img.src = "/img/reveal-workshop.webp";

    /* ruido procedural (value noise 256²) para las salpicaduras */
    const RN = 256;
    const noise = new Float32Array(RN * RN);
    const hash = (ix: number, iy: number) => {
      const s = Math.sin(ix * 127.1 + iy * 311.7) * 43758.5453123;
      return s - Math.floor(s);
    };
    for (let y = 0; y < RN; y++) {
      for (let x = 0; x < RN; x++) {
        const xf = (x / RN) * 4, yf = (y / RN) * 4;
        const xi = Math.floor(xf), yi = Math.floor(yf);
        const u = xf - xi, v = yf - yi;
        const su = u * u * (3 - 2 * u), sv = v * v * (3 - 2 * v);
        const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
        noise[y * RN + x] = a + (b - a) * su + (c - a) * sv + (a - b - c + d) * su * sv;
      }
    }

    let W = 0, H = 0, R = 220; // radio de la gota
    const trail = document.createElement("canvas");
    const tctx = trail.getContext("2d")!;

    const resize = () => {
      const r = sec.getBoundingClientRect();
      W = Math.max(2, Math.round(r.width));
      H = Math.max(2, Math.round(r.height));
      canvas.width = W; canvas.height = H;
      trail.width = W; trail.height = H;
      R = Math.max(140, Math.min(W, H) * 0.24);
    };

    /* cursor con objetivo (target) y posición suavizada (lerp) */
    const target = { x: -999, y: -999, inside: false };
    let curX = -999, curY = -999;
    let running = false;
    let raf = 0;
    let inactivo = 0;

    const loop = (t: number) => {
      /* inercia: la gota persigue al cursor con lerp (nunca rígido 1:1) */
      curX += (target.x - curX) * 0.14;
      curY += (target.y - curY) * 0.14;

      /* 1) disipación de la estela (destination-out) */
      tctx.globalCompositeOperation = "destination-out";
      tctx.fillStyle = "rgba(0,0,0,0.10)";
      tctx.fillRect(0, 0, W, H);

      if (target.inside) {
        /* 2) la gota nueva: gradiente radial con feathering + ruido */
        tctx.globalCompositeOperation = "source-over";
        const tx = (t * 0.00008) % RN, ty = (t * 0.00006) % RN;
        const nx = ((curX * 0.02 + tx) | 0) & (RN - 1);
        const ny = ((curY * 0.02 + ty) | 0) & (RN - 1);
        const n = noise[ny * RN + nx]; // 0..1
        const rRuido = R * (0.92 + n * 0.16); // radio con ruido (borde orgánico)

        const g = tctx.createRadialGradient(curX, curY, R * 0.12, curX, curY, rRuido);
        g.addColorStop(0, "rgba(255,255,255,1)");
        g.addColorStop(0.55, "rgba(255,255,255,0.55)");
        g.addColorStop(0.78, "rgba(255,255,255,0.14)");
        g.addColorStop(1, "rgba(255,255,255,0)");
        tctx.fillStyle = g;
        tctx.beginPath();
        tctx.arc(curX, curY, rRuido, 0, Math.PI * 2);
        tctx.fill();

        /* salpicaduras pequeñas (rompen el círculo perfecto) */
        const s1 = noise[((curX * 0.05 + tx + 37) | 0) & (RN - 1)];
        const s2 = noise[((curY * 0.05 + ty + 91) | 0) & (RN - 1)];
        for (let k = 0; k < 2; k++) {
          const ang = (s1 * 6.28 + k * 2.1) + s2 * 2;
          const dist = R * (0.55 + s2 * 0.3);
          const px = curX + Math.cos(ang) * dist;
          const py = curY + Math.sin(ang) * dist;
          const g2 = tctx.createRadialGradient(px, py, 1, px, py, R * 0.16);
          g2.addColorStop(0, "rgba(255,255,255,0.5)");
          g2.addColorStop(1, "rgba(255,255,255,0)");
          tctx.fillStyle = g2;
          tctx.beginPath();
          tctx.arc(px, py, R * 0.16, 0, Math.PI * 2);
          tctx.fill();
        }
      }

      /* 3) composición: la imagen, recortada por la estela, POR ENCIMA del
            texto (canvas z-30); parallax sutil con el cursor */
      ctx.clearRect(0, 0, W, H);
      if (img.complete && img.naturalWidth > 0) {
        const m = 30;
        const px = curX >= 0 ? (curX / W - 0.5) : 0;
        const py = curY >= 0 ? (curY / H - 0.5) : 0;
        ctx.globalAlpha = 0.92;
        ctx.drawImage(img, -m + px * -20, -m + py * -20, W + m * 2, H + m * 2);
        ctx.globalCompositeOperation = "destination-in";
        ctx.drawImage(trail, 0, 0);
        ctx.globalCompositeOperation = "source-over";
        ctx.globalAlpha = 1;
      }

      /* 4) pausa: sin cursor, la estela se disipa en ~30-40 frames;
            al llegar a 0, limpiamos y paramos (cero CPU en reposo) */
      if (!target.inside) {
        inactivo++;
        if (inactivo > 40) {
          ctx.clearRect(0, 0, W, H);
          tctx.clearRect(0, 0, W, H);
          running = false;
          return; // sin requestAnimationFrame: se reanuda en mousemove
        }
      } else {
        inactivo = 0;
      }
      raf = requestAnimationFrame(loop);
    };

    const arranca = () => {
      if (!running) { running = true; raf = requestAnimationFrame(loop); }
    };
    const onMove = (e: MouseEvent) => {
      const r = sec.getBoundingClientRect();
      target.x = e.clientX - r.left;
      target.y = e.clientY - r.top;
      if (!target.inside) { curX = target.x; curY = target.y; } // salto inicial suave
      target.inside = true;
      arranca();
    };
    const onLeave = () => { target.inside = false; };

    resize();
    window.addEventListener("resize", resize);
    sec.addEventListener("mousemove", onMove, { passive: true });
    sec.addEventListener("mouseleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      sec.removeEventListener("mousemove", onMove);
      sec.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <section
      id="taller"
      ref={secRef}
      className="relative flex min-h-[100svh] flex-col justify-between px-6 pt-24 md:px-12"
    >
      {/* v3.81: la imagen revelada pasa POR ENCIMA del contenido (z-30):
          el texto queda tapado solo mientras el ratón pasa; al retirarlo,
          vuelve el hero limpio. pointer-events-none: no roba clics. */}
      <canvas
        ref={canvasRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 z-30 h-full w-full"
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
