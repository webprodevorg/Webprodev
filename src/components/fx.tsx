"use client";
import Link from "next/link";
// ══ FX — arsenal motion v3 (solo motion/react + CSS + WebGL crudo; cero kits) ══
import {
  useEffect, useRef, useState, Fragment, type ReactNode, type MouseEvent,
} from "react";
import {
  motion, useInView, useScroll, useTransform, type MotionValue,
} from "motion/react";
import { useLang } from "@/lib/useLang";
import { tr } from "@/lib/i18n";

export const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/* ── WMark — la marca del taller (gemela vectorial del tile /img/wpd-mark.png).
   En currentColor: hereda el blend difference de la Nav y los temas. ── */
export function WMark({ className = "h-[15px] w-[15px]" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 18 18"
      aria-hidden
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M1.6 3.8 L5.2 14.4 L9 7.2 L12.8 14.4 L16.4 3.8" />
    </svg>
  );
}

/* ── WordReveal: visible en SSR; con JS (html.js) anima palabra a palabra ── */
export function WordReveal({
  text, className = "", delay = 0, stagger = 0.045, as: Tag = "span", plain = false,
}: {
  text: string; className?: string; delay?: number; stagger?: number;
  as?: "span" | "p" | "h1" | "h2";
  /** v3.95 — `plain`: el texto se renderiza UNA sola vez (las palabras animadas
   *  son el propio texto: nada de capa .sr-only duplicada ni aria-hidden). Lo
   *  pide la portada, donde el <h1> y los <h2> se leían doblados en el HTML.
   *  Sin el flag, el render es idéntico byte a byte: las demás páginas no cambian. */
  plain?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.classList.add("wr-in"); io.disconnect(); } },
      { rootMargin: "-8% 0px", threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const words = text.split(" ");
  const Comp: any = Tag;
  const mapa = words.map((w, i) => (
    <Fragment key={i}>
      <span className="wrp">
        <span className="wr-w inline-block" style={{ ["--d" as string]: `${delay + i * stagger}s` }}>
          {w}
        </span>
      </span>
      {i < words.length - 1 ? " " : ""}
    </Fragment>
  ));
  if (plain) return <Comp ref={ref} className={`wr wr-plain ${className}`}>{mapa}</Comp>;
  return (
    <Comp ref={ref} className={`wr ${className}`}>
      {/* v3.11 a11y: nada de aria-label en <span>/<p> (prohibido). El texto
          íntegro vive en .sr-only; la coreografía visual es aria-hidden. */}
      <span className="sr-only">{text}</span>
      <span aria-hidden className="contents">{mapa}</span>
    </Comp>
  );
}

/* ── Fill: statement que se ilumina palabra a palabra con el scroll ──
      SSR = texto plano completo (anti-huecos); tras mount = vivo.       */
export function Fill({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [cfg, setCfg] = useState<{ lo: string; hi: string } | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.88", "start 0.28"] });
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    // v3.11 a11y: el suelo del efecto era opacity 0.13 (~1.3:1, suspenso).
    // Ahora se interpola COLOR --fill-lo → color heredado, ambos ≥ 4.5:1
    // sobre su fondo (ver globals.css). Se relee si cambia el tema.
    // v3.46 (informe PSI): la lectura va DENTRO de rAF — computar estilos en
    // el mismo tick que las mutaciones de hidratación es un reflow forzado.
    const read = () => {
      requestAnimationFrame(() => {
        const cs = getComputedStyle(el);
        const lo = cs.getPropertyValue("--fill-lo").trim();
        if (lo) setCfg({ lo, hi: cs.color });
      });
    };
    read();
    const mo = new MutationObserver(read);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => mo.disconnect();
  }, []);
  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((w, i) =>
          cfg ? (
            <FillWord key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}
              word={w} last={i === words.length - 1} lo={cfg.lo} hi={cfg.hi} />
          ) : (
            <span key={i}>{w}{i < words.length - 1 ? " " : ""}</span>
          ),
        )}
      </span>
    </p>
  );
}
function FillWord({ progress, range, word, last, lo, hi }: {
  progress: MotionValue<number>; range: [number, number]; word: string; last: boolean; lo: string; hi: string;
}) {
  const color = useTransform(progress, range, [lo, hi]);
  return (
    <>
      <motion.span style={{ color }} className="inline-block">
        {word}
      </motion.span>
      {last ? "" : " "}
    </>
  );
}

