"use client";
// ══ elevenClient — el truco de ElevenLabs desde el navegador (v3.94.11) ══
// El endpoint anónimo /stream/with-timestamps/anonymous NO devuelve un MP3:
// devuelve un stream de objetos JSON con `audio_base64`. Se acumulan los
// trozos y se concatena el MP3 real (como hace el widget de la landing).
// v3.94.11: selector de voces (españolas de la biblioteca + las del widget)
// y modelo más avanzado (eleven_v4 → eleven_v3), con indicador de ambos.
export const EL_SITEKEY = "8e58fe8c-1a48-4f94-88ae-8e90b586a192";

// v3.94.19: SOLO eleven_v3 — es el modelo TTS más avanzado de ElevenLabs
// (salió de Alpha el 2 feb 2026; NO existe eleven_v4, por eso daba 401).
// Un solo intento por token (el token hCaptcha es de un solo uso).
export const EL_MODELOS = ["eleven_v3"] as const;

/** Voz por defecto según el idioma del visitante (v3.94.24):
    español/catalán → Tony (peninsular, masculina — la más "Gerard");
    resto → Christopher (la del widget, multilingüe). */
export const EL_VOZ_DEFECTO: Record<string, string> = {
  es: "851ejYcv2BoNPjrkw93G", // Tony — Expressive, Fast and Spontaneous (peninsular)
  ca: "851ejYcv2BoNPjrkw93G", // Tony (habla catalán vía language_code)
  en: "G17SuINrv2H9FC6nvetn", // Christopher
  it: "G17SuINrv2H9FC6nvetn",
  de: "G17SuINrv2H9FC6nvetn",
  fr: "G17SuINrv2H9FC6nvetn",
};

/** Blob → base64 (para subir el MP3 al servidor). */
export function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((res, rej) => {
    const fr = new FileReader();
    fr.onload = () => {
      const data = String(fr.result ?? "");
      res(data.slice(data.indexOf(",") + 1)); // quitar el prefijo data:audio/mpeg;base64,
    };
    fr.onerror = () => rej(new Error("no pude leer el blob"));
    fr.readAsDataURL(blob);
  });
}

/** v3.94.20: Christopher (widget, la que funciona) + voces ESPAÑOLAS de la
    biblioteca (Alberto Rodríguez y Alberto calm storyteller — IDs verificados)
    para probar si el flujo anónimo las acepta. */
export const EL_VOCES: Record<string, string> = {
  "Christopher — británico (widget)": "G17SuINrv2H9FC6nvetn",
  "Alberto Rodríguez — español (lib)": "l1zE9xgNpUTaQCZzpNJa",
  "Tony — español peninsular (lib)": "851ejYcv2BoNPjrkw93G",
  "Cristina — español peninsular (lib)": "dNjJKg63Fr5AXwIdkATa",
  "Raquel — español peninsular (lib)": "1eHrpOW5l98cxiSRjbzJ",
  "Sara Martin — español peninsular (lib)": "gD1IexrzCvsXPHUuT0s3",
  "Kaori — friendly (lib)": "G3EZ8O36A0x9lmeOtr0f",
  "Alberto calm storyteller — español (lib)": "PFT8NrCPtO9yltPvubes",
  "James — husky (widget)": "EkK5I93UQWFDigLMpZcX",
  "Alex — social (widget)": "yl2ZDV1MzN4HbQJbMihG",
  "Jon — support (widget)": "MFZUKuGQUsGJPQjTS4wC",
  "Adam — dark (widget)": "IRHApOXLvnW57QJPQH2P",
};

/** Resuelve el hCaptcha invisible con el sitekey de ElevenLabs.
    Devuelve el token string, o null si falla. */
