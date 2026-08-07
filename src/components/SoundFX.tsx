"use client";

/* SoundFX v3.33 — música del taller, ALEATORIA EN CADENA (pedido de Gerard):
   «la primera siempre aleatoria, y cuando acaba una canción pasa a otra
   aleatoria; no la siguiente de una lista: otra aleatoria».
   · 5 canciones ELEGIDAS POR GERARD (biblioteca tipo Pixabay; la licencia
     permite uso sin atribución — nota interna, no hace falta en la web):
     fireplace/2:05, piano/2:08, chimenea/3:12, cozy/1:16, lofi/2:11.
     En el taller solo las hemos dejado al mismo volumen (−24 dB RMS ±0,1,
     112 kbps) para que el salto de pista no pegue subidas ni bajadas.
     (Las 5 piezas de autor del taller quedan de recambio en
     .pw/recambio-musica-taller/ por si Gerard quiere mezclarlas un día.)
   · La primera es aleatoria y CADA SALTO también: al terminar una pista se
     elige otra al azar (nunca la misma dos veces seguidas).
   · Todas maquetadas a RMS −24 dBFS (±0,1) y 112 kbps (1,7 MB por pista):
     fondo, no protagonista; ningún salto de canción sube ni baja el volumen.
   · NO SE CORTA al cambiar de página: el reproductor vive en un módulo que
     sobrevive mientras la visita camine por enlaces internos de la app
     (last hit v3.33: los enlaces de ruta van con next/link). Solo se
     reinicia si el navegador recarga de verdad (F5, cerrar, entrar desde
     fuera); si la visita la dejó encendida, se reanuda con el primer gesto.
   · 0 bytes de red hasta que el visitante la activa (preload="none"): la
     etiqueta la pone la web, la factura de datos la decide quien la escucha.
   · APAGADA por defecto (los navegadores bloquean el autoplay, y un
     altavoz que habla solo es de mala educación); fundido de entrada y de
     salida; recuerda la preferencia y la reanuda con el primer gesto.
   · Las dos instancias del botón (clúster desktop + drawer móvil) se
     mantienen al tanto por el evento «wpd:sound», y al montar se mira si
     el reproductor ya está sonando (navegación interna) para pintarse bien.
   · Robots (html.no-intro): ni se pinta el botón (regla global). */

