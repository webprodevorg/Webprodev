"use client";
// Prueba del "truco ElevenLabs" desde webprodev.eu (v3.94.8)
// El <audio> nativo con blob daba 0 s; la reproducción fiable es Web Audio
// API (decodeAudioData → bufferSource), que ya decodifica el MP3 (ID3, 48kHz).
import { useRef, useState } from "react";
import { tokenHCaptcha, generaAudioEleven, EL_VOCES } from "@/lib/elevenClient";

const TEXTO_TAGS =
  "Hola Marta, soy Gerard, de WebProDev. [clears throat] Mmm… he visto lo que has calculado… y te he preparado el plan C1. Te lo he dejado explicado con calma en tu correo. Mira… si te encaja, escríbeme y lo cerramos sin compromiso.";
const TEXTO_LIMPIO = TEXTO_TAGS.replace(/\[[a-z][a-z ]*\]/gi, " ").replace(/\s{2,}/g, " ").trim();

type Paso = { n: string; estado: "ok" | "error" | "info"; detalle: string };

export default function AudioTest() {
  const [pasos, setPasos] = useState<Paso[]>([]);
  const [probando, setProbando] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [buffer, setBuffer] = useState<AudioBuffer | null>(null);
  const [dur, setDur] = useState<string | null>(null);
  const [reproduciendo, setReproduciendo] = useState(false);
  const [vozSel, setVozSel] = useState<string>(Object.keys(EL_VOCES)[0]);
  const [conTags, setConTags] = useState(true);
  const ctxRef = useRef<AudioContext | null>(null);
  const srcRef = useRef<AudioBufferSourceNode | null>(null);

  const add = (p: Paso) => setPasos((x) => [...x, p]);

  const reproducir = () => {
    if (!buffer) return;
    if (!ctxRef.current) ctxRef.current = new AudioContext();
    if (srcRef.current) { try { srcRef.current.stop(); } catch {} srcRef.current.disconnect(); }
    const src = ctxRef.current.createBufferSource();
    src.buffer = buffer;
    src.connect(ctxRef.current.destination);
    src.onended = () => { setReproduciendo(false); srcRef.current = null; };
    src.start();
    srcRef.current = src;
    setReproduciendo(true);
  };

  const detener = () => {
    if (srcRef.current) { try { srcRef.current.stop(); } catch {} srcRef.current.disconnect(); srcRef.current = null; }
    setReproduciendo(false);
  };

  const probar = async () => {
    setProbando(true);
    setPasos([]);
    setAudioUrl(null);
    setBuffer(null);
    setDur(null);
    detener();

    add({ n: "1", estado: "info", detalle: "Cargando hCaptcha…" });
    const token = await tokenHCaptcha(20000);
    if (!token) {
      add({ n: "1", estado: "error", detalle: "no se pudo obtener el token de hCaptcha" });
      setProbando(false);
      return;
    }
    add({ n: "1", estado: "ok", detalle: "hCaptcha cargado." });
    add({ n: "2", estado: "ok", detalle: "Token obtenido: " + token.slice(0, 30) + "…" });

    add({ n: "3", estado: "info", detalle: `Generando audio con voz: ${vozSel}…` });
    const TEXTO = conTags ? TEXTO_TAGS : TEXTO_LIMPIO;
    const { blob, modelo, voz, error } = await generaAudioEleven(TEXTO, "es", token, EL_VOCES[vozSel]);
    if (!blob) {
      add({ n: "3", estado: "error", detalle: `FALLO: ${error ?? "sin detalle"}` });
      setProbando(false);
      return;
    }
    const url = URL.createObjectURL(blob);
    setAudioUrl(url);

    // decodificar con Web Audio API (la vía fiable)
    try {
      const Ctx = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = ctxRef.current ?? new Ctx();
      ctxRef.current = ctx;
      const ab = await blob.arrayBuffer();
      const bytes = new Uint8Array(ab.slice(0, 24));
      const hex = Array.from(bytes).map((b) => b.toString(16).padStart(2, "0")).join(" ");
      const audio = await ctx.decodeAudioData(ab.slice(0));
      setBuffer(audio);
      const d = audio.duration.toFixed(1);
      setDur(d + " s");
      add({ n: "3", estado: "ok", detalle: `AUDIO GENERADO · voz: ${vozSel} · modelo: ${modelo ?? "?"} · ${d} s · ${audio.sampleRate} Hz` });
      add({ n: "4", estado: "ok", detalle: "Listo: pulsa Reproducir o Descargar." });
    } catch (e) {
      add({ n: "3", estado: "error", detalle: "el navegador no decodificó el MP3: " + (e instanceof Error ? e.message.slice(0, 120) : String(e)) });
    }
    setProbando(false);
  };

  return (
    <main className="mx-auto max-w-2xl px-6 py-24">
      <p className="lbl text-ochre">prueba técnica · no indexada</p>
      <h1 className="mt-3 font-sans text-3xl font-medium">¿Funciona el truco de ElevenLabs desde esta web?</h1>
      <p className="mt-4 font-mono text-[13.5px] leading-relaxed text-mute">
        v3.94.22 — voces españolas de biblioteca + muletillas humanas (mmm, ehem, mira…).
      </p>
      <label className="mt-6 block font-mono text-[13px] text-mute">Voz:
        <select
          value={vozSel}
          onChange={(e) => setVozSel(e.target.value)}
          className="mt-1 block w-full max-w-md rounded-lg border border-ink/30 bg-paper px-3 py-2 font-sans text-sm text-ink"
        >
          {Object.keys(EL_VOCES).map((v) => (
            <option key={v} value={v}>{v}</option>
          ))}
        </select>
      </label>
      <label className="mt-4 flex items-center gap-2 font-mono text-[13px] text-mute">
        <input type="checkbox" checked={conTags} onChange={(e) => setConTags(e.target.checked)} className="h-4 w-4" />
        Audio tags de v3 ([smiles], [chuckles]…)
      </label>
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

      {buffer && (
        <div className="mt-6 rounded-xl border border-green-600/40 bg-green-50 p-5">
          <p className="font-sans text-lg font-medium text-green-900">¡FUNCIONA! 🎉</p>
          <p className="mt-1 font-mono text-[12.5px] text-green-800">Duración: {dur}</p>
          <div className="mt-3 flex flex-wrap gap-3">
            <button
              onClick={reproduciendo ? detener : reproducir}
              className="rounded-full bg-green-700 px-5 py-2.5 font-mono text-[13px] text-white"
            >
              {reproduciendo ? "■ Detener" : "▶ Reproducir"}
            </button>
            {audioUrl && (
              <a
                href={audioUrl}
                download="audio-elevenlabs.mp3"
                className="rounded-full border border-green-700 px-5 py-2.5 font-mono text-[13px] text-green-800"
              >
                ⬇ Descargar MP3
              </a>
            )}
          </div>
          <p className="mt-3 font-mono text-[12.5px] text-green-800">
            Descarga el MP3 y pruébalo en WhatsApp: si suena ahí, el pipeline está listo.
          </p>
        </div>
      )}
    </main>
  );
}