/* ── Curtain (arsenal): persiana de 5 columnas — guardada para transiciones
      entre páginas. La carga inicial la hace <Preloader>. ── */
const CURTAIN_COLORS = ["#E9E2D6", "#D8C7AD", "#B59F82", "#7E6547", "#1A1713"];
export function Curtain({ show = true }: { show?: boolean }) {
  const [gone, setGone] = useState(false);
  if (gone || !show) return null;
  return (
    <div aria-hidden className="prel pointer-events-none fixed inset-0 z-[200] overflow-clip">
      {CURTAIN_COLORS.map((c, i) => (
        <motion.div
          key={i}
          initial={{ y: 0 }}
          animate={{ y: "-100%" }}
          transition={{ duration: 0.78, ease: EASE, delay: 0.06 + i * 0.075 }}
          onAnimationComplete={i === CURTAIN_COLORS.length - 1 ? () => setGone(true) : undefined}
          className="absolute inset-y-0"
          style={{ left: `${i * 20}%`, width: "20.4%", background: c }}
        />
      ))}
    </div>
  );
}

/* ── Preloader v3.21 — base Immersive Garden × aparición Izanami ──────
   Gerard pasó las dos referencias con la mezcla exacta:
   · BASE (immersive-g.com): papel claro, marca letterspaced pequeña a
     la izquierda y UNA sola hairline larga que se dibuja despacio.
     Sin marco, sin contador, sin lema de esquina: lujo silencioso.
   · TEXTO (izanami-official.com): un susurro baja-izquierda que se
     materializa desde blur amplio, un pelín más grande, UNA sola vez
     (2,2 s). Al no haber swap de frases es imposible el bug de la
     frase duplicada en varios puntos de la pantalla.
   · De la casa: la frase es nuestra, una vez por sesión, y los robots
     (no-intro) no lo ven: el CSS (.prel) lo garantiza. */
// v3.21: la frase también habla catalán (según la ruta /ca).
const PREL_FRASES = {
  es: "Recuerda cómo se sentía lo hecho a mano.",
  ca: "Recorda com se sentia allò fet a mà.",
  en: "Remember what handmade used to feel like.",
  it: "Ricordi com'era ciò che era fatto a mano.",
  de: "Erinnerst du dich, wie sich Handgemachtes anfühlte?",
  fr: "Souviens-toi de la sensation du fait main.",
} as const;

export function Preloader() {
  const lang = useLang();
  const [phase, setPhase] = useState<"load" | "reveal" | "gone">("load");

  useEffect(() => {
    try {
      if (document.documentElement.classList.contains("no-intro")) { setPhase("gone"); return; }
      if (sessionStorage.getItem("wpd_intro")) { setPhase("gone"); return; }
    } catch { /* sin storage */ }
    /* v3.42: ≈ 3 s en total (2,1 hold + 0,9 disolución) — la firma se
       queda; la espera de 5,6 s la pagaba el LCP móvil en el PageSpeed.
       v3.94.38 (auditoría 6.4): 1,5 + 0,7 s — los medidores ya no lo ven
       (html.no-intro), y para personas la firma se siente sin pagar 3 s. */
    const t = setTimeout(() => setPhase("reveal"), 1500);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (phase !== "reveal") return;
    const id = setTimeout(() => {
      setPhase("gone");
      try { sessionStorage.setItem("wpd_intro", "1"); } catch { /* ok */ }
    }, 700);
    return () => clearTimeout(id);
  }, [phase]);

  if (phase === "gone") return null;

  return (
    <motion.div
      className="prel pointer-events-none fixed inset-0 z-[200] overflow-hidden bg-paper text-ink"
      role="status"
      aria-label={tr(lang, "Abriendo el taller", "Obrint el taller")}
      initial={false}
      animate={
        phase === "reveal"
          ? { opacity: 0, scale: 1.028, filter: "blur(26px)" }
          : { opacity: 1, scale: 1, filter: "blur(0px)" }
      }
      transition={{ duration: 0.9, ease: EASE }}
    >
      {/* fila base (Immersive Garden): marca letterspaced + hairline larga */}
      <div className="absolute inset-0 flex items-center">
        <div className="ml-[9%] flex w-[66%] max-w-[760px] items-center gap-6 md:ml-[12%] md:gap-9">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.1, ease: EASE, delay: 0.3 }}
            className="flex shrink-0 items-center gap-3.5"
          >
            <WMark className="h-[14px] w-[14px]" />
            <span className="font-sans text-[12.5px] font-bold uppercase tracking-[0.36em] text-ink/92">
              WebProDev
            </span>
          </motion.span>
          <span aria-hidden className="relative h-px flex-1 overflow-hidden">
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.3, ease: EASE, delay: 0.45 }}
              className="absolute inset-0 origin-left bg-ink/35"
            />
            <span className="absolute inset-0 bg-ink/10" />
          </span>
        </div>
      </div>

      {/* la frase (Izanami): se materializa una vez, baja-izquierda, desde
          blur amplio. Un susurro, no un rótulo. */}
      <motion.p
        initial={{ opacity: 0, y: 12, scale: 1.02, filter: "blur(16px)" }}
        animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
        transition={{ duration: 1.15, ease: EASE, delay: 0.8 }}
        className="absolute left-[9%] top-[54.5%] max-w-[78%] text-left font-serif italic text-xl leading-snug text-ink/85 md:left-[12%] md:max-w-[46%] md:text-[1.65rem]"
      >
        {PREL_FRASES[lang]}
      </motion.p>
    </motion.div>
  );
}


