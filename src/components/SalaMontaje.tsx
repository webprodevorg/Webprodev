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
    desc: ["Demo de estudio (31 jul 2026): guion, generación y montaje en el taller. Así se ve un anuncio sin rodaje.", "Demo d'estudi (31 jul 2026): guió, generació i muntatge al taller. Així es veu un anunci sense rodatge.", "Studio demo (31 Jul 2026): script, generation and editing done in the studio. This is what an ad without a shoot looks like.", "Demo di studio (31 lug 2026): sceneggiatura, generazione e montaggio nello studio. Così si presenta un annuncio senza riprese.", "Studio-Demo (31. Juli 2026): Skript, Generierung und Schnitt im Studio. So sieht eine Anzeige ohne Dreh aus.", "Démo de studio (31 juil. 2026) : script, génération et montage à l'atelier. Voilà à quoi ressemble une pub sans tournage."],
    fig: ["fig.03 — demo del taller, ilustrada con IA", "fig.03 — demo del taller, il·lustrada amb IA", "fig.03 — studio demo, illustrated with AI", "fig.03 — demo dello studio, illustrata con IA", "fig.03 — Studio-Demo, mit KI illustriert", "fig.03 — démo de l'atelier, illustrée par IA"],
  },
  {
    src: "/video/pieza-tendencia.mp4",
    conAudio: true,
    poster: "/img/pieza-tendencia-poster.jpg",
    formato: ["demo · personaje", "demo · personatge", "demo · character", "demo · personaggio", "demo · Figur", "demo · personnage"],
    titulo: ["Una viajera de camino, móvil en mano.", "Una viatgera de camí, mòbil a la mà.", "A traveller on her way, phone in hand.", "Una viaggiatrice in cammino, telefono in mano.", "Eine Reisende unterwegs, Handy in der Hand.", "Une voyageuse en chemin, téléphone en main."],
    desc: ["Demo de estudio: personaje y escena generados con IA. Sirve para probar un formato antes de gastar en producción.", "Demo d'estudi: personatge i escena generats amb IA. Serveix per provar un format abans de gastar en producció.", "Studio demo: character and scene generated with AI. Useful for testing a format before spending on production.", "Demo di studio: personaggio e scena generati con IA. Serve a provare un formato prima di spendere in produzione.", "Studio-Demo: Figur und Szene mit KI erzeugt. Gut, um ein Format zu testen, bevor man Geld in Produktion steckt.", "Démo de studio : personnage et scène générés par IA. Ça sert à tester un format avant de dépenser en production."],
    fig: ["fig.04 — demo del taller, ilustrada con IA", "fig.04 — demo del taller, il·lustrada amb IA", "fig.04 — studio demo, illustrated with AI", "fig.04 — demo dello studio, illustrata con IA", "fig.04 — Studio-Demo, mit KI illustriert", "fig.04 — démo de l'atelier, illustrée par IA"],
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
          muted
          loop
          disableRemotePlayback
          playsInline
          preload="none"
          aria-label={`${pick6(lang, p.titulo)} ${tr(lang, "(pieza ilustrada con IA)", "(peça il·lustrada amb IA)", "(piece illustrated with AI)", "(pezzo illustrato con IA)", "(mit KI illustriertes Stück)", "(pièce illustrée par IA)")}`}
        >
          <track kind="captions" src={p.src.replace("/video/", "/video/captions/").replace(".mp4", ".vtt")} srcLang="es" label="Descripción (es)" />
        </video>
        <span className="absolute left-3 top-3 rounded-full bg-black/55 px-2.5 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm">
          {pick6(lang, p.formato)}
        </span>
        <span className="absolute right-3 top-3 rounded-full bg-black/55 px-2.5 py-1 font-sans text-[10px] font-semibold tracking-wide text-white backdrop-blur-sm">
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
          "Son piezas de estudio del taller, no encargos: enseñan el acabado — con sonido opcional al tocarlas. La tuya saldría con tu marca, tu tono y tu barrio — y la etiqueta IA, siempre.",
          "Són peces d'estudi del taller, no encàrrecs: ensenyen l'acabat — amb so opcional en tocar-les. La teva sortiria amb la teva marca, el teu to i el teu barri — i l'etiqueta IA, sempre.",
          "These are studio pieces made by the studio, not commissions: they show the finish — with optional sound when you tap. Yours would carry your brand, your tone and your neighbourhood — and the AI label, always.",
          "Sono pezzi di studio dello studio, non incarichi: mostrano la finitura — con audio opzionale al tocco. Il tuo uscirebbe con il tuo brand, il tuo tono e il tuo quartiere — e l'etichetta IA, sempre.",
          "Das sind Studio-Stücke aus dem Studio, keine Aufträge: Sie zeigen das Finish — mit optionalem Ton bei Berührung. Deins käme mit deiner Marke, deinem Ton und deinem Viertel heraus — und dem KI-Label, immer.",
          "Ce sont des pièces de studio de l'atelier, pas des commandes : elles montrent la finition — avec le son en option au toucher. La tienne sortirait avec ta marque, ton ton et ton quartier — et l'étiquette IA, toujours.")}
      </p>
    </div>
  );
}
