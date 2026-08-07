"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { WordReveal, Reveal } from "./fx";
import { useLang, useLocalized } from "@/lib/useLang";
import { tr, type Lang } from "@/lib/i18n";

/* ── El cliente más reciente, EN LA HOME ───────────────────────────
   v3.27 (pedido de Gerard): nada de «caso estrella» — no se le pone una
   corona a un cliente delante de los demás. Es «el cliente más reciente»,
   con un resumen muy resumido y los dos vídeos EN PARALELO, sin scroll
   storytelling: el relato completo, los capítulos y el proyector siguen
   intactos en la página del expediente (/casos/optica-cardedeu), que aquí no se
   toca.
   v3.35 (pedido de Gerard): fuera el nombre comercial — los vídeos NO eran del
   cliente, así que la sección se cuenta como «una óptica de barrio» y los dos
   carretes quedan etiquetados como PIEZAS DE MUESTRA ilustradas con IA. La web
   del proyecto es real y sigue medida y enlazada en el expediente.
   v3.30 (pedido de Gerard): los vídeos SE REPRODUCEN SOLOS cuando están
   en pantalla (IntersectionObserver), en bucle y MUTEADOS; el ratón ya no
   manda en ellos. Para oírlos hay un botón muy sutil 🔊 que desmutea y
   vuelve a mutear. Robots/reduced-motion: pósters + texto. */

const ARIA_SONIDO_ON: Record<Lang, string> = {
  es: "Activar el sonido del vídeo",
  ca: "Activar el so del vídeo",
  en: "Unmute the video",
  it: "Attiva l'audio del video",
  de: "Ton des Videos einschalten",
  fr: "Activer le son de la vidéo",
};
const ARIA_SONIDO_OFF: Record<Lang, string> = {
  es: "Silenciar el vídeo",
  ca: "Silenciar el vídeo",
  en: "Mute the video",
  it: "Silenzia il video",
  de: "Video stummschalten",
  fr: "Couper le son de la vidéo",
};

function Carrete({ src, poster, rotulo, nota }: { src: string; poster: string; rotulo: string; nota: string }) {
  const lang = useLang();
  const vref = useRef<HTMLVideoElement>(null);
  const [suena, setSuena] = useState(false);

  // se reproduce SOLO cuando está en el visor; fuera, pausa (y muted siempre,
  // salvo que el visitante pulse el botoncito)
  useEffect(() => {
    const v = vref.current;
    if (!v) return;
    /* v3.42: robots/medidores (no-intro) no descargan ni el póster — el
       PageSpeed marcaba 3 MB de mp4 por los preload="metadata". */
    if (document.documentElement.classList.contains("no-intro")) return;
    let ioPoster: IntersectionObserver | null = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { v.poster = poster; ioPoster?.disconnect(); } },
      { rootMargin: "500px 0px" },
    );
    ioPoster.observe(v);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(v);
    return () => { io.disconnect(); ioPoster?.disconnect(); };
  }, [poster]);

  return (
    <figure className="group relative overflow-hidden rounded-xl border border-nink/18 bg-white/5">
      <div className="aspect-video">
        <video ref={vref} muted={!suena} loop playsInline preload="none"
          src={src}
          className="h-full w-full object-cover"
        >
          <track kind="captions" src={src.replace("/video/", "/video/captions/").replace(".mp4", ".vtt")} srcLang="es" label="Descripción (es)" />
        </video>
      </div>
      {/* el botoncito del sonido: sutil, siempre al alcance */}
      <button type="button"
        onClick={() => setSuena((s) => !s)}
        aria-pressed={suena}
        aria-label={suena ? ARIA_SONIDO_OFF[lang] : ARIA_SONIDO_ON[lang]}
        className="absolute right-2 top-2 flex items-center gap-1 rounded-full bg-black/50 px-2.5 py-1.5 font-mono text-[9px] text-white/75 opacity-60 backdrop-blur transition-opacity duration-300 hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-white"
      >
        <span aria-hidden>{suena ? "🔊" : "🔇"}</span>
        {suena
          ? tr(lang, "sonando", "sonant", "sound on", "audio attivo", "Ton an", "son activé")
          : tr(lang, "sonido", "so", "sound", "audio", "Ton", "son")}
      </button>
      <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-4 pt-12">
        <span className="lbl block text-white/95">{rotulo}</span>
        <span className="mt-1 block font-mono text-[12.5px] leading-snug text-white/70">{nota}</span>
      </figcaption>
    </figure>
  );
}