/* ── OriginButton: fill desde el punto del hover + tirón magnético (desktop) ── */
export function OriginButton({
  children, href, variant = "line", className = "",
}: {
  children: ReactNode; href: string; variant?: "line" | "solid" | "night"; className?: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });
  const [pull, setPull] = useState({ x: 0, y: 0 });
  const onEnter = (e: MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (r) setOrigin({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
  };
  const onMove = (e: MouseEvent) => {
    if (typeof window !== "undefined" && !window.matchMedia("(pointer: fine)").matches) return;
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setPull({ x: (e.clientX - r.left - r.width / 2) * 0.18, y: (e.clientY - r.top - r.height / 2) * 0.3 });
  };
  const skin =
    variant === "solid"
      ? "border-ink bg-ink text-paper"
      : variant === "night"
        ? "border-nink/40 text-nink hover:text-night"
        : "border-ink/30 text-ink hover:text-paper";
  const fill = variant === "night" ? "bg-nink" : "bg-ink";
  return (
    /* v3.34: Link en lugar de <a> a pelo — los CTA internos ya son soft nav
       y la música del taller no se corta al seguirlos (wa.me sigue yendo a
       recarga por ser externo, como debe ser). */
    <Link
      ref={ref} href={href} onMouseEnter={onEnter} onMouseMove={onMove} onMouseLeave={() => setPull({ x: 0, y: 0 })}
      style={{ transform: `translate3d(${pull.x}px, ${pull.y}px, 0)` }}
      className={`group relative inline-flex items-center gap-3 overflow-hidden rounded-full border px-8 py-4 font-mono text-[13px] uppercase tracking-[0.18em] transition-[color,transform] duration-300 ease-out ${skin} ${className}`}
    >
      <span className={`absolute inset-0 rounded-full ${fill} scale-0 transition-transform duration-500 ease-out group-hover:scale-[2.5]`}
        style={{ transformOrigin: `${origin.x}% ${origin.y}%` }} />
      <span className="relative z-10">{children}</span>
      <span className="relative z-10 transition-transform duration-500 group-hover:translate-x-1">→</span>
    </Link>
  );
}

/* ── ActionButton: la misma animación Origin, pero como <button> ─────
   (para submits y acciones: test, calculadora, radiografía)           */
export function ActionButton({
  children, onClick, type = "button", variant = "solid", className = "", disabled = false,
}: {
  children: ReactNode; onClick?: () => void; type?: "button" | "submit";
  variant?: "line" | "solid" | "night"; className?: string; disabled?: boolean;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });
  const [pull, setPull] = useState({ x: 0, y: 0 });
  const onEnter = (e: MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (r) setOrigin({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
  };
  const onMove = (e: MouseEvent) => {
    if (typeof window !== "undefined" && !window.matchMedia("(pointer: fine)").matches) return;
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setPull({ x: (e.clientX - r.left - r.width / 2) * 0.18, y: (e.clientY - r.top - r.height / 2) * 0.3 });
  };
  const skin =
    variant === "solid"
      ? "border-ink bg-ink text-paper"
      : variant === "night"
        ? "border-nink/40 text-nink hover:text-night"
        : "border-ink/30 text-ink hover:text-paper";
  const fill = variant === "night" ? "bg-nink" : "bg-ink";
  return (
    <button
      ref={ref} type={type} onClick={onClick} disabled={disabled}
      onMouseEnter={onEnter} onMouseMove={onMove} onMouseLeave={() => setPull({ x: 0, y: 0 })}
      style={{ transform: `translate3d(${pull.x}px, ${pull.y}px, 0)` }}
      className={`group relative inline-flex items-center gap-3 overflow-hidden rounded-full border px-8 py-4 font-mono text-[13px] uppercase tracking-[0.18em] transition-[color,transform] duration-300 ease-out disabled:cursor-not-allowed disabled:opacity-40 ${skin} ${className}`}
    >
      <span className={`absolute inset-0 rounded-full ${fill} scale-0 transition-transform duration-500 ease-out group-hover:scale-[2.5]`}
        style={{ transformOrigin: `${origin.x}% ${origin.y}%` }} />
      <span className="relative z-10">{children}</span>
      <span className="relative z-10 transition-transform duration-500 group-hover:translate-x-1">→</span>
    </button>
  );
}
export function CountUp({ value, prefix = "", suffix = "" }: { value: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / 1600);
      setN(Math.round((1 - Math.pow(1 - p, 4)) * value));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);
  return <span ref={ref} className="tabular-nums">{prefix}{n}{suffix}</span>;
}

/* ── Reveal: fade-up al entrar (envoltorio client para usar desde RSC) ── */
export function Reveal({
  children, className = "", delay = 0, y = 26, as = "div",
}: {
  children: ReactNode; className?: string; delay?: number; y?: number; as?: "div" | "figure" | "dl";
}) {
  const M = (motion as any)[as];
  // v3.94.31 (auditoría 1.7): sin JS el contenido debe verse. En SSR
  // (mounted=false) initial={false} → el HTML servido sale visible, no con
  // opacity:0; en cliente la animación fade-up funciona igual.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return (
    <M initial={mounted ? { opacity: 0, y } : false} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-5% 0px" }} transition={{ duration: 0.9, ease: EASE, delay }}
      className={className}>
      {children}
    </M>
  );
}

