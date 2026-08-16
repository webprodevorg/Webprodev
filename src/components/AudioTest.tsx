"use client";
// Prueba del "truco ElevenLabs" desde webprodev.eu (v3.94.5)
import { useState } from "react";
import { tokenHCaptcha, generaAudioEleven, EL_VOZ } from "@/lib/elevenClient";

const TEXTO = "Hola Marta, soy Gerard, de WebProDev. Esta es la prueba de voz de ElevenLabs desde mi propia web.";

type Paso = { n: string; estado: "ok" | "error" | "info"; detalle: string };

export default function AudioTest() {
  const [pasos, setPasos] = useState<Paso[]>([]);
  const [probando, setProbando] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [dur, setDur] = useState<string | null>(null);

  const add = (p: Paso) => setPasos((x) => [...x, p]);

  const probar = async () => {
    setProbando(true);
    setPasos([]);
    setAudioUrl(null);
    setDur(null);

    add({ n: "1", estado: "info", detalle: "Cargando hCaptcha…" });
    const token = await tokenHCaptcha(20000);
    if (!token) {
      add({ n: "1", estado: "error", detalle: "no se pudo obtener el token de hCaptcha" });
      setProbando(false);
      return;
    }
    add({ n: "1", estado: "ok", detalle: "hCaptcha cargado." });
    add({ n: "2", estado: "ok", detalle: "Token obtenido: " + token.slice(0, 30) + "…" });

    add({ n: "3", estado: "info", detalle: "Generando audio con voz Christopher…" });
    const blob = await generaAudioEleven(TEXTO, "es", token);
    if (!blob) {
      add({ n: "3", estado: "error", detalle: "el endpoint no devolvió audio_base64 (¿cambiaron el formato?)" });
      setProbando(false);
      return;
    }
    const url = URL.createObjectURL(blob);
    setAudioUrl(url);
    add({ n: "3", estado: "ok", detalle: `AUDIO GENERADO (${blob.size} bytes). Escúchalo abajo.` });
    setProbando(false);
  };

  return (
    <main className="mx-auto max-w-2xl px-6 py-24">
      <p className="lbl text-ochre">prueba técnica · no indexada</p>
      <h1 className="mt-3 font-sans text-3xl font-medium">¿Funciona el truco de ElevenLabs desde esta web?</h1>
      <p className="mt-4 font-mono text-[13.5px] leading-relaxed text-mute">
        v3.94.5 — ahora se parsea el stream JSON del endpoint (audio_base64), igual que el widget.
      </p>
      <button
        onClick={probar}
        disabled={probando}
        className="mt-6 rounded-full bg-ink px-6 py-3 font-mono text-[13px] text-paper disabled:opacity-50"
      >
        {probando ? "Probando… (hasta 20 s)" : "Probar truco ElevenLabs"}
      </button>

      {pasos.length > 0 && (
        <ul className="mt-8 space-y-3">
          {pasos.map((p, i) => (
            <li key={i} className={`rounded-lg border p-4 font-mono text-[13px] leading-relaxed ${
              p.estado === "ok" ? "border-green-600/40 bg-green-50 text-green-900"
              : p.estado === "error" ? "border-red-600/40 bg-red-50 text-red-900"
              : "border-ink/15 bg-paper text-mute"}`}
            >
              <span className="font-semibold">{p.n}.</span> {p.estado === "ok" ? "✓" : p.estado === "error" ? "✕" : "…"} {p.detalle}
            </li>
          ))}
        </ul>
      )}

      {audioUrl && (
        <div className="mt-6 rounded-xl border border-green-600/40 bg-green-50 p-5">
          <p className="font-sans text-lg font-medium text-green-900">¡FUNCIONA! 🎉</p>
          <audio
            src={audioUrl}
            controls
            className="mt-3 w-full"
            onLoadedMetadata={(e) => {
              const d = (e.target as HTMLAudioElement).duration;
              setDur(isFinite(d) ? d.toFixed(1) + " s" : "¿0 s?");
            }}
          />
          <p className="mt-2 font-mono text-[12.5px] text-green-800">
            Duración: {dur ?? "…"}
          </p>
        </div>
      )}
    </main>
  );
}
