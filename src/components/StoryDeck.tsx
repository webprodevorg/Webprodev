"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/useLang";
import { tr, pick6 } from "@/lib/i18n";

/* StoryDeck — visor de piezas de muestra estilo "story" (sin marca de terceros):
   barras de progreso segmentadas + auto-avance + toque izquierda/derecha.
   Cuando lleguen los vídeos generados: cambiar src → <video> con las mismas rutas. */

const DURACION = 4600;

const STORIES = [
  { src: "/img/voces-story-optica.jpg", tag: ["pieza 01 · tendencia", "peça 01 · tendència", "piece 01 · trend", "pezzo 01 · trend", "Stück 01 · Trend", "pièce 01 · tendance"], nota: ["producto + luz dura + ritmo", "producte + llum dura + ritme", "product + hard light + rhythm", "prodotto + luce dura + ritmo", "Produkt + hartes Licht + Rhythmus", "produit + lumière dure + rythme"] },
  { src: "/img/voces-story-podcast.jpg", tag: ["pieza 02 · podcast", "peça 02 · podcast", "piece 02 · podcast", "pezzo 02 · podcast", "Stück 02 · Podcast", "pièce 02 · podcast"], nota: ["humano natural, sin estudio", "humà natural, sense estudi", "natural human, no studio", "umano naturale, senza studio", "natürlicher Mensch, ohne Studio", "humain naturel, sans studio"] },
  { src: "/img/voces-story-aurora.jpg", tag: ["pieza 03 · marca", "peça 03 · marca", "piece 03 · brand", "pezzo 03 · brand", "Stück 03 · Marke", "pièce 03 · marque"], nota: ["la identidad en movimiento", "la identitat en moviment", "the identity in motion", "l'identità in movimento", "die Identität in Bewegung", "l'identité en mouvement"] },
] as const;

export default function StoryDeck() {
  const lang = useLang();
  const ca = lang === "ca";
  const [idx, setIdx] = useState(0);
  const [prog, setProg] = useState(0); // 0..1 del slide actual
  const [held, setHeld] = useState(false);
  const raf = useRef<number>(0);
  const t0 = useRef<number>(0);
  const reduce = useRef(false);

  useEffect(() => {
    reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  useEffect(() => {
    if (reduce.current || held) return;
    let acc = 0;
    t0.current = 0;
    const tick = (t: number) => {
      if (!t0.current) t0.current = t;
      const dt = t - t0.current;
      t0.current = t;
      acc += dt;
      const p = Math.min(acc / DURACION, 1);
      setProg(p);
      if (p >= 1) {
        setIdx((i) => (i + 1) % STORIES.length);
        setProg(0);
        return;
      }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [idx, held]);

  const go = (dir: 1 | -1) => {
    setIdx((i) => (i + dir + STORIES.length) % STORIES.length);
    setProg(0);
  };

  return (
    <figure className="mx-auto w-full max-w-[300px] md:max-w-[330px]">
      <div
        className="relative aspect-[9/16] w-full select-none overflow-hidden rounded-2xl border border-nink/24 bg-night"
        onPointerDown={() => setHeld(true)}
        onPointerUp={() => setHeld(false)}
        onPointerLeave={() => setHeld(false)}
      >
        {/* capas de imagen */}
        {STORIES.map((s, i) => (
          <Image
            key={s.src}
            src={s.src}
            alt={pick6(lang, s.tag)}
            fill
            sizes="(min-width: 768px) 330px, 300px"
            className={`object-cover transition-opacity duration-500 ${
              i === idx ? "opacity-100" : "opacity-0"
            }`}
            draggable={false}
          />
        ))}

        {/* viñeta superior para legibilidad */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-night/60 to-transparent" />

        {/* barras de progreso segmentadas */}
        <div className="absolute inset-x-3 top-3 z-10 flex gap-1.5" aria-hidden>
          {STORIES.map((_, i) => (
            <span key={i} className="h-[2px] flex-1 overflow-hidden rounded-full bg-nink/25">
              <span
                className="block h-full bg-nink/90"
                style={{ width: i < idx ? "100%" : i === idx ? `${Math.round(prog * 100)}%` : "0%" }}
              />
            </span>
          ))}
        </div>

        {/* etiqueta de la pieza */}
        <span className="lbl absolute left-4 top-7 z-10 text-nink/95">{pick6(lang, STORIES[idx].tag)}</span>

        {/* zonas de toque */}
        <button
          type="button"
          aria-label={tr(lang, "Pieza anterior", "Peça anterior", "Previous piece", "Pezzo precedente", "Vorheriges Stück", "Pièce précédente")}
          onClick={() => go(-1)}
          className="absolute inset-y-0 left-0 z-10 w-1/3 cursor-w-resize"
        />
        <button
          type="button"
          aria-label={tr(lang, "Pieza siguiente", "Peça següent", "Next piece", "Pezzo successivo", "Nächstes Stück", "Pièce suivante")}
          onClick={() => go(1)}
          className="absolute inset-y-0 right-0 z-10 w-2/3 cursor-e-resize"
        />

        {/* contador */}
        <span className="lbl absolute bottom-3 right-4 z-10 text-nink/88">
          {String(idx + 1).padStart(2, "0")} / {String(STORIES.length).padStart(2, "0")}
        </span>
      </div>

      <figcaption className="mt-3 flex items-baseline justify-between gap-3 font-mono text-[12.5px] text-ash">
        <span>{tr(lang, "fig. 01 — piezas de muestra hechas aquí: suenan naturales, sin estudio de grabación", "fig. 01 — peces de mostra fetes aquí: sonen naturals, sense estudi de gravació", "fig. 01 — sample pieces made here: they sound natural, no recording studio", "fig. 01 — pezzi di esempio fatti qui: suonano naturali, senza studio di registrazione", "fig. 01 — Musterstücke aus dieser Werkstatt: klingen natürlich, ohne Aufnahmestudio", "fig. 01 — pièces d'exemple faites ici : elles sonnent naturelles, sans studio d'enregistrement")}</span>
        <span className="text-atlantic/80">{pick6(lang, STORIES[idx].nota)}</span>
      </figcaption>
    </figure>
  );
}
