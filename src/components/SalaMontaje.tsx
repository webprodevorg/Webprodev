"use client";
import { useRef } from "react";
import { useAutoVideo } from "./fx";
import UnmuteButton from "./UnmuteButton";
import { useLang } from "@/lib/useLang";
import { tr, pick6, type Lang } from "@/lib/i18n";

/* ── SalaMontaje — últimas piezas salidas del taller (v3.16) ─────────
   Lote de metraje del 31 jul que pasó Gerard: piezas de ESTUDIO
   (no son encargos de clientes) que enseñan formatos del servicio de
   contenido. Misma doctrina: 0 KB en el HTML (póster y vídeo llegan por
   IO a 500 px), loop mudo solo en pantalla, aspect-ratio reservado, y
   etiqueta IA visible — la confianza no se pide, se demuestra. */

import type { Tup6 } from "@/lib/i18n";
type Pieza = {
  conAudio?: boolean;
  src: string;
  poster: string;
  formato: Tup6;
  titulo: Tup6;
  desc: Tup6;
  fig: Tup6;
};

const PIEZAS: readonly Pieza[] = [
  {
    src: "/video/pieza-anuncio.mp4",
    conAudio: true,
    poster: "/img/pieza-anuncio-poster.jpg",
    formato: ["demo · anuncio", "demo · anunci", "demo · ad", "demo · annuncio", "demo · Anzeige", "demo · pub"],
    titulo: ["El dueño en la playa; la tienda, abierta.", "El propietari a la platja; la botiga, oberta.", "The owner at the beach; the shop, open.", "Il titolare in spiaggia; il negozio, aperto.", "Der Inhaber am Strand; das Geschäft, geöffnet.", "Le patron à la plage ; la boutique, ouverte."],
    desc: ["Muestra para una óptica, para sus redes: guion, generación y montaje en el taller. Así se ve un anuncio sin rodaje.", "Mostra per a una òptica, per a les seves xarxes: guió, generació i muntatge al taller. Així es veu un anunci sense rodatge.", "A sample for an optician\'s, for their social media: script, generation and editing done in the studio. This is what an ad without a shoot looks like.", "Dimostrazione per un\'ottica, per i suoi social: sceneggiatura, generazione e montaggio nello studio. Così si presenta un annuncio senza riprese.", "Muster für einen Optiker, für seine sozialen Kanäle: Skript, Generierung und Schnitt im Studio. So sieht eine Anzeige ohne Dreh aus.", "Échantillon pour un opticien, pour ses réseaux : script, génération et montage à l\'atelier. Voilà à quoi ressemble une pub sans tournage."],
    fig: ["fig.03 — demo del taller, ilustrada con IA", "fig.03 — demo del taller, il·lustrada amb IA", "fig.03 — studio demo, illustrated with AI", "fig.03 — demo dello studio, illustrata con IA", "fig.03 — Studio-Demo, mit KI illustriert", "fig.03 — démo de l'atelier, illustrée par IA"],
  },
  /* v3.93.7 (Gerard): la sala de montaje también enseña las piezas de la
     óptica — el tráiler de marca y la web en movimiento. */
  {
    src: "/video/caso-trailer.mp4",
    conAudio: true,
    poster: "/img/caso-trailer-poster.jpg",
    formato: ["muestra · óptica", "mostra · òptica", "sample · optician's", "campione · ottica", "Muster · Optiker", "échantillon · opticien"],
    titulo: ["El tráiler de marca", "El tràiler de marca", "The brand trailer", "Il trailer di marca", "Der Marken-Trailer", "La bande-annonce de marque"],
    desc: ["Muestra para una óptica, para sus redes: campaña ilustrada con IA y montada a mano en el taller.", "Mostra per a una òptica, per a les seves xarxes: campanya il·lustrada amb IA i muntada a mà al taller.", "A sample for an optician's, for their social media: an AI-illustrated campaign hand-edited in the workshop.", "Dimostrazione per un'ottica, per i suoi social: campagna illustrata con IA e montata a mano nel laboratorio.", "Muster für einen Optiker, für seine sozialen Kanäle: KI-illustrierte Kampagne, in der Werkstatt von Hand geschnitten.", "Échantillon pour un opticien, pour ses réseaux : campagne illustrée par IA et montée à la main à l'atelier."],
    fig: ["fig.04 — muestra del taller para una óptica, con IA", "fig.04 — mostra del taller per a una òptica, amb IA", "fig.04 — workshop sample for an optician's, with AI", "fig.04 — dimostrazione del laboratorio per un'ottica, con IA", "fig.04 — Werkstatt-Muster für einen Optiker, mit KI", "fig.04 — échantillon de l'atelier pour un opticien, avec IA"],
  },
  {
    src: "/video/caso-optica-cardedeu.mp4",
    conAudio: true,
    poster: "/img/caso-optica-cardedeu-poster.jpg",
    formato: ["muestra · óptica", "mostra · òptica", "sample · optician's", "campione · ottica", "Muster · Optiker", "échantillon · opticien"],
    titulo: ["Una web de óptica, en movimiento", "Una web d'òptica, en moviment", "An optician's website, in motion", "Il sito di un'ottica, in movimento", "Die Website eines Optikers, in Bewegung", "Le site d'un opticien, en mouvement"],
    desc: ["Muestra para una óptica: su web en movimiento, ilustrada con IA y montada a mano.", "Mostra per a una òptica: la seva web en moviment, il·lustrada amb IA i muntada a mà.", "A sample for an optician's: their website in motion, AI-illustrated and hand-edited.", "Dimostrazione per un'ottica: il suo sito in movimento, illustrato con IA e montato a mano.", "Muster für einen Optiker: seine Website in Bewegung, mit KI illustriert und von Hand geschnitten.", "Échantillon pour un opticien : son site en mouvement, illustré par IA et monté à la main."],
    fig: ["fig.05 — muestra del taller para una óptica, con IA", "fig.05 — mostra del taller per a una òptica, amb IA", "fig.05 — workshop sample for an optician's, with AI", "fig.05 — dimostrazione del laboratorio per un'ottica, con IA", "fig.05 — Werkstatt-Muster für einen Optiker, mit KI", "fig.05 — échantillon de l'atelier pour un opticien, avec IA"],
  },
];

