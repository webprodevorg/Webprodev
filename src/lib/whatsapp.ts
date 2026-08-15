// ══ WhatsApp Cloud API (Meta) — envío del plan hablado (v3.92, Gerard) ══
// Flujo «sin sorpresa, todo automático»:
//   1. El visitante rellena el formulario (correo + teléfono + consentimiento).
//   2. El correo del plan sale automático (lo garantizado).
//   3. En la pantalla de resultado, un enlace wa.me con mensaje pre-escrito:
//      el visitante pica y envía (1 toque) → eso abre la ventana de 24h.
//   4. El webhook (/api/wa/webhook) recibe su mensaje, busca el lead por
//      teléfono y responde automáticamente: el AUDIO del plan si existe
//      (guardado en wa_audio) o el RESUMEN en texto (wa_resumen) si no.
//   5. El remitente es SIEMPRE el número de negocio de Gerard. No existe
//      spoofing en WhatsApp; el destinatario es el teléfono del visitante.
// Coste: conversación de servicio iniciada por el cliente → gratis hasta el
// 30/09/2026 (1.000/mes); desde el 1/10/2026 Meta cobra ~0,02 € por
// conversación. Ver env vars en .env.local.example.
const GRAPH = "https://graph.facebook.com/v21.0";
const PHONE_ID = process.env.WHATSAPP_PHONE_ID ?? "";
const TOKEN = process.env.WHATSAPP_TOKEN ?? "";
export const WA_NEGOCIO = process.env.WHATSAPP_NEGOCIO ?? "34674979752";

export function waConfigurado(): boolean {
  return !!PHONE_ID && !!TOKEN;
}

/** Normaliza el teléfono a E.164 para la API de Meta:
    "+34 600 00 00 00" → "+34600000000"; "600 00 00 00" → "+34600000000"
    (asume España si son 9 dígitos); "0034..." → "+34...". null si no vale. */
export function waNormalizaTelefono(tel: string): string | null {
  let t = String(tel ?? "").replace(/[^\d+]/g, "");
  if (!t) return null;
  if (t.startsWith("00")) t = "+" + t.slice(2);
  else if (!t.startsWith("+")) {
    // sin prefijo: asumimos España (9 dígitos móvil/fijo)
    if (/^\d{9}$/.test(t)) t = "+34" + t;
    else return null;
  }
  const d = t.slice(1);
  if (!/^\d{8,15}$/.test(d)) return null;
  return "+" + d;
}

/** Sube el MP3 a los servidores de Meta y devuelve el media id. */
export async function waSubirMedia(buffer: Buffer, mime = "audio/mpeg"): Promise<string | null> {
  if (!waConfigurado()) return null;
  try {
    const form = new FormData();
    form.append("messaging_product", "whatsapp");
    form.append("type", mime);
    form.append("file", new Blob([new Uint8Array(buffer)], { type: mime }), "plan.mp3");
    const r = await fetch(`${GRAPH}/${PHONE_ID}/media`, {
      method: "POST",
      headers: { Authorization: `Bearer ${TOKEN}` },
      body: form,
      signal: AbortSignal.timeout(20_000),
      cache: "no-store",
    });
    if (!r.ok) {
      console.warn(`[wa] media HTTP ${r.status}: ${(await r.text()).slice(0, 200)}`);
      return null;
    }
    const j = (await r.json()) as { id?: string };
    return j?.id ?? null;
  } catch (e) {
    console.warn("[wa] subir media fallo:", e instanceof Error ? e.message.slice(0, 120) : e);
    return null;
  }
}

/** Envía un mensaje de audio (nota de voz) al teléfono (E.164). */
export async function waEnviarAudio(telefono: string, buffer: Buffer): Promise<{ ok: boolean; error?: string }> {
  if (!waConfigurado()) return { ok: false, error: "WhatsApp no configurado" };
  const id = await waSubirMedia(buffer);
  if (!id) return { ok: false, error: "no se pudo subir el media a Meta" };
  return waMensaje(telefono, { type: "audio", audio: { id } });
}

/** Envía un texto plano (plan resumido cuando no hay audio). */
export async function waEnviarTexto(telefono: string, texto: string): Promise<{ ok: boolean; error?: string }> {
  if (!waConfigurado()) return { ok: false, error: "WhatsApp no configurado" };
  return waMensaje(telefono, { type: "text", text: { preview_url: false, body: texto.slice(0, 1000) } });
}

async function waMensaje(telefono: string, payload: Record<string, unknown>): Promise<{ ok: boolean; error?: string }> {
  try {
    const r = await fetch(`${GRAPH}/${PHONE_ID}/messages`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${TOKEN}` },
      body: JSON.stringify({ messaging_product: "whatsapp", recipient_type: "individual", to: telefono, ...payload }),
      signal: AbortSignal.timeout(20_000),
      cache: "no-store",
    });
    if (!r.ok) {
      const det = (await r.text()).slice(0, 250);
      console.warn(`[wa] envío HTTP ${r.status}: ${det}`);
      return { ok: false, error: `HTTP ${r.status}: ${det}` };
    }
    return { ok: true };
  } catch (e) {
    console.warn("[wa] envío fallo:", e instanceof Error ? e.message.slice(0, 120) : e);
    return { ok: false, error: e instanceof Error ? e.message.slice(0, 120) : "red" };
  }
}

/** Enlace wa.me con mensaje pre-escrito (el «peaje» de 1 toque que abre la
    ventana de 24h y hace el envío del audio GRATIS). */
export function waEnlace(texto: string): string {
  return `https://wa.me/${WA_NEGOCIO}?text=${encodeURIComponent(texto)}`;
}
