"use client";
import Link from "next/link";
import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { AuroraGL, Reveal, WordReveal } from "./fx";
import PsiBadge from "./PsiBadge";
import BeforeAfter from "./BeforeAfter";
import ScrubStory, { type Beat } from "./ScrubStory";
import type { Caso } from "@/lib/casos";
import { useLang, useLocalized } from "@/lib/useLang";
import { tr, type Lang } from "@/lib/i18n";

/* v3.24 — Jerarquía de expediente: cada bloque del caso es un capítulo
   numerado (cap. 01…07) y la ficha de resultado va arriba, antes de la
   narrativa. Cero datos nuevos: solo se reordena lo que ya se medía. */
function Cap({ n, t, sub }: { n: string; t: string; sub?: string }) {
  return (
    <header>
      <p className="lbl text-ochre">cap. {n}</p>
      <h2 className="mt-2 font-sans text-2xl font-medium leading-tight text-ink md:text-3xl">{t}</h2>
      {sub && <p className="lbl mt-3 text-mute">{sub}</p>}
    </header>
  );
}

/* rótulos del expediente — datos del expediente, no adornos (fig.03).
   v3.21: sincronizados ES/CA con los beats de la home (CasoEstrella). */
const BEATS_WEB: Record<Lang, readonly Beat[]> = {
  es: [
    { r: "la web en movimiento", t: "Del escaparate físico al bolsillo.", s: "La tarjeta de visita muerta se convirtió en una web que atiende." },
    { r: "el motor local", t: "SEO local + asistente en cuatro idiomas.", s: "Quien busca óptica en Cardedeu les encuentra a ellos." },
    { r: "el calibre", t: "100 × 2 en el medidor de Google, en la web publicada.", s: "Bien hecha por dentro y fácil de encontrar (6 ago 2026). El expediente enlaza la medición: cualquiera la comprueba." },
  ],
  ca: [
    { r: "la web en moviment", t: "De l'aparador físic a la butxaca.", s: "La targeta de visita morta es va convertir en una web que atén." },
    { r: "el motor local", t: "SEO local + assistent en quatre idiomes.", s: "Qui busca òptica a Cardedeu els troba a ells." },
    { r: "el calibre", t: "100 × 2 al mesurador de Google, en la web publicada.", s: "Ben feta per dins i fàcil de trobar (6 ago 2026). L'expedient enllaça el mesurament: qualsevol ho comprova." },
  ],
  en: [
    { r: "the website in motion", t: "From the physical shop window to the pocket.", s: "The dead business card became a website that serves people." },
    { r: "the local engine", t: "Local SEO + assistant in four languages.", s: "Anyone searching for an optician in Cardedeu finds them." },
    { r: "the calibre", t: "100 × 2 on Google's meter, on the live website.", s: "Well-made inside and easy to find (6 Aug 2026). The case file links the measurement: anyone can verify it." },
  ],
  it: [
    { r: "il sito in movimento", t: "Dalla vetrina fisica alla tasca.", s: "Il biglietto da visita morto è diventato un sito che serve le persone." },
    { r: "il motore locale", t: "SEO locale + assistente in quattro lingue.", s: "Chi cerca un'ottica a Cardedeu trova loro." },
    { r: "il calibro", t: "100 × 2 sul misuratore di Google, sul sito pubblicato.", s: "Ben fatto dentro e facile da trovare (6 ago 2026). Il fascicolo linka la misurazione: chiunque può verificarla." },
  ],
  de: [
    { r: "die Website in Bewegung", t: "Vom physischen Schaufenster in die Hosentasche.", s: "Aus der toten Visitenkarte wurde eine Website, die Menschen bedient." },
    { r: "der lokale Motor", t: "Lokales SEO + Assistent in vier Sprachen.", s: "Wer in Cardedeu einen Optiker sucht, findet sie." },
    { r: "das Kaliber", t: "100 × 2 auf Googles Messwerkzeug, auf der veröffentlichten Website.", s: "Innen gut gemacht und leicht zu finden (6. Aug 2026). Die Akte verlinkt die Messung: jeder kann sie prüfen." },
  ],
  fr: [
    { r: "le site en mouvement", t: "De la vitrine physique à la poche.", s: "La carte de visite morte est devenue un site qui sert les gens." },
    { r: "le moteur local", t: "SEO local + assistant en quatre langues.", s: "Qui cherche un opticien à Cardedeu les trouve." },
    { r: "le calibre", t: "100 × 2 sur la jauge de Google, sur le site publié.", s: "Bien fait à l’intérieur et facile à trouver (6 août 2026). Le dossier lie la mesure : chacun peut la vérifier." },
  ],
};