import { useCallback, useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/useLang";
import { tr } from "@/lib/i18n";

const PISTAS = [
  "/audio/cozy-1.mp3",
  "/audio/cozy-2.mp3",
  "/audio/cozy-3.mp3",
  "/audio/cozy-4.mp3",
  "/audio/cozy-5.mp3",
];
const VOL = 0.6;       // techo de volumen: acompaña, no manda
const T_IN = 2000;     // ms de fundido al encender
const T_OUT = 900;     // ms de fundido al apagar
const STORE = "wpd_sound";
const SYNC = "wpd:sound";

/** Primera pista de la visita: cualquiera al azar. */
function primeraPista(): number {
  return Math.floor(Math.random() * PISTAS.length);
}

/** Salto en cadena: otra ALEATORIA, nunca la que acaba de sonar. */
function otraAleatoria(actual: number): number {
  if (PISTAS.length < 2) return actual;
  let n = actual;
  while (n === actual) n = Math.floor(Math.random() * PISTAS.length);
  return n;
}

type Rig = {
  el: HTMLAudioElement;
  raf: number;
  roto: boolean;
  idx: number; // índice dentro de PISTAS de la canción que está sonando
};

type Gancho = Window & {
  __wpdSound?: {
    sonando: () => boolean;
    volumen: () => number;
    tiempo: () => number;
    pista: () => string;
    nPistas: () => number;
    el: () => HTMLAudioElement; // para las pruebas E2E del taller
  };
};

let rigGlobal: Rig | null = null; // un solo reproductor para toda la visita

function creaRig(): Rig | null {
  if (rigGlobal) return rigGlobal;
  try {
    const idx = primeraPista();
    const el = new Audio(PISTAS[idx]);
    el.loop = false;           // nada de bucle de pista: el salto lo da «ended»
    el.preload = "none";
    el.volume = 0;
    const rig: Rig = { el, raf: 0, roto: false, idx };
    el.addEventListener("error", () => { rig.roto = true; });
    // cuando se acaba una, salta a OTRA ALEATORIA (Gerard: aleatorio en cadena)
    el.addEventListener("ended", () => {
      rig.idx = otraAleatoria(rig.idx);
      el.src = PISTAS[rig.idx];
      el.play().catch(() => { rig.roto = true; });
    });
    // gancho diminuto de verificación (Playwright): estado real del reproductor
    (window as unknown as Gancho).__wpdSound = {
      sonando: () => !el.paused && !el.ended,
      volumen: () => el.volume,
      tiempo: () => el.currentTime,
      pista: () => el.src.split("/").pop() ?? "",
      nPistas: () => PISTAS.length,
      el: () => el,
    };
    rigGlobal = rig;
    return rig;
  } catch {
    return null;
  }
}

function fundido(rig: Rig, hasta: number, ms: number, despues?: () => void) {
  cancelAnimationFrame(rig.raf);
  const desde = rig.el.volume;
  const t0 = performance.now();
  const paso = (t: number) => {
    // v3.28: clamp — el primer rAF puede llegar con timestamp ANTERIOR a t0
    // (performance.now() no es la misma base que el reloj del frame), y un
    // p negativo ponía el volumen por debajo de 0 y escupía error a consola.
    const p = Math.min(1, Math.max(0, (t - t0) / ms));
    const e = 1 - (1 - p) * (1 - p); // ease-out cuadrático
    rig.el.volume = Math.min(1, Math.max(0, desde + (hasta - desde) * e));
    if (p < 1) rig.raf = requestAnimationFrame(paso);
    else if (despues) despues();
  };
  rig.raf = requestAnimationFrame(paso);
}

export default function SoundToggle({ className = "" }: { className?: string }) {
  const lang = useLang();
  const [on, setOn] = useState(false);
  const [listo, setListo] = useState(false); // solo en cliente y si no es bot
  const onRef = useRef(false);
  onRef.current = on;

  const arranca = useCallback(() => {
    const rig = creaRig();
    if (!rig || rig.roto) return false;
    try {
      const prom = rig.el.play();
      if (prom) prom.catch(() => { rig.roto = true; if (onRef.current) setOn(false); });
    } catch {
      rig.roto = true;
      return false;
    }
    fundido(rig, VOL, T_IN);
    return true;
  }, []);

  const para = useCallback(() => {
    const rig = rigGlobal;
    if (!rig) return;
    fundido(rig, 0, T_OUT, () => rig.el.pause());
  }, []);

  const anuncia = useCallback((v: boolean) => {
    window.dispatchEvent(new CustomEvent<boolean>(SYNC, { detail: v }));
  }, []);

  const toggle = useCallback(() => {
    const next = !onRef.current;
    try {
      localStorage.setItem(STORE, next ? "1" : "0");
    } catch { /* incógnito */ }
    if (next) {
      if (!arranca()) return;
    } else {
      para();
    }
    setOn(next);
    anuncia(next);
  }, [arranca, para, anuncia]);

  // Las dos instancias del botón (clúster desktop y drawer móvil) se mantienen
  // al tanto la una de la otra.
  useEffect(() => {
    const sync = (e: Event) => setOn((e as CustomEvent<boolean>).detail);
    window.addEventListener(SYNC, sync);
    return () => window.removeEventListener(SYNC, sync);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (root.classList.contains("no-intro")) return; // robots: ni botón
    setListo(true);
    creaRig(); // el rig (y su gancho de pruebas) nace con el botón; preload="none": no gasta ni un byte

    // v3.33: si la visita llega de otra página de la web con la música
    // puesta, el reproductor SIGUE SONANDO (navegación interna, sin
    // recarga): el botón nace ya encendido y no hace falta reanudar nada.
    if (rigGlobal && !rigGlobal.roto && !rigGlobal.el.paused && !rigGlobal.el.ended) {
      setOn(true);
      return;
    }

    // ¿Lo dejó activado la última vez? Se reanuda con su primer gesto.
    let quiere = false;
    try {
      quiere = localStorage.getItem(STORE) === "1";
    } catch { /* noop */ }
    if (!quiere) return;
    const despierta = () => {
      window.removeEventListener("pointerdown", despierta);
      window.removeEventListener("keydown", despierta);
      if (arranca()) {
        setOn(true);
        anuncia(true);
      }
    };
    window.addEventListener("pointerdown", despierta);
    window.addEventListener("keydown", despierta);
    return () => {
      window.removeEventListener("pointerdown", despierta);
      window.removeEventListener("keydown", despierta);
    };
  }, [arranca, anuncia]);

  if (!listo) return null;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={on}
      aria-label={on
        ? tr(lang, "Apagar la música ambiente", "Apagar la música ambient", "Turn off the ambient music", "Spegni la musica di sottofondo", "Hintergrundmusik ausschalten", "Couper la musique d'ambiance")
        : tr(lang, "Encender la música ambiente", "Encendre la música ambient", "Turn on the ambient music", "Accendi la musica di sottofondo", "Hintergrundmusik einschalten", "Allumer la musique d'ambiance")}
      title={on
        ? tr(lang, "música del taller: encendida · 5 canciones elegidas por Gerard, una tras otra al azar", "música del taller: encesa · 5 cançons triades per Gerard, una rere l'altra a l'atzar", "workshop music: on · 5 tracks picked by Gerard, shuffled one after another", "musica del laboratorio: accesa · 5 brani scelti da Gerard, uno dopo l'altro a caso", "Werkstattmusik: an · 5 von Gerard gewählte Songs, zufällig nacheinander", "musique de l'atelier : allumée · 5 morceaux choisis par Gerard, au hasard l'un après l'autre")
        : tr(lang, "música del taller: apagada · 5 canciones elegidas por Gerard", "música del taller: apagada · 5 cançons triades per Gerard", "workshop music: off · 5 tracks picked by Gerard", "musica del laboratorio: spenta · 5 brani scelti da Gerard", "Werkstattmusik: aus · 5 von Gerard gewählte Songs", "musique de l'atelier : éteinte · 5 morceaux choisis par Gerard")}
      className={`sound-toggle group flex items-center gap-2 rounded-full border border-current/25 px-3 py-2 opacity-90 transition-all duration-300 hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current ${on ? "is-on" : ""} ${className}`}
    >
      {/* mini ecualizador: 4 barras que bailan solo cuando suena */}
      <span className="eq flex h-3 items-end gap-[2.5px]" aria-hidden="true">
        {[0.9, 1.6, 0.7, 1.2].map((d, i) => (
          <span
            key={i}
            className="eq-bar block w-[2.5px] rounded-full bg-current"
            style={{ animationDuration: `${d}s`, animationDelay: `${-i * 0.27}s` }}
          />
        ))}
      </span>
      <span className="lbl leading-none">{on ? "música on" : "música"}</span>
    </button>
  );
}
