"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { WordReveal } from "./fx";
import { getPreguntas } from "@/lib/faq";
import { useLang } from "@/lib/useLang";
import { tr } from "@/lib/i18n";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Faq() {
  const lang = useLang();
  const preguntas = getPreguntas(lang);
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="px-6 py-24 md:px-12 md:py-40">
      <div className="mb-14 flex items-baseline justify-between gap-6 border-b border-ink/18 pb-6 md:mb-20">
        <span className="lbl text-ochre">{tr(lang, "n.08 — Preguntas que ya me han hecho", "n.08 — Preguntes que ja m'han fet", "n.08 — Questions I've already been asked", "n.08 — Domande che mi hanno già fatto", "n.08 — Fragen, die mir schon gestellt wurden", "n.08 — Questions qu'on m'a déjà posées")}</span>
        <span className="lbl hidden text-mute md:block">{tr(lang, "contestadas como si me tuvieras delante", "contestades com si em tinguessis davant", "answered as if you were in front of me", "risposte come se mi avessi davanti", "beantwortet, als stündest du vor mir", "répondues comme si tu étais devant moi")}</span>
      </div>

      <WordReveal as="h2" text={tr(lang, "Sin rodeos.", "Sense rodeos.", "No beating around the bush.", "Senza giri di parole.", "Ohne Umschweife.", "Sans détours.")} className="mb-16 font-sans font-medium text-h2 md:mb-20" />

      <div>
        {preguntas.map((p, i) => {
          const abierto = open === i;
          return (
            <div key={i} className="border-t border-ink/18 last:border-b">
              <button
                type="button"
                onClick={() => setOpen(abierto ? null : i)}
                aria-expanded={abierto}
                className="group grid w-full grid-cols-12 items-baseline gap-x-4 py-7 text-left md:py-9"
              >
                <span className="lbl col-span-2 text-mute md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                <h3
                  className={`col-span-9 font-serif italic text-xl leading-snug transition-colors duration-300 md:col-span-10 md:text-2xl ${
                    abierto ? "text-ink" : "text-ink/82 group-hover:text-ink"
                  }`}
                >
                  {p.q}
                </h3>
                <span
                  aria-hidden
                  className={`col-span-1 justify-self-end font-sans text-2xl font-light text-ochre transition-transform duration-500 ease-firma ${
                    abierto ? "rotate-45" : ""
                  }`}
                >
                  +
                </span>
              </button>
              <AnimatePresence initial={false}>
                {abierto && (
                  <motion.div
                    key="resp"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.55, ease: EASE }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-2xl pb-8 pl-[calc(16.666%)] pr-6 font-mono text-[13.5px] leading-relaxed text-mute md:pl-[calc(8.333%)]">
                      {p.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