/* ── SmoothScroll: inercia tipo Lenis, 100% propia (desktop; no rompe nada) ── */
export function SmoothScroll() {
  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wide = window.matchMedia("(min-width: 768px)").matches;
    if (!fine || reduced || !wide) return;
    let target = window.scrollY, current = target, raf = 0;
    /* v3.46 (informe PSI): scrollHeight NO se relee en cada evento de rueda
       (lectura geométrica tras invalidar estilos = reflow forzado). Se
       cachea y se recalcula solo con resize/load. */
    const calcMax = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    let max = calcMax();
    const onResize = () => { max = calcMax(); };
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("load", onResize, { once: true });
    const step = () => {
      /* v3.27 (bug del «ver precios» que Gerard nos enseñó): si entre frames
        la página saltó por su cuenta (un anchor del hero, Home/End, arrastrar
        la barra, buscar en página…), el salto manda y aquí termina la
        inercia — escribir encima sería tragarse el click del visitante. */
      if (Math.abs(window.scrollY - current) > 2) {
        current = target = window.scrollY;
        raf = 0;
        return;
      }
      current += (target - current) * 0.11;
      if (Math.abs(target - current) < 0.6) { current = target; raf = 0; }
      window.scrollTo(0, current);
      if (raf) raf = requestAnimationFrame(step);
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(step); };
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey) return;
      if (document.body.style.overflow === "hidden") return;
      e.preventDefault();
      const dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
      target = Math.min(max, Math.max(0, target + dy));
      kick();
    };
    const onScroll = () => {
      if (Math.abs(window.scrollY - current) > 2) {
        current = target = window.scrollY;
        if (raf) { cancelAnimationFrame(raf); raf = 0; }
      }
    };
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return null;
}

