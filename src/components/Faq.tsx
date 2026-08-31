"use client";
// FAQ — v3.94.29 (auditoría 1.2): las 13 respuestas SIEMPRE en el HTML
// servido. Antes se montaban solo tras un clic (AnimatePresence) → los
// crawlers e IA veían 13 preguntas y 1 respuesta. Ahora <details>/<summary>
// nativos: el contenido está en el SSR, el navegador lo colapsa por CSS y
// funciona sin JavaScript. Mismo lenguaje visual de la casa.
import { WordReveal } from "./fx";
import { getPreguntas } from "@/lib/faq";
import { useLang } from "@/lib/useLang";
import { tr } from "@/lib/i18n";

export default function Faq() {
  const lang = useLang();
  const preguntas = getPreguntas(lang);

  return (
    <section id="faq" className="px-6 py-24 md:px-12 md:py-40">
      <div className="mb-14 flex items-baseline justify-between gap-6 border-b border-ink/18 pb-6 md:mb-20">
        <span className="lbl text-ochre">{tr(lang, "n.07 — Preguntas que ya me han hecho", "n.07 — Preguntes que ja m'han fet", "n.07 — Questions I've already been asked", "n.07 — Domande che mi hanno già fatto", "n.07 — Fragen, die mir schon gestellt wurden", "n.07 — Questions qu'on m'a déjà posées")}</span>
        <span className="lbl hidden text-mute md:block">{tr(lang, "contestadas como si me tuvieras delante", "contestades com si em tinguessis davant", "answered as if you were in front of me", "risposte come se mi avessi davanti", "beantwortet, als stündest du vor mir", "répondues comme si tu étais devant moi")}</span>
      </div>

      <WordReveal plain as="h2" text={tr(lang, "Sin rodeos.", "Sense rodeos.", "No beating around the bush.", "Senza giri di parole.", "Ohne Umschweife.", "Sans détours.")} className="mb-16 font-sans font-medium text-h2 md:mb-20" />

      {/* v3.94.29: <details> nativo — SSR con las 13 respuestas dentro.
          El primero va abierto por defecto (open) para que se vea una. */}
      <div>
        {preguntas.map((p, i) => (
          <details key={i} open={i === 0} className="faq-item group border-t border-ink/18 last:border-b">
            <summary className="grid w-full cursor-pointer list-none grid-cols-12 items-baseline gap-x-4 py-7 text-left outline-none [&::-webkit-details-marker]:hidden md:py-9">
              <span className="lbl col-span-2 text-mute md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="col-span-9 font-serif italic text-xl leading-snug text-ink/82 transition-colors duration-300 group-hover:text-ink md:col-span-10 md:text-2xl">
                {p.q}
              </h3>
              <span aria-hidden className="col-span-1 justify-self-end font-sans text-2xl font-light text-ochre transition-transform duration-500 ease-firma group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="max-w-2xl pb-8 pl-[calc(16.666%)] pr-6 font-mono text-[13.5px] leading-relaxed text-mute md:pl-[calc(8.333%)]">
              {p.a}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