/* fig.04 — el tráiler de marca (v3.16, llegó con el lote de metraje del
   31 jul): la campaña cinematográfica ilustrada con IA. */
const BEATS_TRAILER: Record<Lang, readonly Beat[]> = {
  es: [
    { r: "la pieza", t: "Pieza de muestra generada con IA en este taller.", s: "Guion, generación y montaje hechos aquí. Sin rodaje." },
    { r: "sin rodaje", t: "Cada plano es una generación dirigida a mano.", s: "Sin cámara ni equipo: ese es exactamente el punto del formato." },
    { r: "dónde aterriza", t: "Una pieza así no vive sola: está hecha para llevar a la web.", s: "Y esa web está medida: 100 × 2 en el medidor de Google, con enlace para comprobarlo." },
  ],
  ca: [
    { r: "la peça", t: "Peça de mostra generada amb IA en aquest taller.", s: "Guió, generació i muntatge fets aquí. Sense rodatge." },
    { r: "sense rodatge", t: "Cada pla és una generació dirigida a mà.", s: "Sense càmera ni equip: aquest és exactament el punt del format." },
    { r: "on aterra", t: "Una peça així no viu sola: està feta per portar a la web.", s: "I aquesta web està mesurada: 100 × 2 al mesurador de Google, amb enllaç per comprovar-ho." },
  ],
  en: [
    { r: "the piece", t: "A sample piece generated with AI in this workshop.", s: "Script, generation and editing all done here. No filming." },
    { r: "no filming", t: "Every shot is a hand-directed generation.", s: "No camera, no crew: that is exactly the point of the format." },
    { r: "where it lands", t: "A piece like this doesn't live alone: it's made to lead to the website.", s: "And that website is measured: 100 × 2 on Google's meter, with a link to verify it." },
  ],
  it: [
    { r: "il pezzo", t: "Pezzo dimostrativo generato con IA in questo laboratorio.", s: "Sceneggiatura, generazione e montaggio fatti qui. Senza riprese." },
    { r: "senza riprese", t: "Ogni inquadratura è una generazione diretta a mano.", s: "Niente camera né troupe: è esattamente questo il punto del formato." },
    { r: "dove atterra", t: "Un pezzo così non vive da solo: è fatto per portare al sito.", s: "E quel sito è misurato: 100 × 2 sul misuratore di Google, con link per verificarlo." },
  ],
  de: [
    { r: "das Stück", t: "Ein Musterstück, mit KI in dieser Werkstatt generiert.", s: "Drehbuch, Generierung und Schnitt hier gemacht. Ohne Dreh." },
    { r: "ohne Dreh", t: "Jede Einstellung ist eine handgeführt generierte Aufnahme.", s: "Keine Kamera, kein Team: genau das ist der Punkt des Formats." },
    { r: "wo es landet", t: "So ein Stück lebt nicht allein: es ist gemacht, um zur Website zu führen.", s: "Und diese Website ist gemessen: 100 × 2 auf Googles Messwerkzeug, mit Link zum Nachprüfen." },
  ],
  fr: [
    { r: "la pièce", t: "Une pièce de démonstration générée avec IA dans cet atelier.", s: "Scénario, génération et montage faits ici. Sans tournage." },
    { r: "sans tournage", t: "Chaque plan est une génération dirigée à la main.", s: "Ni caméra ni équipe : c'est exactement le propos du format." },
    { r: "où ça atterrit", t: "Une pièce ainsi ne vit pas seule : elle est faite pour mener au site.", s: "Et ce site est mesuré : 100 × 2 sur la jauge de Google, avec lien pour le vérifier." },
  ],
};


