"use client";
// ══ elevenClient — el truco de ElevenLabs desde el navegador (v3.94.5) ══
// El endpoint anónimo /stream/with-timestamps/anonymous NO devuelve un MP3:
// devuelve un stream de objetos JSON, cada uno con `audio_base64` (y
// timestamps). Se acumulan los trozos y se concatena el MP3 real (así lo
// hace el widget de la landing — replicado aquí).
export const EL_SITEKEY = "8e58fe8c-1a48-4f94-88ae-8e90b586a192";
export const EL_VOZ = "G17SuINrv2H9FC6nvetn"; // Christopher (British Storyteller)
// v3.94.9: el modelo MÁS avanzado primero (eleven_v4), fallback a eleven_v3
export const EL_MODELOS = ["eleven_v4", "eleven_v3"] as const;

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

/** Genera el audio de ElevenLabs (flujo anónimo) a partir de un token.
    Prueba cada modelo de EL_MODELOS (el más avanzado primero).
    Devuelve el Blob MP3 y QUÉ modelo lo generó (o null/null si fallan todos). */
export async function generaAudioEleven(texto: string, lang: string, token: string): Promise<{ blob: Blob | null; modelo: string | null }> {
  for (const modelo of EL_MODELOS) {
    try {
      const blob = await generaConModelo(texto, lang, token, modelo);
      if (blob) return { blob, modelo };
    } catch {
      // probar el siguiente modelo
    }
  }
  return { blob: null, modelo: null };
}

async function generaConModelo(texto: string, lang: string, token: string, modelo: string): Promise<Blob | null> {
  const r = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${EL_VOZ}/stream/with-timestamps/anonymous`,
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
