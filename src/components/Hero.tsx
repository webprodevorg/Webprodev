"use client";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import Link from "next/link";
import { WordReveal, OriginButton } from "./fx";
import { useLang, useLocalized } from "@/lib/useLang";
import { tr } from "@/lib/i18n";

export default function Hero() {
  const lang = useLang();
  const L = useLocalized();

  /* v3.83 — el efecto EXACTO del vídeo con Three.js + GLSL (lo que pidió
     Gerard por tercera vez, sin excusas de peso):
     · Simulación de FLUIDO real en un FBO ping-pong: la "tinta" se inyecta
       en el cursor (fuerza según velocidad), se difumina (blur 3×3) y se
       disipa (damping) → la ola con cola e inercia del vídeo.
     · Composición con el fragment shader de Gerard: ruido Simplex 2D
       animado que deforma el borde + smoothstep (feathering continuo) +
       mezcla base/reveal.
     · Radio reducido al ~40% del anterior para no tapar el texto.
     · Inercia del cursor con lerp 0.1.
     · Pausa al retirar el ratón (cero CPU en reposo). Fallback sin WebGL. */
  const secRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (document.documentElement.classList.contains("no-intro")) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const sec = secRef.current;
    const canvas = canvasRef.current;
    if (!sec || !canvas) return;
    try {

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas, alpha: true, antialias: true, premultipliedAlpha: false,
      });
      renderer.setClearColor(0x000000, 0); // transparente: el fondo es el papel
    } catch { return; }

    /* ── ruido Simplex 2D (Ashima) ── */
    const SNOISE = `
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
      }`;

    const VS = `
      varying vec2 vUv;
      void main(){
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }`;

    const FS_FLUIDO2 = `
      precision highp float;
      varying vec2 vUv;
      uniform sampler2D u_prev;
      uniform vec2 u_texel;
      uniform vec2 u_mouse;    // px del FBO
      uniform float u_radio;   // px del FBO
      uniform float u_fuerza;
      uniform float u_damping;
      uniform vec2 u_res;      // resolución del FBO
      void main(){
        float v = 0.0;
        v += texture2D(u_prev, vUv + vec2(-u_texel.x,-u_texel.y)).r * 0.0625;
        v += texture2D(u_prev, vUv + vec2( 0.0,-u_texel.y)).r * 0.125;
        v += texture2D(u_prev, vUv + vec2( u_texel.x,-u_texel.y)).r * 0.0625;
        v += texture2D(u_prev, vUv + vec2(-u_texel.x, 0.0)).r * 0.125;
        v += texture2D(u_prev, vUv + vec2( 0.0, 0.0)).r * 0.25;
        v += texture2D(u_prev, vUv + vec2( u_texel.x, 0.0)).r * 0.125;
        v += texture2D(u_prev, vUv + vec2(-u_texel.x, u_texel.y)).r * 0.0625;
        v += texture2D(u_prev, vUv + vec2( 0.0, u_texel.y)).r * 0.125;
        v += texture2D(u_prev, vUv + vec2( u_texel.x, u_texel.y)).r * 0.0625;
        vec2 px = vUv * u_res;
        float r = length(px - u_mouse);
        float brush = exp(-(r*r) / (2.0*u_radio*u_radio));
        float valor = clamp(v * u_damping + brush * u_fuerza, 0.0, 1.0);
        gl_FragColor = vec4(vec3(valor), 1.0);
      }`;

    /* ── Pase 2: composición (el shader de Gerard: ruido + smoothstep) ── */
    const FS_COMP = `
      precision highp float;
      varying vec2 vUv;
      uniform sampler2D u_mask;    // fluido (persistencia)
      uniform sampler2D u_tex;     // imagen del taller
      uniform vec2 u_res;
      uniform float u_time;
      ${SNOISE}
      void main(){
        vec2 st = vUv;
        float m = texture2D(u_mask, st).r;
        /* borde orgánico: el ruido deforma el umbral del smoothstep */
        float n = snoise(st * 5.0 + vec2(u_time * 0.25, u_time * 0.35)) * 0.5 + 0.5;
        float mask = smoothstep(0.05, 0.30 + n * 0.34, m);
        mask = mask * mask * (3.0 - 2.0 * mask);
        vec4 reveal = texture2D(u_tex, st);
        gl_FragColor = vec4(reveal.rgb, reveal.a * mask * 0.97);
      }`;

    const scene = new THREE.Scene();
    const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.Material());

    const matFluido = new THREE.ShaderMaterial({
      vertexShader: VS, fragmentShader: FS_FLUIDO2, depthTest: false, depthWrite: false,
      uniforms: {
        u_prev: { value: null as THREE.Texture | null },
        u_texel: { value: new THREE.Vector2() },
        u_mouse: { value: new THREE.Vector2(-999, -999) },
        u_radio: { value: 30 },
        u_fuerza: { value: 1 },
        u_damping: { value: 0.985 },
        u_res: { value: new THREE.Vector2() },
      },
    });
    const matComp = new THREE.ShaderMaterial({
      vertexShader: VS, fragmentShader: FS_COMP, depthTest: false, depthWrite: false, transparent: true,
      uniforms: {
        u_mask: { value: null as THREE.Texture | null },
        u_tex: { value: null as THREE.Texture | null },
        u_res: { value: new THREE.Vector2() },
        u_time: { value: 0 },
      },
    });

    /* imagen del taller → textura */
    const texReveal = new THREE.Texture(new Image());
    const img = new Image();
    img.onload = () => { texReveal.image = img; texReveal.needsUpdate = true; };
    img.src = "/img/reveal-workshop.webp";
    texReveal.minFilter = THREE.LinearFilter;
    texReveal.magFilter = THREE.LinearFilter;
    texReveal.wrapS = THREE.ClampToEdgeWrapping;
    texReveal.wrapT = THREE.ClampToEdgeWrapping;

    /* FBOs del fluido (resolución 1/4) */
    let rtA: THREE.WebGLRenderTarget, rtB: THREE.WebGLRenderTarget;
    const mkRT = (w: number, h: number) => new THREE.WebGLRenderTarget(w, h, {
      minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter,
      wrapS: THREE.ClampToEdgeWrapping, wrapT: THREE.ClampToEdgeWrapping,
      depthBuffer: false,
    });

    let W = 0, H = 0, FW = 0, FH = 0;
    const resize = () => {
      const r = sec.getBoundingClientRect();
      W = Math.max(2, Math.round(r.width));
      H = Math.max(2, Math.round(r.height));
      renderer.setSize(W, H, false);
      canvas.width = W; canvas.height = H;
      FW = Math.max(64, Math.round(W / 4));
      FH = Math.max(48, Math.round(H / 4));
      rtA?.dispose(); rtB?.dispose();
      rtA = mkRT(FW, FH);
      rtB = mkRT(FW, FH);
      matFluido.uniforms.u_texel.value.set(1 / FW, 1 / FH);
      matFluido.uniforms.u_res.value.set(FW, FH);
      matComp.uniforms.u_res.value.set(W, H);
    };

    const target = { x: -999, y: -999, inside: false };
    let curX = -999, curY = -999, vx = 0, vy = 0, lx = -999, ly = -999;
    let running = false, raf = 0, inactivo = 0;

    const loop = (t: number) => {
      /* inercia del cursor (lerp 0.1) */
      curX += (target.x - curX) * 0.1;
      curY += (target.y - curY) * 0.1;

      /* pase 1: fluido → rtB */
      const escX = curX * (FW / W);
      const escY = (H - curY) * (FH / H); // flip Y
      matFluido.uniforms.u_prev.value = rtA.texture;
      matFluido.uniforms.u_mouse.value.set(escX, escY);
      matFluido.uniforms.u_radio.value = Math.max(8, Math.min(FW, FH) * 0.09);
      matFluido.uniforms.u_fuerza.value = 0.9 + Math.min(2.6, Math.hypot(vx, vy) * 0.07);
      quad.material = matFluido;
      renderer.setRenderTarget(rtB);
      renderer.render(scene, cam);
      /* swap */
      const tmp = rtA; rtA = rtB; rtB = tmp;

      /* pase 2: composición → canvas */
      matComp.uniforms.u_mask.value = rtA.texture;
      matComp.uniforms.u_tex.value = texReveal;
      matComp.uniforms.u_time.value = t * 0.001;
      quad.material = matComp;
      renderer.setRenderTarget(null);
      renderer.render(scene, cam);

      if (!target.inside) {
        inactivo++;
        if (inactivo > 45) {
          /* disipado: limpiamos el FBO y paramos */
          renderer.setRenderTarget(rtA); renderer.clear();
          renderer.setRenderTarget(rtB); renderer.clear();
          renderer.setRenderTarget(null);
          running = false;
          return;
        }
      } else inactivo = 0;
      raf = requestAnimationFrame(loop);
    };

    const arranca = () => { if (!running) { running = true; raf = requestAnimationFrame(loop); } };
    const onMove = (e: MouseEvent) => {
      const r = sec.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      vx = lx >= 0 ? x - lx : 0;
      vy = ly >= 0 ? y - ly : 0;
      lx = x; ly = y;
      target.x = x; target.y = y;
      if (!target.inside) { curX = x; curY = y; }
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
      renderer.dispose();
      rtA?.dispose(); rtB?.dispose();
      texReveal.dispose();
    };
    } catch (e) {
      console.warn("[hero] efecto desactivado:", e instanceof Error ? e.message : e);
    }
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
