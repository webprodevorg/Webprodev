// ══ TTS — sintetiza el audio del plan (v3.94, orden de Gerard) ════════
// Edge TTS (Microsoft, gratuito, sin clave) genera la nota de voz en el
// servidor. La voz por idioma es masculina donde existe (la nota es de
// Gerard); se puede sobrescribir con TTS_VOICE_ES / TTS_VOICE_CA / ...
import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";

const VOCES: Record<string, string> = {
  es: "es-ES-AlvaroNeural",
  ca: "ca-ES-EnricNeural",
  en: "en-US-ChristopherNeural",
  it: "it-IT-DiegoNeural",
  de: "de-DE-ConradNeural",
  fr: "fr-FR-HenriNeural",
};

function vozPara(lang: string): string {
  const override = process.env[`TTS_VOICE_${lang.toUpperCase()}`];
  return override ?? VOCES[lang] ?? VOCES.es;
}

/** Sintetiza `texto` a MP3. null si falla (la web sigue viva igual). */
export async function sintetiza(texto: string, lang = "es"): Promise<Buffer | null> {
  if (process.env.TTS_ON === "false") return null;
  try {
    const tts = new MsEdgeTTS();
    await tts.setMetadata(vozPara(lang), OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
    const { audioStream } = await tts.toStream(texto.slice(0, 900));
    const chunks: Buffer[] = [];
    for await (const c of audioStream) chunks.push(Buffer.from(c as Buffer));
    const buf = Buffer.concat(chunks);
    return buf.length > 2000 ? buf : null;
  } catch (e) {
    console.warn("[tts] fallo:", e instanceof Error ? e.message.slice(0, 120) : e);
    return null;
  }
}
