"use client";

/* UnmuteButton — v3.20 (pedido 2.3 de Gerard): «los vídeos que tengan audio
   deberían tener un botón de desmutear, ya que están muteados de fábrica».
   Solo se pinta en clips que SÍ tienen pista de sonido (los demás, nacidos
   sin audio, no llevan nada). Nunca suena solo: hace falta su gesto. */

import { useEffect, useState } from "react";
import { useLang } from "@/lib/useLang";
import { tr } from "@/lib/i18n";

export default function UnmuteButton({
  video,
  className = "",
}: {
  video: React.RefObject<HTMLVideoElement | null>;
  className?: string;
}) {
  const lang = useLang();
  const [mute, setMute] = useState(true);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const sync = () => setMute(v.muted);
    v.addEventListener("volumechange", sync);
    return () => v.removeEventListener("volumechange", sync);
  }, [video]);

  return (
    <button
      type="button"
      onClick={() => {
        const v = video.current;
        if (!v) return;
        v.muted = !v.muted;
        if (!v.muted) {
          v.volume = 0.85;
          if (v.paused) void v.play().catch(() => undefined);
        }
      }}
      aria-pressed={!mute}
      aria-label={mute ? tr(lang, "Activar el sonido del clip", "Activar el so del clip", "Turn the clip's sound on", "Attiva l'audio della clip", "Ton des Clips einschalten", "Activer le son du clip") : tr(lang, "Silenciar el clip", "Silenciar el clip", "Mute the clip", "Silenzia la clip", "Clip stummschalten", "Couper le son du clip")}
      title={mute ? tr(lang, "escuchar la pieza", "escoltar la peça", "listen to the piece", "ascolta il pezzo", "das Stück anhören", "écouter la pièce") : tr(lang, "silenciar", "silenciar", "mute", "silenzia", "stumm", "muet")}
      className={`absolute bottom-3 right-3 rounded-full bg-black/55 px-2.5 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm transition-opacity duration-300 hover:opacity-100 focus-visible:outline-2 focus-visible:outline-white ${mute ? "opacity-80" : "opacity-100"} ${className}`}
    >
      {mute ? tr(lang, "🔇 sonido", "🔇 so", "🔇 sound", "🔇 audio", "🔇 Ton", "🔇 son") : tr(lang, "🔊 sonando", "🔊 sonant", "🔊 on", "🔊 attivo", "🔊 an", "🔊 actif")}
    </button>
  );
}