export async function tokenHCaptcha(timeoutMs = 20000): Promise<string | null> {
  try {
    if (!(window as any).hcaptcha) {
      await new Promise<void>((res, rej) => {
        const s = document.createElement("script");
        s.src = "https://js.hcaptcha.com/1/api.js?render=explicit";
        s.onload = () => res();
        s.onerror = () => rej(new Error("no carga js.hcaptcha.com"));
        document.head.appendChild(s);
      });
      await new Promise((r) => setTimeout(r, 1200));
    }
    const cont = document.createElement("div");
    cont.id = "el-cap-tmp";
    document.body.appendChild(cont);
    const wid = (window as any).hcaptcha.render(cont, { sitekey: EL_SITEKEY, size: "invisible" });
    const tok = await Promise.race([
      (window as any).hcaptcha.execute(wid, { async: true }),
      new Promise((_, rej) => setTimeout(() => rej(new Error("timeout hCaptcha")), timeoutMs)),
    ]);
    cont.remove();
    const token = typeof tok === "string" ? tok : (tok?.response ?? "");
    return token || null;
  } catch {
    return null;
  }
}

/** Genera el audio de ElevenLabs (flujo anónimo) con la voz y el idioma
    dados. Prueba cada modelo (el más avanzado primero).
    Devuelve el Blob MP3, el modelo, la voz y el error real si falla. */
export async function generaAudioEleven(
  texto: string,
  lang: string,
  token: string,
  vozId: string,
): Promise<{ blob: Blob | null; modelo: string | null; voz: string; error?: string }> {
  // Cada modelo con SU token fresco (el token es de un solo uso):
  // v4 primero (el más nuevo); si falla, NUEVO token y v3.
  let tokenActual = token;
  for (const modelo of EL_MODELOS) {
    try {
      const blob = await generaConModelo(texto, lang, tokenActual, vozId, modelo);
      if (blob) return { blob, modelo, voz: vozId };
      return { blob: null, modelo: null, voz: vozId, error: `${modelo}: 200 sin audio` };
    } catch (e) {
      const msg = e instanceof Error ? e.message.slice(0, 120) : String(e);
      // si es el último modelo, devolver el error; si no, pedir token nuevo
      if (modelo === EL_MODELOS[EL_MODELOS.length - 1]) {
        return { blob: null, modelo: null, voz: vozId, error: `${modelo}: ${msg}` };
      }
      tokenActual = (await tokenHCaptcha(20000)) ?? "";
      if (!tokenActual) {
        return { blob: null, modelo: null, voz: vozId, error: `${modelo}: ${msg} · y no pude pedir otro token para ${EL_MODELOS[EL_MODELOS.length - 1]}` };
      }
    }
  }
  return { blob: null, modelo: null, voz: vozId, error: "sin resultado" };
}

async function generaConModelo(texto: string, lang: string, token: string, vozId: string, modelo: string): Promise<Blob | null> {
  const r = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${vozId}/stream/with-timestamps/anonymous`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text: texto.slice(0, 900),
        model_id: modelo,
        voice_settings: { speed: 1 },
        language_code: lang,
        hcaptcha_token: token,
      }),
    },
  );
  if (!r.ok) {
    const det = (await r.text()).slice(0, 300);
    throw new Error(`HTTP ${r.status}: ${det}`);
  }
  // La respuesta es un stream de objetos JSON: acumulamos los audio_base64
  const textoResp = await r.text();
  const trozos: Uint8Array[] = [];
  let buf = "";
  // mismo algoritmo que el widget: acumular hasta "}" y parsear
  for (const ch of textoResp) {
    buf += ch;
    if (ch === "}") {
      try {
        const obj = JSON.parse(buf);
        if (typeof obj.audio_base64 === "string" && obj.audio_base64) {
          trozos.push(Uint8Array.from(atob(obj.audio_base64), (c) => c.charCodeAt(0)));
        }
        buf = "";
      } catch {
        // JSON incompleto o multilínea: seguir acumulando
      }
    }
  }
  if (trozos.length === 0) return null;
  const total = trozos.reduce((a, b) => a + b.length, 0);
  const out = new Uint8Array(total);
  let off = 0;
  for (const t of trozos) { out.set(t, off); off += t.length; }
  return new Blob([out], { type: "audio/mpeg" });
}