export default function CasoView({
  caso, siguiente, idx,
}: {
  caso: Caso; siguiente: Caso; idx: number;
}) {
  const lang = useLang();
  const L = useLocalized();
  const fig = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: fig, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.14, 1]);
  const { scrollYProgress: page } = useScroll();

  return (
    <article>
      {/* barra de progreso de lectura */}
      <motion.span
        aria-hidden
        style={{ scaleX: page, transformOrigin: "left" }}
        className="fixed left-0 top-0 z-[120] h-[2px] w-full bg-ochre"
      />

      <header className="px-6 pt-28 md:px-12">
        <div className="flex items-baseline justify-between gap-6 border-b border-ink/18 pb-6">
          <span className="lbl text-ochre">
            {tr(lang, "expediente", "expedient", "case file", "fascicolo", "Akte", "dossier")} n.{String(idx + 1).padStart(2, "0")} — {caso.sector} · {caso.lugar} · {caso.año}
          </span>
          <a href={lang === "ca" ? "/ca#obra" : "/#obra"} className="lbl text-mute transition-colors hover:text-ink">
            {tr(lang, "← la obra", "← l'obra", "← the work", "← l'opera", "← die Arbeiten", "← les œuvres")}
          </a>
        </div>
        <WordReveal as="h1" text={caso.name} className="mt-14 font-sans font-medium text-h2 md:mt-20" />
      </header>

      {/* fig.01 — portada con zoom cinematográfico ligado al scroll */}
      <figure ref={fig} className="relative mt-14 h-[62svh] overflow-clip md:mt-20">
        <motion.div style={{ scale }} className="absolute inset-0">
          <Image
            src={caso.cover}
            alt={caso.name}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
        <figcaption className="lbl sr-only">{tr(lang, "fig.01 — portada del proyecto", "fig.01 — portada del projecte", "fig.01 — project cover", "fig.01 — copertina del progetto", "fig.01 — Projektcover", "fig.01 — couverture du projet")}</figcaption>
      </figure>

      {/* ficha del expediente — resultado, medición y alcance a primera vista */}
      <section aria-label={tr(lang, "ficha del expediente", "fitxa de l'expedient", "case file summary", "scheda del fascicolo", "Aktenübersicht", "fiche du dossier")}
        className="mx-6 mt-10 grid grid-cols-2 gap-px overflow-clip border border-ink/18 bg-ink/10 md:mx-12 md:mt-14 md:grid-cols-4 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="col-span-2 bg-paper p-6 md:col-span-1">
          <p className="lbl text-ochre">{tr(lang, "resultado", "resultat", "the result", "il risultato", "das Ergebnis", "le résultat")}</p>
          <p className="mt-3 font-sans text-xl font-medium leading-snug text-ink">{caso.resultado}</p>
        </div>
        <div className="bg-paper p-6">
          <p className="lbl text-ochre">{tr(lang, "el número", "el número", "the number", "il numero", "die Zahl", "le chiffre")}</p>
          <p className="mt-3 font-serif italic text-4xl leading-none text-ink">{caso.stat.n}</p>
          <p className="lbl mt-2 text-mute">{caso.stat.label}</p>
          {caso.url && (
            <a
              href={caso.url}
              target="_blank"
              rel="noopener noreferrer"
              className="lbl mt-2 inline-block text-ochre underline decoration-ochre/30 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink/40"
            >
              {caso.url.replace("https://", "")} ↗
            </a>
          )}
        </div>
        <div className="bg-paper p-6">
          <p className="lbl text-ochre">{caso.psi
            ? tr(lang, "medido", "mesurat", "measured", "misurato", "gemessen", "mesuré")
            : tr(lang, "año", "any", "year", "anno", "Jahr", "année")}</p>
          {caso.psi ? (
            <>
              <p className="mt-3 font-sans text-4xl font-medium leading-none text-ink">{caso.psi.score}<span className="text-lg text-mute">/100</span></p>
              <p className="lbl mt-2 text-mute">{tr(lang, "el medidor de Google", "el mesurador de Google", "Google’s meter", "il misuratore di Google", "Googles Messwerkzeug", "la jauge de Google")} · {caso.psi.fecha}</p>
            </>
          ) : (
            <p className="mt-3 font-sans text-4xl font-medium leading-none text-ink">{caso.año}</p>
          )}
        </div>
        <div className="col-span-2 bg-paper p-6 md:col-span-1">
          <p className="lbl text-ochre">{tr(lang, "alcance", "abast", "scope", "ambito", "Umfang", "ampleur")}</p>
          <p className="mt-3 font-sans text-4xl font-medium leading-none text-ink">{caso.chips.length}</p>
          <p className="lbl mt-2 text-mute">{tr(lang, "entregables · " + caso.lugar, "lliurables · " + caso.lugar, "deliverables · " + caso.lugar, "consegne · " + caso.lugar, "Lieferungen · " + caso.lugar, "livrables · " + caso.lugar)}</p>
        </div>
      </section>

      {/* cap. 01 — el problema · cap. 02 — la solución */}
      <section className="mt-16 grid gap-12 border-t border-ink/18 px-6 py-20 md:mt-20 md:grid-cols-2 md:gap-10 md:px-12 md:py-28">
        <div>
          <Cap n="01" t={tr(lang, "el problema", "el problema", "the problem", "il problema", "das Problem", "le problème")} />
          <p className="mt-5 max-w-lg font-sans text-xl font-medium leading-snug text-ink">{caso.problema}</p>
        </div>
        <div>
          <Cap n="02" t={tr(lang, "la solución", "la solució", "the solution", "la soluzione", "die Lösung", "la solution")} />
          <p className="mt-5 max-w-lg font-sans text-xl font-medium leading-snug text-ink">{caso.solucion}</p>
        </div>
      </section>

      {/* resultado a lo grande */}
      <section className="border-t border-ink/18 px-6 py-20 md:px-12 md:py-28">
        <Cap n="03" t={tr(lang, "el número que importa", "el número que importa", "the number that matters", "il numero che conta", "die Zahl, die zählt", "le chiffre qui compte")} />
        <p className="mt-4 font-serif italic leading-none text-ink text-[clamp(5rem,16vw,15rem)]">{caso.stat.n}</p>
        <p className="lbl mt-4 max-w-md text-ochre">{caso.stat.label}</p>
        {caso.slug === "optica-cardedeu" && (
          <Link href={L("/sectores/opticas")} className="group lbl mt-6 inline-block text-ochre transition-colors hover:text-ink">
            {tr(lang, "¿tienes una óptica? esto es para ti", "tens una òptica? això és per a tu", "run an optician's? this is for you", "hai un'ottica? questo è per te", "Du hast ein Optikergeschäft? Das ist für dich", "vous avez un magasin d'optique ? ceci est pour vous")} <span className="inline-block transition-transform duration-500 group-hover:translate-x-1">→</span>
          </Link>
        )}
      </section>

      {/* comparador antes/después — solo si hay captura real de la web vieja */}
      {caso.antes && (
        <section className="border-t border-ink/18 px-6 py-20 md:px-12 md:py-28">
          <Cap n="04" t={tr(lang, "lo que había ↔ lo que hay", "el que hi havia ↔ el que hi ha", "what there was ↔ what there is", "com'era ↔ com'è", "was war ↔ was ist", "ce qu'il y avait ↔ ce qu'il y a")}
            sub={tr(lang, "mueve el cursor o el dedo para comparar", "mou el cursor o el dit per comparar", "move the cursor or your finger to compare", "muovi il cursore o il dito per confrontare", "bewege den Cursor oder den Finger zum Vergleichen", "bouge le curseur ou le doigt pour comparer")} />
          <div className="mx-auto mt-12 max-w-2xl">
            <BeforeAfter
              antes={caso.antes}
              despues={caso.despues ?? caso.cover}
              altAntes={`${caso.name} — ${tr(lang, "la web anterior", "la web anterior", "the previous website", "il sito precedente", "die vorherige Website", "l'ancien site")}`}
              altDespues={`${caso.name} — ${tr(lang, "la web actual", "la web actual", "the current website", "il sito attuale", "die aktuelle Website", "le site actuel")}`}
            />
            {caso.antesNota && (
              <p className="lbl mt-4 text-mute">{caso.antesNota}</p>
            )}
          </div>
        </section>
      )}

      {/* sello de rendimiento — solo si hay medición REAL fechada */}
      {caso.psi && (
        <section className="border-t border-ink/18 px-6 py-20 md:px-12 md:py-28">
          <Cap n="05" t={tr(lang, "la velocidad también se mide", "la velocitat també es mesura", "speed is measured too", "anche la velocità si misura", "Geschwindigkeit wird auch gemessen", "la vitesse se mesure aussi")}
            sub={tr(lang,
              "En cristiano: la web carga al instante en el móvil — el que busca no espera, y el que no espera no se va. Los números de abajo son la prueba, con enlace para comprobarlo tú mismo.",
              "En cristià: la web carrega a l'instant al mòbil — el que busca no espera, i el que no espera no se'n va. Els números de sota són la prova, amb enllaç per comprovar-ho tu mateix.",
              "In plain words: the website loads instantly on mobile — people who search don't wait, and people who don't wait don't leave. The numbers below are the proof, with a link to check it yourself.",
              "In parole povere: il sito carica all'istante sul telefono — chi cerca non aspetta, e chi non aspetta non se ne va. I numeri sotto sono la prova, con link per verificarlo tu stesso.",
              "In klaren Worten: Die Website lädt auf dem Handy sofort — wer sucht, wartet nicht, und wer nicht wartet, geht nicht. Die Zahlen unten sind der Beweis, mit Link zum Selbstprüfen.",
              "En clair : le site charge instantanément sur mobile — celui qui cherche n'attend pas, et celui qui n'attend pas ne s'en va pas. Les chiffres ci-dessous sont la preuve, avec un lien pour vérifier toi-même.")} />
          <div className="mt-12">
            <PsiBadge
              lang={lang}
              score={caso.psi.score}
              fecha={caso.psi.fecha}
              verifyUrl={caso.psi.verifyUrl}
              cats={caso.psi.cats}
              metrics={caso.psi.fcp ? [
                { label: "First Contentful Paint", value: caso.psi.fcp },
                { label: "Largest Contentful Paint", value: caso.psi.lcp! },
                { label: "Total Blocking Time", value: caso.psi.tbt! },
                { label: "Cumulative Layout Shift", value: caso.psi.cls! },
                { label: "Speed Index", value: caso.psi.si! },
              ] : undefined}
            />
          </div>
        </section>
      )}

      {/* entregables — en cristiano (v3.93, Gerard): qué se entregó y para
          qué le sirve al dueño, no etiquetas técnicas */}
      <section className="border-t border-ink/18 px-6 py-20 md:px-12 md:py-28">
        <Cap n="06" t={tr(lang, "lo que se entregó — y para qué te sirve", "el que es va lliurar — i per a què et serveix", "what was delivered — and what it does for you", "cosa è stato consegnato — e a cosa ti serve", "was geliefert wurde — und was es dir bringt", "ce qui a été livré — et à quoi ça te sert")} />
        {caso.beneficio && (
          <p className="mt-8 max-w-2xl font-sans text-xl font-medium leading-snug text-ink md:text-2xl">
            {caso.beneficio}
          </p>
        )}
        <div className="mt-8 flex flex-wrap gap-2">
          {caso.chips.map((c) => (
            <span key={c} className="lbl rounded-full border border-ink/25 px-3 py-1.5 text-mute">{c}</span>
          ))}
        </div>
      </section>

      {/* fig.03 — metraje del proyecto (si existe) */}
      {caso.video && (
        <ScrubStory
          src={caso.video.src}
          poster={caso.video.poster}
          rotulo={tr(lang, "fig.03 — la web en movimiento", "fig.03 — la web en moviment", "fig.03 — the website in motion", "fig.03 — il sito in movimento", "fig.03 — die Website in Bewegung", "fig.03 — le site en mouvement")}
          nota={caso.video.nota}
          beats={BEATS_WEB[lang]}
          frames={{ dir: "/img/scrub/web", count: 90 }}
          trackVh={200}
        />
      )}

      {/* fig.04 — el tráiler de muestra (solo el caso de la óptica tiene campaña) */}
      {caso.slug === "optica-cardedeu" && (
        <ScrubStory
          src="/video/caso-trailer.mp4"
          poster="/img/caso-trailer-poster.jpg"
          rotulo={tr(lang, "fig.04 — el tráiler de marca", "fig.04 — el tràiler de marca", "fig.04 — the brand trailer", "fig.04 — il trailer di marca", "fig.04 — der Marken-Trailer", "fig.04 — la bande-annonce de marque")}
          nota={tr(lang, "metraje de muestra para una campaña de óptica, ilustrado con IA y montado a mano en este taller", "metratge de mostra per a una campanya d'òptica, il·lustrat amb IA i muntat a mà en aquest taller", "sample footage for an optician's campaign, illustrated with AI and hand-edited in this workshop", "filmato dimostrativo per la campagna di un'ottica, illustrato con IA e montato a mano in questo laboratorio", "Muster-Footage für eine Optiker-Kampagne, mit KI illustriert und in dieser Werkstatt von Hand geschnitten", "métrage de démonstration pour une campagne d'opticien, illustré par IA et monté à la main dans cet atelier")}
          beats={BEATS_TRAILER[lang]}
          frames={{ dir: "/img/scrub/trailer", count: 90 }}
          trackVh={200}
        />
      )}

      {/* siguiente caso (capítulo noche) */}
      <Link href={L(`/casos/${siguiente.slug}`)} className="group relative block overflow-hidden bg-night px-6 py-24 text-nink md:px-12 md:py-32">
        <div className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-25">
          <AuroraGL strength={0.8} />
        </div>
        <div className="relative z-10 flex flex-wrap items-end justify-between gap-8">
          <div>
            <span className="lbl text-ash">{tr(lang, "siguiente expediente", "següent expedient", "next case file", "prossimo fascicolo", "nächste Akte", "dossier suivant")}</span>
            <span className="mt-4 block font-sans font-medium text-h2">{siguiente.name}</span>
          </div>
          <span aria-hidden className="font-serif italic text-6xl text-brassl transition-transform duration-500 ease-firma group-hover:translate-x-3">
            →
          </span>
        </div>
      </Link>

      {/* legal — accesible desde cualquier página (LSSI) */}
      <nav aria-label={tr(lang, "Información legal", "Informació legal", "Legal information", "Informazioni legali", "Rechtliche Hinweise", "Informations légales")} className="flex flex-wrap items-center gap-x-7 gap-y-2 bg-night px-6 pb-8 text-nink md:px-12">
        <Link href={L("/legal/aviso-legal")} className="lbl py-4 -my-4 text-ash transition-colors hover:text-nink">{tr(lang, "aviso legal", "avís legal", "legal notice", "avviso legale", "Impressum", "mentions légales")}</Link>
        <Link href={L("/legal/privacidad")} className="lbl py-4 -my-4 text-ash transition-colors hover:text-nink">{tr(lang, "privacidad", "privacitat", "privacy", "privacy", "Datenschutz", "confidentialité")}</Link>
        <Link href={L("/legal/cookies")} className="lbl py-4 -my-4 text-ash transition-colors hover:text-nink">cookies</Link>
      </nav>
    </article>
  );
}