/* ── CursorFX: punto + anillo con inercia (cursor nativo intacto) ── */
export function CursorFX() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let x = -100, y = -100, rx = -100, ry = -100, raf = 0, hot = false, seen = false;
    const move = (e: globalThis.MouseEvent) => {
      x = e.clientX; y = e.clientY;
      const t = e.target as HTMLElement | null;
      hot = !!t?.closest?.("a,button,[role='button']");
      if (!seen && dotRef.current && ringRef.current) {
        seen = true;
        dotRef.current.style.opacity = "1";
        ringRef.current.style.opacity = "1";
      }
    };
    const loop = () => {
      rx += (x - rx) * 0.16; ry += (y - ry) * 0.16;
      if (dotRef.current) dotRef.current.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`;
      if (ringRef.current) ringRef.current.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%) scale(${hot ? 1.9 : 1})`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("mousemove", move, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => { window.removeEventListener("mousemove", move); cancelAnimationFrame(raf); };
  }, []);
  return (
    <>
      <div ref={dotRef} aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[300] h-1.5 w-1.5 rounded-full bg-brassl opacity-0 transition-opacity duration-500" />
      <div ref={ringRef} aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[299] h-8 w-8 rounded-full border border-mute/40 opacity-0 transition-opacity duration-500" />
    </>
  );
}

/* ── AuroraGL ═════════════════════════════════════════════════════════════
   La firma de la v3: aurora boreal viva en GLSL puro (fbm con domain
   warping). SIN partículas: es un campo de gradiente fluido.
   - WebGL crudo, cero librerías · pausa fuera de pantalla · reduced-motion
     dibuja un frame estático · resolución al 50% (sobrado para un glow)   */
const AURORA_FS = `
precision highp float;
uniform float uT; uniform vec2 uR; uniform vec2 uM; uniform float uS;
float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float no(vec2 p){vec2 i=floor(p);vec2 f=fract(p);f=f*f*(3.-2.*f);
return mix(mix(hs(i),hs(i+vec2(1.,0.)),f.x),mix(hs(i+vec2(0.,1.)),hs(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float v=0.;float a=.5;
for(int i=0;i<5;i++){v+=a*no(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return v;}
void main(){
vec2 uv=gl_FragCoord.xy/uR;
vec2 p=uv;
p.x*=uR.x/uR.y;
float t=uT*.045;
vec2 q=vec2(fbm(p*1.5+vec2(t,-t*.6)),fbm(p*1.5+vec2(-t*.4,t*.5)));
vec2 off=(uM-.5)*.3;
vec2 r=vec2(fbm(p*1.5+q*1.7+vec2(1.7,9.2)+off),fbm(p*1.5+q*1.7+vec2(8.3,2.8)-off));
float f=fbm(p*1.5+r*1.55);
float curt=fbm(vec2(p.x*2.6+t*.5,p.y*.55));
float hor=smoothstep(1.05,.1,uv.y)*smoothstep(-.45,.3,uv.y);
float b=smoothstep(.22,.8,f)*(.55+.45*curt)*hor*uS;
vec3 col=vec3(.05,.046,.086);
vec3 teal=vec3(.40,.95,.82);
vec3 blue=vec3(.48,.68,1.);
vec3 viol=vec3(.72,.56,1.);
float seg=f+q.y;
vec3 aura=mix(teal,viol,smoothstep(.45,1.05,seg));
aura=mix(aura,blue,smoothstep(.3,.72,length(q))*.55);
col=mix(col,aura,clamp(b*1.25,0.,1.));
col+=aura*pow(max(b-.42,0.)*1.8,1.6)*.75;
col+=(hs(uv*7.+fract(uT))-.5)*.012;
gl_FragColor=vec4(col,1.);}`;

