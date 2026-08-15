"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useLang } from "@/lib/useLang";
import { tr } from "@/lib/i18n";

/* ── Antes / Después — comparador cinematográfico (v3.25) ──────────────
   El divisor SIGUE AL CURSOR (sin pulsar), con suavizado por lerp en rAF —
   la referencia es el «Interactive Portrait» de Framer que pasó Gerard.
   · Entrada: barrido de revelado al entrar en viewport (una sola vez).
   · Táctil: el dedo arrastra el divisor; al soltar vuelve al reposo.
   · Al salir el cursor, regresa suave al 55 % (posición de reposo).
   · Accesible: role=slider + teclado ←/→ + aria-valuenow.
   · prefers-reduced-motion: sin animación, posición directa.
   El bug v3.24 (fill + style.width → crash de next/image) queda eliminado
   de raíz: la capa «antes» se recorta con clip-path, nunca con width. */

const REPOSO = 55; // % en reposo
const LERp = 0.14; // factor de suavizado

export default function BeforeAfter({
  antes, despues, altAntes, altDespues,
}: {
  antes: string; despues: string; altAntes: string; altDespues: string;
}) {
  const lang = useLang();
  const [ariaPos, setAriaPos] = useState(REPOSO);
  const ref = useRef<HTMLDivElement>(null);
  const capa = useRef<HTMLDivElement>(null);
  const linea = useRef<HTMLDivElement>(null);
  const pos = useRef(100);      // empieza oculto: todo «después» (entrada sweep)
  const target = useRef(REPOSO);
  const raf = useRef(0);
  const reduce = useRef(false);
  const visto = useRef(false);
  const activo = useRef(false); // cursor dentro o dedo tocando

  const pintar = (p: number) => {
    if (capa.current) capa.current.style.clipPath = `inset(0 ${100 - p}% 0 0)`;
    if (linea.current) linea.current.style.left = `${p}%`;
  };

  /* bucle lerp: solo corre mientras quede distancia por recorrer */
  const animar = () => {
    cancelAnimationFrame(raf.current);
    const tick = () => {
      const d = target.current - pos.current;
      if (Math.abs(d) < 0.15) {
        pos.current = target.current;
        pintar(pos.current);
        setAriaPos(Math.round(pos.current));
        return;
      }
      pos.current += d * LERp;
      pintar(pos.current);
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  };

  const fijar = (p: number) => {
    target.current = Math.max(2, Math.min(98, p));
    if (reduce.current) {
      cancelAnimationFrame(raf.current);
      pos.current = target.current;
      pintar(pos.current);
      setAriaPos(Math.round(pos.current));
    } else {
      animar();
    }
  };

  const desdeX = (clientX: number) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r || r.width === 0) return;
    fijar(((clientX - r.left) / r.width) * 100);
  };

  /* entrada: barrido de revelado una sola vez al hacerse visible */
  useEffect(() => {
    reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    pintar(reduce.current ? REPOSO : 100);
    if (reduce.current) { pos.current = REPOSO; return; }
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting) && !visto.current) {
          visto.current = true;
          target.current = REPOSO;
          animar();
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    if (ref.current) io.observe(ref.current);
    return () => { io.disconnect(); cancelAnimationFrame(raf.current); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") { fijar(target.current - 4); e.preventDefault(); }
    if (e.key === "ArrowRight") { fijar(target.current + 4); e.preventDefault(); }
    if (e.key === "Home") { fijar(2); e.preventDefault(); }
    if (e.key === "End") { fijar(98); e.preventDefault(); }
  };

  return (
    <div
      ref={ref}
      role="slider"
      aria-label={tr(lang, "Compara el antes y el después", "Compara l'abans i el després", "Compare before and after", "Confronta prima e dopo", "Vergleiche vorher und nachher", "Compare l'avant et l'après")}
      aria-valuemin={0} aria-valuemax={100} aria-valuenow={ariaPos}
      aria-valuetext={tr(lang, `${ariaPos} % visible del antes`, `${ariaPos} % visible de l'abans`, `${ariaPos}% of the before visible`, `${ariaPos}% del prima visibile`, `${ariaPos} % des Vorher sichtbar`, `${ariaPos} % de l'avant visible`)}
      tabIndex={0}
      onPointerMove={(e) => { if (e.pointerType !== "touch" || activo.current) desdeX(e.clientX); }}
      onPointerDown={(e) => { activo.current = true; desdeX(e.clientX); }}
      onPointerUp={() => { activo.current = false; fijar(REPOSO); }}
      onPointerCancel={() => { activo.current = false; fijar(REPOSO); }}
      onPointerLeave={() => { if (!activo.current) fijar(REPOSO); }}
      onKeyDown={onKey}
      className="relative aspect-[16/10] w-full cursor-ew-resize md:aspect-[21/10] select-none overflow-hidden rounded-xl bg-night focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brassl"
    >
      {/* DESPUÉS (fondo completo) */}
      <Image src={despues} alt={altDespues} fill sizes="(min-width: 768px) 90vw, 100vw" draggable={false} className="object-cover" />

      {/* ANTES (capa completa recortada con clip-path — sin width, sin crash) */}
      <div ref={capa} aria-hidden className="absolute inset-0 will-change-[clip-path]">
        <Image src={antes} alt="" fill sizes="(min-width: 768px) 90vw, 100vw" draggable={false} className="object-cover" />
      </div>

      {/* línea divisoria + marca que persigue al cursor */}
      <div ref={linea} aria-hidden className="absolute inset-y-0 will-change-[left]" style={{ left: "100%" }}>
        <span className="absolute inset-y-0 -left-px w-[2px] bg-paper shadow-[0_0_16px_rgba(12,10,16,0.6)]" />
        <span className="absolute top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-ink/18 bg-paper font-mono text-[13.5px] text-ink shadow-[0_10px_30px_rgba(12,10,16,0.4)]">
          ⇄
        </span>
      </div>

      {/* etiquetas: se atenúan cuando su lado queda tapado */}
      <span
        className="lbl pointer-events-none absolute left-4 top-4 bg-night/70 px-3 py-1.5 text-nink backdrop-blur-[2px] transition-opacity duration-300"
        style={{ opacity: ariaPos < 18 ? 0.35 : 1 }}
      >
        {tr(lang, "antes", "abans", "before", "prima", "vorher", "avant")}
      </span>
      <span
        className="lbl pointer-events-none absolute right-4 top-4 bg-night/70 px-3 py-1.5 text-nink backdrop-blur-[2px] transition-opacity duration-300"
        style={{ opacity: ariaPos > 82 ? 0.35 : 1 }}
      >
        {tr(lang, "después", "després", "after", "dopo", "nachher", "après")}
      </span>
    </div>
  );
}
