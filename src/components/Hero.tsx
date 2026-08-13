"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { WordReveal, OriginButton } from "./fx";
import { useLang, useLocalized } from "@/lib/useLang";
import { tr } from "@/lib/i18n";

export default function Hero() {
  const lang = useLang();
  const L = useLocalized();

  /* v3.76 (Gerard: «Claude Opus lo ha descrito y es lo que veo yo»):
     el efecto REAL del vídeo — forma ORGÁNICA con borde irregular,
     dinámica de OLA con inercia y disipación, y feathering suave.
     Implementado en canvas 2D puro (sin Three.js, cero dependencias):
     · Simulación de ondas 2D en un grid offscreen (inyección en el cursor
       con fuerza según velocidad → propagación → damping).
     · Ruido procedural (value noise) que deforma los bordes en vivo.
     · smoothstep + escalado suave de la máscara = feathering continuo.
     · Parallax sutil de la imagen con el ratón (sensación de relieve).
     Solo con puntero fino y nunca para robots/medidores (html.no-intro). */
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

    // ── ruido procedural precomputado (value noise 256×256, muestreo con wrap) ──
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

    // ── grid de ondas ──
    let W = 0, H = 0, GW = 0, GH = 0;
    let cur = new Float32Array(0);
    let prev = new Float32Array(0);
    let nuevo = new Float32Array(0);
    const mcv = document.createElement("canvas");
    const mctx = mcv.getContext("2d")!;
    let maskImg: ImageData | null = null;

    const resize = () => {
      const r = sec.getBoundingClientRect();
      W = Math.max(2, Math.round(r.width));
      H = Math.max(2, Math.round(r.height));
      canvas.width = W; canvas.height = H;
      GW = Math.max(40, Math.round(W / 9));
      GH = Math.max(24, Math.round(H / 9));
      cur = new Float32Array(GW * GH);
      prev = new Float32Array(GW * GH);
      nuevo = new Float32Array(GW * GH);
      mcv.width = GW; mcv.height = GH;
      maskImg = mctx.createImageData(GW, GH);
    };

    const mouse = { x: -1, y: -1, vx: 0, vy: 0, lx: -1, ly: -1, inside: false };

    const onMove = (e: MouseEvent) => {
      const r = sec.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      mouse.vx = mouse.lx >= 0 ? x - mouse.lx : 0;
      mouse.vy = mouse.ly >= 0 ? y - mouse.ly : 0;
      mouse.lx = x; mouse.ly = y;
      mouse.x = x; mouse.y = y; mouse.inside = true;
    };
    const onLeave = () => { mouse.inside = false; };

    const inyecta = (gx: number, gy: number, fuerza: number) => {
      const R = Math.max(3, Math.round(GW / 26)); // radio del pincel en celdas
      const cx = Math.round(gx), cy = Math.round(gy);
      for (let dy = -R; dy <= R; dy++) {
        for (let dx = -R; dx <= R; dx++) {
          const ix = cx + dx, iy = cy + dy;
          if (ix < 0 || iy < 0 || ix >= GW || iy >= GH) continue;
          const d2 = dx * dx + dy * dy;
          if (d2 > R * R) continue;
          const f = (1 - Math.sqrt(d2) / R) * fuerza;
          cur[iy * GW + ix] += f;
        }
      }
    };

    let last = performance.now();
    const DAMPING = 0.985; // disipación: la ola se apaga despacio (cola con inercia)
    const C2 = 0.4;        // velocidad de onda (Courant < 0.5 → estable)

    const loop = (t: number) => {
      const dt = Math.min(0.05, (t - last) / 1000);
      last = t;

      // inyección con fuerza según velocidad del cursor
      if (mouse.inside && mouse.x >= 0) {
        const gx = (mouse.x / W) * GW, gy = (mouse.y / H) * GH;
        const vel = Math.hypot(mouse.vx, mouse.vy);
        inyecta(gx, gy, 0.9 + Math.min(2.4, vel * 0.06));
      }

      // propagación de la onda — esquema canónico estable (Courant ≤ 1):
      //   nuevo = (2·cur − prev + C2·laplaciano) · damping
      // con swap de buffers al final (vecinos siempre del estado intacto).
      for (let y = 1; y < GH - 1; y++) {
        for (let x = 1; x < GW - 1; x++) {
          const i = y * GW + x;
          const lap = cur[i - 1] + cur[i + 1] + cur[i - GW] + cur[i + GW] - 4 * cur[i];
          nuevo[i] = (2 * cur[i] - prev[i] + C2 * lap) * DAMPING;
        }
      }
      const tmp = prev; prev = cur; cur = nuevo; nuevo = tmp;

      // render de la máscara: smoothstep + ruido (bordes orgánicos)
      const data = maskImg!.data;
      const tx = (t * 0.00009) % RN, ty = (t * 0.00007) % RN;
      for (let y = 0; y < GH; y++) {
        for (let x = 0; x < GW; x++) {
          const i = y * GW + x;
          const ola = cur[i];
          const o4 = i * 4;
          if (ola <= 0.004) { data[o4 + 3] = 0; continue; }
          // muestreo del ruido con desplazamiento temporal (bordes vivos)
          const nx = (x * 1.7 + tx) & (RN - 1);
          const ny = (y * 1.7 + ty) & (RN - 1);
          const n = noise[ny * RN + nx];
          const d = ola * (1 + 0.9 * (n - 0.5));
          let a = (d - 0.015) * 14; // umbral + ganancia
          a = a < 0 ? 0 : a > 1 ? 1 : a;
          a = a * a * (3 - 2 * a); // smoothstep
          data[o4] = 255; data[o4 + 1] = 255; data[o4 + 2] = 255;
          data[o4 + 3] = Math.round(a * 255);
        }
      }
      mctx.putImageData(maskImg!, 0, 0);

      // composición: imagen recortada por la máscara, con parallax sutil
      ctx.clearRect(0, 0, W, H);
      if (img.complete && img.naturalWidth > 0) {
        const m = 26; // margen para el parallax
        const px = mouse.x >= 0 ? (mouse.x / W - 0.5) : 0;
        const py = mouse.y >= 0 ? (mouse.y / H - 0.5) : 0;
        ctx.drawImage(img, -m + px * -18, -m + py * -18, W + m * 2, H + m * 2);
        ctx.globalCompositeOperation = "destination-in";
        ctx.drawImage(mcv, 0, 0, W, H);
        ctx.globalCompositeOperation = "source-over";
      }
      requestAnimationFrame(loop);
    };

    resize();
    window.addEventListener("resize", resize);
    sec.addEventListener("mousemove", onMove, { passive: true });
    sec.addEventListener("mouseleave", onLeave);
    const raf = requestAnimationFrame(loop);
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
      {/* v3.76: el efecto de revelado orgánico (ondas + ruido + feathering) */}
      <canvas
        ref={canvasRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 h-full w-full"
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
