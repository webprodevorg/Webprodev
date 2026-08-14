"use client";
import { useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring } from "motion/react";
import { Fill, WordReveal } from "./fx";
import { getCasos } from "@/lib/casos";
import { useLang, useLocalized } from "@/lib/useLang";
import { tr } from "@/lib/i18n";

export default function Obra() {
  const lang = useLang();
  const L = useLocalized();
  const casos = getCasos(lang);
  const [active, setActive] = useState<string | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rot = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 160, damping: 22, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 160, damping: 22, mass: 0.6 });
  const last = useRef(0);

  const onMove = (e: MouseEvent) => {
    x.set(e.clientX);
    y.set(e.clientY);
    rot.set(Math.max(-7, Math.min(7, (e.clientX - last.current) * 0.55)));
    last.current = e.clientX;
  };
  const caso = casos.find((c) => c.slug === active);

  return (
    <section id="obra" className="relative px-6 py-24 md:px-12 md:py-40" onMouseMove={onMove}>
      {/* cabecera de capítulo */}
      <div className="mb-14 flex items-baseline justify-between gap-6 border-b border-ink/18 pb-6 md:mb-20">
        <span className="lbl text-ochre">{tr(lang, "n.04 — La obra", "n.04 — L'obra", "n.04 — The work", "n.04 — I lavori", "n.04 — Die Arbeiten", "n.04 — Les travaux")}</span>
        <span className="lbl hidden text-mute md:block">{tr(lang, "los primeros clientes del taller · sin decorar", "els primers clients del taller · sense adornar", "the studio's first clients · undecorated", "i primi clienti del laboratorio · senza abbellimenti", "die ersten Kunden des Studios · ungeschönt", "les premiers clients de l'atelier · sans maquillage")}</span>
      </div>

      <WordReveal
        as="h2"
        text={tr(lang, "Pruebas, no promesas.", "Proves, no promeses.", "Proof, not promises.", "Prove, non promesse.", "Belege, keine Versprechen.", "Des preuves, pas des promesses.")}
        className="mb-16 font-sans font-medium text-h2 md:mb-24"
      />

      {/* índice estilo Obys: filas grandes, imagen persigue el cursor
          v3.11 a11y: lista semántica real (antes role=list/listitem sobre
          <div>/<a>, que axe no admite). Mismo trazado, mismos estilos. */}
      <ul className="list-none">
        {casos.map((c, i) => (
          <li key={c.slug}>
            <a
              href={L(`/casos/${c.slug}`)}
              onMouseEnter={() => setActive(c.slug)}
              onMouseLeave={() => setActive(null)}
              className="group grid grid-cols-12 items-baseline gap-x-4 border-t border-ink/18 py-8 md:py-11"
            >
            <span className="lbl col-span-2 text-mute md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="col-span-10 font-sans font-medium text-row transition-transform duration-500 ease-firma group-hover:translate-x-2 md:col-span-5">
              {c.name}
            </h3>
            <span className="lbl col-span-10 col-start-3 mt-3 text-mute md:col-span-3 md:col-start-auto md:mt-0">
              {c.sector} · {c.lugar} · {c.año}
            </span>
            <span className="lbl col-span-10 col-start-3 mt-1.5 text-ochre md:col-span-3 md:col-start-auto md:mt-0 md:text-right">
              {c.resultado}{" "}
              <span className="inline-block transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1">
                ↗
              </span>
            </span>
            <span className="col-span-12 mt-6 md:hidden">
              <Image src={c.cover} alt={c.name} width={1408} height={768} sizes="100vw" className="w-full object-cover" />
            </span>
            </a>
          </li>
        ))}
      </ul>
      <div aria-hidden className="border-t border-ink/18" />

      {/* statement que se enciende con el scroll */}
      <Fill
        text={tr(lang,
          "Dos negocios de aquí. Cero plantillas. Cero humo. Resultados que se cuentan en visitas y en llamadas.",
          "Dos negocis d'aquí. Zero plantilles. Zero fum. Resultats que es compten en visites i en trucades.",
          "Two businesses from here. Zero templates. Zero hype. Results you can count in visits and calls.",
          "Due attività di qui. Zero template. Zero fumo. Risultati che si contano in visite e telefonate.",
          "Zwei Betriebe von hier. Null Templates. Null Hype. Ergebnisse, die man in Besuchen und Anrufen zählt.",
          "Deux commerces d'ici. Zéro template. Zéro fumée. Des résultats qui se comptent en visites et en appels.")}
        className="mx-auto mt-28 max-w-4xl text-center font-sans font-medium text-h2 md:mt-40"
      />

      {/* imagen flotante que sigue el puntero (solo desktop)
          v3.11: solo existe en el DOM cuando hay caso activo — antes se
          servía un <img src=""> vacío (petición fantasma + img sin tamaño). */}
      <motion.div
        style={{ x: sx, y: sy, rotate: rot }}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[85] hidden md:block"
      >
        <div
          className={`relative h-[230px] w-[340px] -translate-x-1/2 -translate-y-1/2 overflow-hidden transition-opacity duration-300 ${
            caso ? "opacity-100" : "opacity-0"
          }`}
        >
          {caso && (
            <Image
              key={caso.slug}
              src={caso.cover}
              alt=""
              width={1408}
              height={768}
              sizes="340px"
              className="h-full w-full scale-105 object-cover"
            />
          )}
        </div>
      </motion.div>
    </section>
  );
}
