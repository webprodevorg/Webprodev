"use client";

import { useEffect, useState } from "react";
import { useLang } from "@/lib/useLang";
import { tr } from "@/lib/i18n";

/**
 * ThemeToggle — claro ⇄ oscuro.
 * Vive dentro de la Nav (mix-blend-difference): currentColor siempre
 * legible sobre cualquier capítulo. Persiste en localStorage (wpd_theme);
 * la primera carga la resuelve el script del <head> (sin flash, sin
 * hidratación dispar: el servidor NO renderiza este botón).
 */
export default function ThemeToggle({ className = "" }: { className?: string }) {
  const lang = useLang();
  const [dark, setDark] = useState<boolean | null>(null);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = () => {
    if (dark === null) return;
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try { localStorage.setItem("wpd_theme", next ? "dark" : "light"); } catch { /* ok */ }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={dark === true}
      aria-label={dark ? tr(lang, "cambiar a tema claro", "canviar a tema clar", "switch to light theme", "passa al tema chiaro", "zum hellen Theme wechseln", "passer au thème clair") : tr(lang, "cambiar a tema oscuro", "canviar a tema fosc", "switch to dark theme", "passa al tema scuro", "zum dunklen Theme wechseln", "passer au thème sombre")}
      title={dark ? tr(lang, "Cambiar a tema claro", "Canviar a tema clar", "Switch to light theme", "Passa al tema chiaro", "Zum hellen Theme wechseln", "Passer au thème clair") : tr(lang, "Cambiar a tema oscuro", "Canviar a tema fosc", "Switch to dark theme", "Passa al tema scuro", "Zum dunklen Theme wechseln", "Passer au thème sombre")}
      className={`group flex items-center gap-2 ${className}`}
    >
      {/* sol ⇄ luna en currentColor (se invierte con el blend de la Nav) */}
      <svg viewBox="0 0 16 16" aria-hidden className="h-[13px] w-[13px] transition-transform duration-500 group-hover:rotate-[30deg]">
        {dark ? (
          /* luna: dos arcos solapados */
          <path
            d="M13.2 9.6A5.6 5.6 0 0 1 6.4 2.8 5.6 5.6 0 1 0 13.2 9.6Z"
            fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"
          />
        ) : (
          /* sol: disco + rayos */
          <>
            <circle cx="8" cy="8" r="3" fill="none" stroke="currentColor" strokeWidth="1.5" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
              const r = (a * Math.PI) / 180;
              return (
                <line
                  key={a}
                  x1={8 + Math.cos(r) * 4.6} y1={8 + Math.sin(r) * 4.6}
                  x2={8 + Math.cos(r) * 6.4} y2={8 + Math.sin(r) * 6.4}
                  stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"
                />
              );
            })}
          </>
        )}
      </svg>
      <span className="lbl">{dark === null ? tr(lang, "tema", "tema", "theme", "tema", "Theme", "thème") : dark ? tr(lang, "claro", "clar", "light", "chiaro", "hell", "clair") : tr(lang, "oscuro", "fosc", "dark", "scuro", "dunkel", "sombre")}</span>
    </button>
  );
}
