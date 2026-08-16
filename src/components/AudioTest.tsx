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

  // Diagnóstico: magic bytes + intentar decodificar con el navegador
  const diagnostica = async (blob: Blob): Promise<string> => {
    try {
      const buf = await blob.arrayBuffer();
      const bytes = new Uint8Array(buf.slice(0, 24));
      const hex = Array.from(bytes).map((b) => b.toString(16).padStart(2, "0")).join(" ");
      try {
        const Ctx = window.AudioContext || (window as any).webkitAudioContext;
        const ctx = new Ctx();
        const audio = await ctx.decodeAudioData(buf.slice(0));
        const src = ctx.createBufferSource();
        src.buffer = audio;
        src.connect(ctx.destination);
        src.start();
        const dur = audio.duration.toFixed(1);
        add({ n: "4", estado: "ok", detalle: `Decodificado: ${dur} s · ${audio.numberOfChannels} can · ${audio.sampleRate} Hz · magic: ${hex.slice(0, 30)}…` });
        return dur + " s (reproduciendo)";
      } catch (e) {
        add({ n: "4", estado: "error", detalle: `NO decodifica: ${e instanceof Error ? e.message.slice(0, 120) : String(e)} · magic: ${hex.slice(0, 30)}…` });
        return "no decodifica";
      }
    } catch {
      add({ n: "4", estado: "error", detalle: "no pude leer el blob" });
      return "error";
    }
  };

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
    add({ n: "3", estado: "ok", detalle: `AUDIO GENERADO (${blob.size} bytes). Diagnóstico: ${await diagnostica(blob)}` });
    setProbando(false);
  };

  return (
    <main className="mx-auto max-w-2xl px-6 py-24">
      <p className="lbl text-ochre">prueba técnica · no indexada</p>
      <h1 className="mt-3 font-sans text-3xl font-medium">¿Funciona el truco de ElevenLabs desde esta web?</h1>
      <p className="mt-4 font-mono text-[13.5px] leading-relaxed text-mute">
        v3.94.6 — con voice_settings + diagnóstico del formato (magic bytes + decodeAudioData).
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
