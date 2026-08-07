"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useLang } from "@/lib/useLang";
import { tr } from "@/lib/i18n";

/* ── ScrubStory — SCROLL STORYTELLING · v3.18 «pantalla completa» ─────
   v3.17: tiempo real (secuencia de 90 fotogramas en canvas, relación
     1:1 con el dedo; fallback vídeo con seek directo).
   v3.21 (Gerard: «en ratón la experiencia es ruda, para en seco»):
     INERCIA — el progreso dibujado persigue al gesto de scroll con
     factor 0,12/frame; al soltar la rueda la escena planea ~0,5 s y
     se asienta exacta. En táctil sigue sintiéndose directa.
   v3.18 (Gerard: «ponlo en pantalla completa» y «el texto fantasma
   es raro / huele a humo»):
   · El carrete ocupa TODA la pantalla durante la escena (100vw ×
     100svh, encuadre «cover» recalculado por fotograma — sin bordes
     ni marcos). Los rótulos flotan sobre el metraje con veladuras.
   · FANTASMA ELIMINADO: antes los 3 beats estaban apilados fundiéndose
     y al scrollear rápido se veían dos a la vez (ghosting). Ahora hay
     UN solo rótulo vivo que cambia con el tramo — es imposible el
     solape. Los robots/reduced-motion reciben el texto completo en la
     figura estática, como siempre.
   · Copy: hechos cortos, nada de adjetivos de feria (ver CasoEstrella /
     CasoView). Lo que no hay dato, no se afirma.
   Doctrina intacta: 0 KB en el HTML inicial, carga por IO a 900 px,
   aspect reservado (CLS 0), bucle gobernado por visibilidad. */

export type Beat = { r: string; t: string; s: string };

