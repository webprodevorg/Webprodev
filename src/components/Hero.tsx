"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { WordReveal, OriginButton } from "./fx";
import { useLang, useLocalized } from "@/lib/useLang";
import { tr } from "@/lib/i18n";

export default function Hero() {
  const lang = useLang();
  const L = useLocalized();

  /* v3.84 — REHEcho definitivo (diagnosticado con navegador real):
     el error de v3.83 era «Canvas has an existing context of a different
     type»: el canvas del JSX con ref se re-montaba y Three.js no podía
     crear su contexto → hero en blanco. Solución:
     · El canvas se crea DINÁMICAMENTE en el efecto (document.createElement)
       y se añade al DOM: inmune a re-montajes de React. Al limpiar, se
       elimina del DOM y se pierde el contexto.
     · WebGL crudo (sin Three.js): fullscreen quad + fragment shader con
       ruido Simplex + smoothstep (opción 2 de Gerard).
     · ESTELA DE FLUIDO con un canvas 2D auxiliar (opción 1 de Gerard):
       la tinta se dibuja como gota radial con inercia (lerp) y se disipa
       con destination-out; ese canvas viaja como textura al shader.
     · Radio ~20% de la pantalla (no tapa el texto). Pausa al retirar el
       ratón. Fallback: si algo falla, hero limpio (nunca roto). */
  const secRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (document.documentElement.classList.contains("no-intro")) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const sec = secRef.current;
    if (!sec) return;
    let canvas: HTMLCanvasElement | null = null;
    let gl: WebGLRenderingContext | null = null;
    try {
      /* ── canvas WebGL creado dinámicamente (inmune a re-montajes) ── */
      canvas = document.createElement("canvas");
      canvas.className = "pointer-events-none absolute inset-0 z-30 h-full w-full";
      canvas.setAttribute("aria-hidden", "true");
      sec.appendChild(canvas);
      gl = (canvas.getContext("webgl", { alpha: true, premultipliedAlpha: false, antialias: true }) ||
           canvas.getContext("experimental-webgl")) as WebGLRenderingContext | null;
      if (!gl) return;
      const G: WebGLRenderingContext = gl; // no-null para closures

      /* ── canvas 2D auxiliar: la estela de fluido ── */
      const trail = document.createElement("canvas");
      const tctx = trail.getContext("2d");
      if (!tctx) return;

      /* ── shaders ── */
      const VS = `
        attribute vec2 a_pos;
        varying vec2 vUv;
        void main(){ vUv = a_pos * 0.5 + 0.5; gl_Position = vec4(a_pos, 0.0, 1.0); }`;
      const FS = `
        precision highp float;
        varying vec2 vUv;
        uniform sampler2D u_mask;
        uniform sampler2D u_tex;
        uniform float u_time;
        uniform vec2 u_res;

        vec3 mod289(vec3 x){ return x - floor(x * (1.0/289.0)) * 289.0; }
        vec2 mod289(vec2 x){ return x - floor(x * (1.0/289.0)) * 289.0; }
        vec3 permute(vec3 x){ return mod289(((x*34.0)+1.0)*x); }
        float snoise(vec2 v){
          const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
          vec2 i  = floor(v + dot(v, C.yy));
          vec2 x0 = v - i + dot(i, C.xx);
          vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
          vec4 x12 = x0.xyxy + C.xxzz;
          x12.xy -= i1;
          i = mod289(i);
          vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
          vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
          m = m*m; m = m*m;
          vec3 x = 2.0 * fract(p * C.www) - 1.0;
          vec3 h = abs(x) - 0.5;
          vec3 ox = floor(x + 0.5);
          vec3 a0 = x - ox;
          m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
          vec3 g;
          g.x  = a0.x  * x0.x  + h.x  * x0.y;
          g.yz = a0.yz * x12.xz + h.yz * x12.yw;
          return 130.0 * dot(m, g);
        }

        void main(){
          vec2 st = vUv;
          float m = texture2D(u_mask, st).r;
          /* borde orgánico: el ruido animado deforma el umbral */
          float n = snoise(st * 5.0 + vec2(u_time * 0.3, u_time * 0.4)) * 0.5 + 0.5;
          float mask = smoothstep(0.08, 0.34 + n * 0.36, m);
          mask = mask * mask * (3.0 - 2.0 * mask);
          vec4 reveal = texture2D(u_tex, st);
          gl_FragColor = vec4(reveal.rgb, reveal.a * mask * 0.97);
        }`;

      const compila = (tipo: number, src: string) => {
        const sh = G.createShader(tipo)!;
        G.shaderSource(sh, src);
        G.compileShader(sh);
        if (!G.getShaderParameter(sh, G.COMPILE_STATUS)) {
          console.warn("[hero] shader error:", G.getShaderInfoLog(sh));
          return null;
        }
        return sh;
      };
      const vs = compila(G.VERTEX_SHADER, VS);
      const fs = compila(G.FRAGMENT_SHADER, FS);
      if (!vs || !fs) return;
      const prog = G.createProgram()!;
      G.attachShader(prog, vs);
      G.attachShader(prog, fs);
      G.linkProgram(prog);
      if (!G.getProgramParameter(prog, G.LINK_STATUS)) {
        console.warn("[hero] link error:", G.getProgramInfoLog(prog));
        return;
      }
      G.useProgram(prog);

      const buf = G.createBuffer();
      G.bindBuffer(G.ARRAY_BUFFER, buf);
      G.bufferData(G.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), G.STATIC_DRAW);
      const loc = G.getAttribLocation(prog, "a_pos");
      G.enableVertexAttribArray(loc);
      G.vertexAttribPointer(loc, 2, G.FLOAT, false, 0, 0);

      const uMask = G.getUniformLocation(prog, "u_mask");
      const uTex = G.getUniformLocation(prog, "u_tex");
      const uTime = G.getUniformLocation(prog, "u_time");

      /* imagen del taller → textura */
      const texReveal = G.createTexture();
      G.bindTexture(G.TEXTURE_2D, texReveal);
      G.texParameteri(G.TEXTURE_2D, G.TEXTURE_WRAP_S, G.CLAMP_TO_EDGE);
      G.texParameteri(G.TEXTURE_2D, G.TEXTURE_WRAP_T, G.CLAMP_TO_EDGE);
      G.texParameteri(G.TEXTURE_2D, G.TEXTURE_MIN_FILTER, G.LINEAR);
      G.texParameteri(G.TEXTURE_2D, G.TEXTURE_MAG_FILTER, G.LINEAR);
      G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL, true);
      const img = new Image();
      img.onload = () => {
        G.bindTexture(G.TEXTURE_2D, texReveal);
        G.texImage2D(G.TEXTURE_2D, 0, G.RGBA, G.RGBA, G.UNSIGNED_BYTE, img);
      };
      img.src = "/img/reveal-workshop.webp";

      /* textura de la estela (se sube cada frame) */
      const texMask = G.createTexture();
      G.bindTexture(G.TEXTURE_2D, texMask);
      G.texParameteri(G.TEXTURE_2D, G.TEXTURE_WRAP_S, G.CLAMP_TO_EDGE);
      G.texParameteri(G.TEXTURE_2D, G.TEXTURE_WRAP_T, G.CLAMP_TO_EDGE);
      G.texParameteri(G.TEXTURE_2D, G.TEXTURE_MIN_FILTER, G.LINEAR);
      G.texParameteri(G.TEXTURE_2D, G.TEXTURE_MAG_FILTER, G.LINEAR);

      G.enable(G.BLEND);
      G.blendFunc(G.SRC_ALPHA, G.ONE_MINUS_SRC_ALPHA);
      G.clearColor(0, 0, 0, 0);

      let W = 0, H = 0;
      const resize = () => {
        const r = sec.getBoundingClientRect();
        W = Math.max(2, Math.round(r.width));
        H = Math.max(2, Math.round(r.height));
        canvas!.width = W; canvas!.height = H;
        trail.width = W; trail.height = H;
        G.viewport(0, 0, W, H);
      };

      /* cursor con inercia (lerp) */
      const target = { x: -999, y: -999, inside: false };
      let curX = -999, curY = -999;
      let R = 200;
      let running = false, raf = 0, inactivo = 0;

      const loop = (t: number) => {
        G.clear(G.COLOR_BUFFER_BIT); // limpia cada frame: sin acumulación de imágenes
        curX += (target.x - curX) * 0.12;
        curY += (target.y - curY) * 0.12;

        /* estela 2D: disipación + gota radial en el cursor */
        tctx.globalCompositeOperation = "destination-out";
        tctx.fillStyle = "rgba(0,0,0,0.10)";
        tctx.fillRect(0, 0, W, H);
        if (target.inside && curX >= 0) {
          tctx.globalCompositeOperation = "source-over";
          const g = tctx.createRadialGradient(curX, curY, R * 0.15, curX, curY, R);
          g.addColorStop(0, "rgba(255,255,255,0.9)");
          g.addColorStop(0.55, "rgba(255,255,255,0.42)");
          g.addColorStop(1, "rgba(255,255,255,0)");
          tctx.fillStyle = g;
          tctx.beginPath();
          tctx.arc(curX, curY, R, 0, Math.PI * 2);
          tctx.fill();
        }

        /* subir la estela como textura */
        G.bindTexture(G.TEXTURE_2D, texMask);
        G.texImage2D(G.TEXTURE_2D, 0, G.RGBA, G.RGBA, G.UNSIGNED_BYTE, trail);

        /* dibujar el quad con el shader */
        G.uniform1i(uMask, 0);
        G.uniform1i(uTex, 1);
        G.uniform1f(uTime, t * 0.001);
        G.activeTexture(G.TEXTURE0);
        G.bindTexture(G.TEXTURE_2D, texMask);
        G.activeTexture(G.TEXTURE1);
        G.bindTexture(G.TEXTURE_2D, texReveal);
        G.drawArrays(G.TRIANGLE_STRIP, 0, 4);

        if (!target.inside) {
          inactivo++;
          if (inactivo > 40) {
            G.clear(G.COLOR_BUFFER_BIT);
            tctx.clearRect(0, 0, W, H);
            running = false;
            return;
          }
        } else inactivo = 0;
        raf = requestAnimationFrame(loop);
      };

      const arranca = () => { if (!running) { running = true; raf = requestAnimationFrame(loop); } };
      const onMove = (e: MouseEvent) => {
        const r = sec.getBoundingClientRect();
        target.x = e.clientX - r.left;
        target.y = e.clientY - r.top;
        if (!target.inside) { curX = target.x; curY = target.y; }
        target.inside = true;
        arranca();
      };
      const onLeave = () => { target.inside = false; };

      resize();
      R = Math.max(140, Math.min(W, H) * 0.20);
      window.addEventListener("resize", resize);
      sec.addEventListener("mousemove", onMove, { passive: true });
      sec.addEventListener("mouseleave", onLeave);

      const limpiar = () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("resize", resize);
        sec.removeEventListener("mousemove", onMove);
        sec.removeEventListener("mouseleave", onLeave);
        if (canvas) canvas.remove();
        canvas = null;
      };
      (sec as unknown as { __heroCleanup?: () => void }).__heroCleanup = limpiar;
    } catch (e) {
      console.warn("[hero] efecto desactivado:", e instanceof Error ? e.message : e);
      if (canvas) canvas.remove();
    }
  }, []);

  return (
    <section
      id="taller"
      ref={secRef}
      className="relative flex min-h-[100svh] flex-col justify-between px-6 pt-24 md:px-12"
    >
      {/* v3.84: el canvas del efecto se crea dinámicamente en el useEffect
          (ver arriba) — se añade aquí con z-30, por encima del contenido. */}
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
