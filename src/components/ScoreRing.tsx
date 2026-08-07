"use client";
import { useEffect, useState } from "react";
import { tr, type Lang } from "@/lib/i18n";

/* Anillo de puntuación — lo usa la radiografía (y el test). Accessible: el
   número también va en texto, nunca solo en el gráfico. */
export function colorNota(v: number): string {
  if (v >= 80) return "#3E715C"; // verde taller
  if (v >= 50) return "#8A6A2E"; // ámbar
  return "#8C3A2E"; // rojo-marrón
}

/* v3.22: el calificativo del anillo, en el idioma de la visita */
export function textoNota(v: number, lang: Lang = "es"): string {
  if (v >= 90) return tr(lang, "ejemplar", "exemplar", "exemplary", "esemplare", "vorbildlich", "exemplaire");
  if (v >= 80) return tr(lang, "en buena forma", "en bona forma", "in great shape", "in ottima forma", "in Topform", "en grande forme");
  if (v >= 65) return tr(lang, "con deberes", "amb deures", "with homework to do", "con i compiti", "mit Hausaufgaben", "avec des devoirs");
  if (v >= 40) return tr(lang, "frenando al negocio", "frenant el negoci", "holding the business back", "che frena l'attività", "bremst den Betrieb", "freinant le commerce");
  return tr(lang, "necesita atención ya", "necessita atenció ja", "needs attention now", "ha bisogno di attenzione ora", "braucht jetzt Aufmerksamkeit", "a besoin d'attention tout de suite");
}

export default function ScoreRing({
  value, size = 168, grosor = 7, label,
}: {
  value: number; size?: number; grosor?: number; label?: string;
}) {
  const [anim, setAnim] = useState(0);
  useEffect(() => {
    const id = requestAnimationFrame(() => setAnim(value));
    return () => cancelAnimationFrame(id);
  }, [value]);

  const r = (size - grosor) / 2;
  const c = 2 * Math.PI * r;
  const off = c - (c * anim) / 100;

  return (
    <div className="inline-flex flex-col items-center">
      <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(26,23,19,0.1)" strokeWidth={grosor} />
          <circle
            cx={size / 2} cy={size / 2} r={r} fill="none"
            stroke={colorNota(value)} strokeWidth={grosor} strokeLinecap="butt"
            strokeDasharray={c} strokeDashoffset={off}
            style={{ transition: "stroke-dashoffset 1.4s cubic-bezier(0.16,1,0.3,1)" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-sans font-medium tabular-nums" style={{ fontSize: size * 0.26, lineHeight: 1 }}>
            {value}
          </span>
          <span className="lbl mt-1 text-mute">/ 100</span>
        </div>
      </div>
      {/* v3.41 (Gerard): la etiqueta larga («tu web (medida)» / «deine Website
         (gemessen)»…) se salía del anillo y topaba con el trazo. Ahora va
         DEBAJO, como pie de foto: dentro solo el número — colisión imposible. */}
      {label && (
        <span className="lbl mt-3 max-w-[210px] text-center text-ink/70">{label}</span>
      )}
    </div>
  );
}