export default function ScrubStory({
  src,
  poster,
  rotulo,
  nota,
  beats,
  variante = "paper",
  trackVh = 280,
  frames,
}: {
  src: string;
  poster: string;
  /** rótulo editorial fijo, p.ej. «fig.03 — la web en movimiento» */
  rotulo: string;
  /** etiqueta de transparencia, siempre visible */
  nota: string;
  beats: readonly Beat[];
  /** skin del rótulo superior y de la versión estática */
  variante?: "paper" | "night";
  trackVh?: number;
  /** secuencia de fotogramas para el modo canvas (tiempo real) */
  frames?: { dir: string; count: number };
}) {
  const lang = useLang();
  const trackRef = useRef<HTMLDivElement>(null);
  const vidRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [prog, setProg] = useState(0);
  const [estatico, setEstatico] = useState(false);
  const [cargados, setCargados] = useState(0);
  const [modo, setModo] = useState<"carga" | "seq" | "video">(frames ? "carga" : "video");

  const N = beats.length;

  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.classList.contains("no-intro")
    ) {
      setEstatico(true);
      return;
    }

    let vivo = true;

    /* ── progreso del scroll → dibujo, en el MISMO frame del gesto ── */
    const imgs: (HTMLImageElement | null)[] = frames ? new Array(frames.count).fill(null) : [];
    let idxUltimo = -1;
    /* v3.21: progreso suavizado (inercia) — arranca sin valor */
    let pSuave = -1;
    let raf = 0, enPantalla = false, enMarcha = false;

    const pinta = () => {
      const el = trackRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
      /* inercia v3.21 (Gerard: «en ratón para en seco, muy ruda»): el
         dibujo PERSIGUE al gesto de scroll con factor 0,12/frame. Al
         soltar la rueda no se clava: planea ~0,5 s y se asienta justo
         en su sitio. La primera pintada aterriza directa (sin viaje). */
      if (pSuave < 0) pSuave = p;
      pSuave += (p - pSuave) * 0.12;
      if (Math.abs(p - pSuave) < 0.0008) pSuave = p;
      setProg(pSuave);
      const q = pSuave;

      if (frames && canvasRef.current) {
        const cv = canvasRef.current;
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        const w = Math.round(cv.clientWidth * dpr);
        const h = Math.round(cv.clientHeight * dpr);
        if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; idxUltimo = -1; }
        const idx = Math.min(frames.count - 1, Math.round(q * (frames.count - 1)));
        cv.dataset.idx = String(idx);
        if (idx !== idxUltimo) {
          const im = imgs[idx];
          if (im && im.complete && im.naturalWidth > 0) {
            const ctx2 = cv.getContext("2d");
            if (ctx2) {
              /* encuadre cover: el fotograma cubre el lienzo sin deformarse */
              const iw = im.naturalWidth, ih = im.naturalHeight;
              const s = Math.max(cv.width / iw, cv.height / ih);
              const dw = iw * s, dh = ih * s;
              ctx2.drawImage(im, (cv.width - dw) / 2, (cv.height - dh) / 2, dw, dh);
            }
            idxUltimo = idx;
            cv.dataset.dibujo = "1";
          }
        }
      } else {
        /* fallback vídeo: seek del progreso SUAVIZADO (misma inercia) */
        const vid = vidRef.current;
        if (vid && vid.duration > 0 && !vid.seeking) {
          const objetivo = q * vid.duration;
          if (Math.abs(vid.currentTime - objetivo) > 1 / 24) vid.currentTime = objetivo;
        }
      }
    };

    const loop = () => {
      enMarcha = false;
      pinta();
      if (vivo && enPantalla) { enMarcha = true; requestAnimationFrame(loop); }
    };
    const bombea = () => { if (!enMarcha) { enMarcha = true; requestAnimationFrame(loop); } };
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => { raf = 0; pinta(); });
    };

    const ioRun = new IntersectionObserver(
      ([e]) => {
        enPantalla = e.isIntersecting;
        if (e.isIntersecting) { pinta(); bombea(); }
      },
      { rootMargin: "240px 0px" },
    );
    if (trackRef.current) ioRun.observe(trackRef.current);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    /* ── carga perezosa ── */
    let ioCarga: IntersectionObserver | null = null;
    const cargarSecuencia = () => {
      if (!frames) return;
      let hechos = 0, fallos = 0, siguiente = 0;
      const total = frames.count;
      const PAR = 5;
      const lanza = () => {
        if (!vivo) return;
        while (siguiente < total && siguiente < hechos + PAR) {
          const i = siguiente++;
          const im = new Image();
          im.decoding = "async";
          im.src = `${frames.dir}/f${String(i + 1).padStart(3, "0")}.jpg`;
          imgs[i] = im;
          const fin = (ok: boolean) => {
            if (!ok) fallos++;
            hechos++;
            if (vivo) setCargados(hechos);
            if (hechos === 1 && ok) pinta(); // primer fotograma cuanto antes
            if (hechos >= total) {
              if (vivo) setModo(fallos / total > 0.15 ? "video" : "seq");
              if (fallos / total <= 0.15 && vivo) pinta();
              /* v3.42: el mp4 de repuesto solo se descarga si DE VERDAD
                 hace falta (antes se cargaba siempre «por si acaso»). */
              if (fallos / total > 0.15) {
                const vid = vidRef.current;
                if (vid) { vid.preload = "auto"; vid.load(); }
              }
            }
            lanza();
          };
          im.decode().then(() => fin(true)).catch(() => fin(false));
        }
      };
      lanza();
    };

    if (frames) {
      ioCarga = new IntersectionObserver(
        ([e]) => {
          if (e.isIntersecting) {
            cargarSecuencia();
            ioCarga?.disconnect();
          }
        },
        { rootMargin: "900px 0px" },
      );
      if (trackRef.current) ioCarga.observe(trackRef.current);
    } else {
      const vid = vidRef.current;
      if (vid) {
        ioCarga = new IntersectionObserver(
          ([e]) => {
            if (e.isIntersecting) {
              vid.poster = poster;
              vid.preload = "auto";
              vid.load();
              ioCarga?.disconnect();
            }
          },
          { rootMargin: "900px 0px" },
        );
        ioCarga.observe(vid);
      }
    }

    pinta();
    return () => {
      vivo = false;
      ioCarga?.disconnect();
      ioRun.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [poster, frames]);

  const activo = Math.min(N - 1, Math.floor(prog * N));
  const beat = beats[activo];
  const noche = variante === "night";
  const SUF = ["A", "B", "C", "D", "E", "F"];

  /* versión editorial estática (robots / reduced-motion): mismo
     contenido, sin coreografía — así el relato llega a todo el mundo */
  if (estatico) {
    return (
      <figure className="px-6 pb-24 md:px-12" aria-label={rotulo}>
        <div className="relative aspect-video overflow-clip">
          <img src={poster} alt={`${tr(lang, "Fotograma", "Fotograma", "Frame", "Fotogramma", "Einzelbild", "Image")}: ${rotulo}`} loading="lazy" className="h-full w-full object-cover" />
        </div>
        <figcaption className={`lbl mt-3 ${noche ? "text-ash" : "text-mute"}`}>{rotulo} · {nota}</figcaption>
        <ul className="mt-4 grid gap-3 sm:grid-cols-3">
          {beats.map((b) => (
            <li key={b.r}>
              <p className={`lbl ${noche ? "text-brassl" : "text-ochre"}`}>{rotulo.split(" — ")[0]} — {b.r}</p>
              <p className={`mt-1 font-sans text-sm font-medium ${noche ? "text-nink" : ""}`}>{b.t}</p>
              <p className={`mt-1 font-mono text-[12.5px] leading-relaxed ${noche ? "text-ash" : "text-mute"}`}>{b.s}</p>
            </li>
          ))}
        </ul>
      </figure>
    );
  }

  const enSeq = frames && modo !== "video";

  return (
    <div ref={trackRef} aria-label={`${rotulo}${tr(lang, ", manejado con el scroll", ", manejat amb el scroll", ", driven by the scroll", ", guidato dallo scroll", ", per Scrollen gesteuert", ", piloté par le scroll")}`} className="relative" style={{ height: `${trackVh}svh` }}>
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* el carrete — PANTALLA COMPLETA */}
        {enSeq ? (
          <>
            <canvas ref={canvasRef} data-modo="seq" className="absolute inset-0 h-full w-full" aria-label={rotulo} role="img" />
            {/* red de seguridad: el mp4 sigue ahí si la secuencia falla */}
            <video ref={vidRef} src={src} muted playsInline disableRemotePlayback preload="none" className="hidden" aria-hidden />
          </>
        ) : (
          <video
            ref={vidRef}
            src={src}
            poster={poster}
            muted
            playsInline
            disableRemotePlayback
            preload="none"
            className="absolute inset-0 h-full w-full object-cover"
            aria-label={rotulo}
          >
            <track kind="captions" src={src.replace("/video/", "/video/captions/").replace(".mp4", ".vtt")} srcLang="es" label="Descripción (es)" />
          </video>
        )}

        {/* veladura superior para el rótulo fijo */}
        <div aria-hidden className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#16120E]/55 to-transparent" />
        {/* rótulo superior + progreso del carrete */}
        <div className="absolute left-6 right-6 top-6 flex items-center gap-5 md:left-12 md:right-12 md:top-8">
          <p className="lbl text-[#F4EFE6]/85">{rotulo}</p>
          <div aria-hidden className="relative h-px flex-1 bg-[#F4EFE6]/20">
            <span className="absolute inset-y-0 left-0 bg-[#E8B34B] transition-[width] duration-150 ease-linear" style={{ width: `${prog * 100}%` }} />
          </div>
          <p className="lbl tabular-nums text-[#F4EFE6]/85">{String(activo + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}</p>
        </div>

        {/* veladura inferior para el beat */}
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-[42%] bg-gradient-to-t from-[#16120E]/85 via-[#16120E]/35 to-transparent" />

        {/* EL beat — uno solo, vivo: jamás dos apilados (adiós fantasma) */}
        <div className="absolute inset-x-0 bottom-0 p-6 pb-16 md:p-12 md:pb-20" aria-live="polite">
          <AnimatePresence initial={false} mode="wait">
            <motion.div
              key={`${rotulo}-${activo}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
            >
              <p className="lbl text-[#E8B34B]">{rotulo.split(" — ")[0]}{SUF[activo] ?? ""} — {beat.r}</p>
              <p className="mt-2 max-w-3xl font-sans text-xl font-medium leading-tight text-[#F4EFE6] md:text-3xl">{beat.t}</p>
              <p className="mt-2 hidden max-w-xl font-mono text-[12.5px] leading-relaxed text-[#F4EFE6]/75 md:block">{beat.s}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* etiqueta de transparencia + estado de carga — esquina, siempre discreta */}
        <p className="lbl absolute bottom-4 right-6 text-[#F4EFE6]/55 md:right-12">
          {modo === "carga" && enSeq ? (
            cargados === 0
              ? tr(lang, "preparando carrete…", "preparant carret…")
              : `${tr(lang, "carrete", "carret")} · ${Math.round((cargados / frames.count) * 100)}%`
          ) : (
            <>
              <span className="hidden md:inline">{nota}{tr(lang, " · tú manejas el carrete con el scroll", " · tu mous el carret amb el scroll", " · you drive the reel with the scroll", " · sei tu a guidare il rullino con lo scroll", " · du steuerst die Rolle per Scrollen", " · c'est toi qui guides la bobine avec le scroll")}</span>
              <span className="md:hidden">{tr(lang, "ilustrado con IA", "il·lustrat amb IA", "illustrated with AI", "illustrato con IA", "mit KI illustriert", "illustré par IA")}</span>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