export default function CasoEstrella() {
  const lang = useLang();
  const L = useLocalized();
  return (
    <section id="ultimo-caso" className="night-fallback relative overflow-clip bg-night text-nink" aria-label={tr(lang, "El cliente más reciente", "El client més recent", "The most recent client", "Il cliente più recente", "Der jüngste Kunde", "Le client le plus récent")}>
      <div className="px-6 py-20 md:px-12 md:py-28">
        <div className="flex items-baseline justify-between gap-6 border-b border-nink/18 pb-6">
          <span className="lbl text-brassl">{tr(lang, "acto — el cliente más reciente", "acte — el client més recent", "act — the most recent client", "atto — il cliente più recente", "Akt — der jüngste Kunde", "acte — le client le plus récent")}</span>
          <Link href={L("/casos/optica-cardedeu")} className="group lbl hidden text-ash transition-colors hover:text-nink md:block">
            {tr(lang, "expediente completo", "expedient complet", "full case file", "fascicolo completo", "vollständiger Fall", "dossier complet")} <span className="inline-block transition-transform duration-500 group-hover:translate-x-1">→</span>
          </Link>
        </div>

        <h2 className="mt-12 font-sans font-medium text-h2 md:mt-16">
          <WordReveal as="span" text={tr(lang, "Una óptica de barrio,", "Una òptica de barri,", "A neighbourhood optician's,", "Un'ottica di quartiere,", "Ein Optiker um die Ecke,", "Un opticien de quartier,")} className="block" />
          <em className="font-serif italic">
            <WordReveal as="span" text={tr(lang, "en movimiento.", "en moviment.", "in motion.", "in movimento.", "in Bewegung.", "en mouvement.")} delay={0.18} />
          </em>
        </h2>

        <Reveal className="mt-8">
          <p className="max-w-2xl font-mono text-[13.5px] leading-relaxed text-ash md:text-[14px]">
            {tr(lang,
              "La última web que salió del taller: una óptica de Cardedeu que trabajaba muy bien pero era invisible en internet. Su web es real y está medida delante de cualquiera; los dos vídeos que la acompañan son piezas de muestra del taller, ilustradas con IA. El relato completo, capítulo a capítulo, vive en el expediente.",
              "La darrera web que va sortir del taller: una òptica de Cardedeu que treballava molt bé però era invisible a internet. La seva web és real i està mesurada davant de qualsevol; els dos vídeos que l'acompanyen són peces de mostra del taller, il·lustrades amb IA. El relat complet, capítol a capítol, viu a l'expedient.",
              "The latest website to leave the studio: an optician's in Cardedeu doing great work but invisible online. Their website is real and measured in front of anyone; the two videos alongside it are workshop sample pieces, illustrated with AI. The full story, chapter by chapter, lives in the case file.",
              "L'ultimo sito uscito dallo studio: un'ottica di Cardedeu che lavorava benissimo ma era invisibile online. Il suo sito è reale ed è misurato davanti a chiunque; i due video che lo accompagnano sono pezzi dimostrativi del laboratorio, illustrati con IA. Il racconto completo, capitolo per capitolo, vive nel fascicolo.",
              "Die neueste Website aus dem Studio: ein Optiker in Cardedeu, der sehr gute Arbeit machte, aber online unsichtbar war. Seine Website ist echt und vor aller Augen gemessen; die beiden Videos daneben sind Musterstücke der Werkstatt, mit KI illustriert. Die ganze Geschichte, Kapitel für Kapitel, lebt im Fall-Dossier.",
              "Le dernier site sorti de l'atelier : un opticien de Cardedeu qui faisait du très bon travail mais était invisible en ligne. Son site est réel et mesuré devant tout le monde ; les deux vidéos qui l'accompagnent sont des pièces de démonstration de l'atelier, illustrées par IA. Le récit complet, chapitre par chapitre, vit dans le dossier.")}
          </p>
        </Reveal>

        {/* los dos vídeos, en paralelo — solos, en bucle y muteados */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:mt-16 md:grid-cols-2 md:gap-8">
          <Carrete
            src="/video/caso-trailer.mp4"
            poster="/img/caso-trailer-poster.jpg"
            rotulo={tr(lang, "carrete 01 — el tráiler de marca", "carret 01 — el tràiler de marca", "reel 01 — the brand trailer", "rullino 01 — il trailer di marca", "Rolle 01 — der Marken-Trailer", "bobine 01 — la bande-annonce de marque")}
            nota={tr(lang, "pieza de muestra: campaña para una óptica, ilustrada con IA y montada a mano aquí", "peça de mostra: campanya per a una òptica, il·lustrada amb IA i muntada a mà aquí", "sample piece: a campaign for an optician's, illustrated with AI and edited by hand here", "pezzo dimostrativo: campagna per un'ottica, illustrata con IA e montata a mano qui", "Musterstück: Kampagne für einen Optiker, mit KI illustriert und hier von Hand geschnitten", "pièce de démonstration : campagne pour un opticien, illustrée par IA et montée à la main ici")}
          />
          <Carrete
            src="/video/caso-optica-cardedeu.mp4"
            poster="/img/caso-optica-cardedeu-poster.jpg"
            rotulo={tr(lang, "carrete 02 — la web en movimiento", "carret 02 — la web en moviment", "reel 02 — the website in motion", "rullino 02 — il sito in movimento", "Rolle 02 — die Website in Bewegung", "bobine 02 — le site en mouvement")}
            nota={tr(lang, "pieza de muestra: una web de óptica en movimiento, ilustrada con IA", "peça de mostra: una web d'òptica en moviment, il·lustrada amb IA", "sample piece: an optician's website in motion, illustrated with AI", "pezzo dimostrativo: il sito di un'ottica in movimento, illustrato con IA", "Musterstück: die Website eines Optikers in Bewegung, mit KI illustriert", "pièce de démonstration : le site d'un opticien en mouvement, illustré par IA")}
          />
        </div>

        {/* cierre: la prueba, en lenguaje de negocio, y el expediente */}
        <Link
          href={L("/casos/optica-cardedeu")}
          className="group mt-14 flex flex-wrap items-end justify-between gap-6 border-t border-nink/18 pt-10 outline-none md:mt-20"
        >
          <div>
            <span className="lbl text-ash">{tr(lang, "la prueba detrás del vídeo", "la prova darrere del vídeo", "the proof behind the video", "la prova dietro il video", "der Beweis hinter dem Video", "la preuve derrière la vidéo")}</span>
            <span className="mt-3 block font-sans text-2xl font-medium tracking-tight transition-transform duration-500 ease-firma group-hover:translate-x-2 md:text-4xl">
              {tr(lang, "Rápida, clara y fácil de encontrar en Google — medido, no prometido", "Ràpida, clara i fàcil de trobar a Google — mesurat, no promès", "Fast, clear and easy to find on Google — measured, not promised", "Veloce, chiara e facile da trovare su Google — misurato, non promesso", "Schnell, klar und bei Google leicht zu finden — gemessen, nicht versprochen", "Rapide, claire et facile à trouver sur Google — mesuré, pas promis")}
            </span>
          </div>
          <span className="font-serif text-2xl italic text-brassl transition-transform duration-500 ease-firma group-hover:translate-x-3 md:text-3xl">
            {tr(lang, "ver cómo se hizo →", "veure com es va fer →", "see how it was made →", "guarda come è stato fatto →", "ansehen, wie es gemacht wurde →", "voir comment ça a été fait →")}
          </span>
        </Link>
      </div>
    </section>
  );
}