function initAurora(canvas: HTMLCanvasElement, strength: number) {
    const gl = canvas.getContext("webgl", {
      antialias: false, depth: false, stencil: false, alpha: false, powerPreference: "low-power",
    });
    if (!gl) { canvas.style.display = "none"; return; }

    const sh = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}"));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, AURORA_FS));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { canvas.style.display = "none"; return; }
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uT = gl.getUniformLocation(prog, "uT");
    const uR = gl.getUniformLocation(prog, "uR");
    const uM = gl.getUniformLocation(prog, "uM");
    const uS = gl.getUniformLocation(prog, "uS");
    gl.uniform1f(uS, strength);

    const SCALE = 0.5;
    const resize = () => {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      canvas.width = Math.max(2, Math.floor(w * SCALE));
      canvas.height = Math.max(2, Math.floor(h * SCALE));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uR, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener("resize", resize);

    let mx = 0.5, my = 0.4, smx = 0.5, smy = 0.4;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const onMove = (e: globalThis.MouseEvent) => {
      mx = e.clientX / window.innerWidth;
      my = 1 - e.clientY / window.innerHeight;
    };
    if (fine) window.addEventListener("mousemove", onMove, { passive: true });

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, visible = true, start = performance.now();
    const draw = () => {
      smx += (mx - smx) * 0.03;
      smy += (my - smy) * 0.03;
      gl.uniform1f(uT, (performance.now() - start) / 1000 + 14);
      gl.uniform2f(uM, smx, smy);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = () => { draw(); raf = requestAnimationFrame(loop); };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf && !reduced) raf = requestAnimationFrame(loop);
      if (!visible && raf) { cancelAnimationFrame(raf); raf = 0; }
    });
    io.observe(canvas);
    if (reduced) draw(); // un frame bonito y quieto
    else raf = requestAnimationFrame(loop);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
      if (fine) window.removeEventListener("mousemove", onMove);
    };
}

export function AuroraGL({ className = "", strength = 1 }: { className?: string; strength?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    // v3.11 perf: compilar el shader en un hueco de reposo (idle). La aurora
    // no es LCP; así no pisa el arranque (menos TBT / main-thread work).
    let cancelled = false;
    let cleanup: (() => void) | undefined;
    const boot = () => { if (!cancelled) cleanup = initAurora(canvas, strength) as unknown as () => void; };
    const ric = (window as unknown as { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void });
    let id: number | undefined;
    if (typeof ric.requestIdleCallback === "function") id = ric.requestIdleCallback(boot, { timeout: 1200 });
    else id = window.setTimeout(boot, 250);
    return () => {
      cancelled = true;
      if (id !== undefined && typeof ric.cancelIdleCallback === "function") ric.cancelIdleCallback(id);
      else if (id !== undefined) clearTimeout(id);
      cleanup?.();
    };
  }, [strength]);
  return <canvas ref={ref} aria-hidden className={`pointer-events-none h-full w-full ${className}`} />;
}

export function Ulink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a href={href} className={`group relative inline-block ${className}`}>
      {children}
      <svg
        aria-hidden
        viewBox="0 0 100 6"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -bottom-1.5 left-0 h-[5px] w-full overflow-visible"
      >
        <path
          d="M0 3.5 Q 17 0.5 34 3 T 67 3 T 100 3.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          className="ulink-path"
        />
      </svg>
    </a>
  );
}

/* ── useAutoVideo: loop muffled que se reproduce SOLO al entrar en pantalla.
   reduced-motion → nunca arranca (se queda el póster). ─────────────────── */
export function useAutoVideo(
  ref: React.RefObject<HTMLVideoElement | null>,
  poster?: string,
) {
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    /* Robots/medidores (html.no-intro): ni play ni póster. El póster
       declarado en el HTML se descarga al parsear y le robaba el arranque
       al LCP en el laboratorio (v3.12) — ahora solo lo piden las personas
       cuando la sección se acerca. */
    if (document.documentElement.classList.contains("no-intro")) return;
    let ioPoster: IntersectionObserver | null = null;
    if (poster) {
      ioPoster = new IntersectionObserver(
        ([e]) => {
          if (e.isIntersecting) {
            v.poster = poster;
            ioPoster?.disconnect();
          }
        },
        { rootMargin: "500px 0px" },
      );
      ioPoster.observe(v);
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) void v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.25 }
    );
    io.observe(v);
    return () => {
      io.disconnect();
      ioPoster?.disconnect();
    };
  }, [ref, poster]);
}