function PiezaCard({ p, lang }: { p: Pieza; lang: Lang }) {
  const ca = lang === "ca";
  const ref = useRef<HTMLVideoElement>(null);
  useAutoVideo(ref, p.poster);
  return (
    <figure>
      <div className="relative aspect-video overflow-clip border border-nink/24 bg-night">
        <video
          ref={ref}
          className="absolute inset-0 h-full w-full object-cover"
          src={p.src}
          poster={p.poster}
          muted
          loop
          disableRemotePlayback
          playsInline
          preload="none"
          aria-label={`${pick6(lang, p.titulo)} ${tr(lang, "(pieza ilustrada con IA)", "(peça il·lustrada amb IA)", "(piece illustrated with AI)", "(pezzo illustrato con IA)", "(mit KI illustriertes Stück)", "(pièce illustrée par IA)")}`}
        >
          <track kind="captions" src={p.src.replace("/video/", "/video/captions/").replace(".mp4", ".vtt")} srcLang="es" label="Descripción (es)" />
        </video>
        <span className="absolute left-3 top-3 rounded-full bg-black/55 px-2.5 py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm">
          {pick6(lang, p.formato)}
        </span>
        <span className="absolute right-3 top-3 rounded-full bg-black/55 px-2.5 py-1 font-sans text-[11px] font-semibold tracking-wide text-white backdrop-blur-sm">
          ✦ IA
        </span>
        {p.conAudio ? <UnmuteButton video={ref} /> : null}
      </div>
      <figcaption className="mt-4">
        <p className="font-sans text-lg font-medium leading-snug text-nink md:text-xl">{pick6(lang, p.titulo)}</p>
        <p className="mt-2 max-w-md font-mono text-[13px] leading-relaxed text-ash">{pick6(lang, p.desc)}</p>
        <p className="lbl mt-3 text-ash">{pick6(lang, p.fig)}</p>
      </figcaption>
    </figure>
  );
}

export default function SalaMontaje() {
  const lang = useLang();
  return (
    <div className="mt-24 md:mt-32" aria-label={tr(lang, "La sala de montaje — últimas piezas del taller", "La sala de muntatge — darreres peces del taller", "The cutting room — the studio's latest pieces", "La sala di montaggio — ultimi pezzi dello studio", "Der Schneideraum — die neuesten Stücke des Studios", "La salle de montage — dernières pièces de l'atelier")}>
      <div className="mb-10 flex items-baseline justify-between gap-6">
        <span className="lbl text-atlantic">{tr(lang, "la sala de montaje — demos del taller", "la sala de muntatge — demos del taller", "the cutting room — studio demos", "la sala di montaggio — demo dello studio", "der Schneideraum — Studio-Demos", "la salle de montage — démos de l'atelier")}</span>
        <span className="lbl hidden text-ash md:block">{tr(lang, "piezas de estudio · IA etiquetada", "peces d'estudi · IA etiquetada", "studio pieces · labelled AI", "pezzi di studio · IA etichettata", "Studio-Stücke · gekennzeichnete KI", "pièces de studio · IA étiquetée")}</span>
      </div>
      <div className="grid gap-12 md:grid-cols-2 md:gap-10">
        {PIEZAS.map((p) => (
          <PiezaCard key={p.src} p={p} lang={lang} />
        ))}
      </div>
      <p className="mt-8 border-l border-nink/24 pl-5 font-mono text-[13px] leading-relaxed text-ash">
        {tr(lang,
          "Es una muestra del taller para una óptica, no un encargo: enseña el acabado — con sonido opcional al tocarla. La tuya saldría con tu marca, tu tono y tu barrio — y la etiqueta IA, siempre.",
          "És una mostra del taller per a una òptica, no un encàrrec: ensenya l\'acabat — amb so opcional en tocar-la. La teva sortiria amb la teva marca, el teu to i el teu barri — i l'etiqueta IA, sempre.",
          "It\'s a sample from the workshop for an optician\'s, not a commission: it shows the finish — with optional sound when you tap. Yours would carry your brand, your tone and your neighbourhood — and the AI label, always.",
          "È una dimostrazione del laboratorio per un\'ottica, non un incarico: mostra la finitura — con audio opzionale al tocco. Il tuo uscirebbe con il tuo brand, il tuo tono e il tuo quartiere — e l'etichetta IA, sempre.",
          "Es ist ein Muster aus der Werkstatt für einen Optiker, kein Auftrag: Es zeigt das Finish — mit optionalem Ton bei Berührung. Deins käme mit deiner Marke, deinem Ton und deinem Viertel heraus — und dem KI-Label, immer.",
          "C\'est un échantillon de l\'atelier pour un opticien, pas une commande : il montre la finition — avec le son en option au toucher. La tienne sortirait avec ta marque, ton ton et ton quartier — et l'étiquette IA, toujours.")}
      </p>
    </div>
  );
}
