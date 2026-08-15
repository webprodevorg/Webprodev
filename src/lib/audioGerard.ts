// ══ audioGerard — el audio y la ficha del lead a tu correo (v3.94) ════
// Flujo decidido por Gerard: el visitante rellena el formulario → el
// servidor genera el guion y la nota de voz → TE LLEGA a ti un correo con
// el MP3 adjunto + la ficha completa del lead (nombre, teléfono, email,
// respuestas, plan, precio y el enlace wa.me pre-escrito). Tú lo descargas
// y lo reenvías por WhatsApp a mano: el mensaje sale de tu número, de
// verdad. Cero APIs de Meta, cero riesgo de ban, cero captchas.
import { enviarCorreoHtml } from "./email";
import type { Lang } from "./i18n";

export const GERARD_EMAIL = process.env.GERARD_EMAIL ?? "webprodev.eu@gmail.com";

/** Normaliza a E.164 para wa.me (asume España si son 9 dígitos). */
function telE164(tel: string): string {
  let t = String(tel ?? "").replace(/[^\d+]/g, "");
  if (t.startsWith("00")) t = "+" + t.slice(2);
  else if (!t.startsWith("+")) {
    if (/^\d{9}$/.test(t)) t = "+34" + t;
    else return tel.replace(/\s+/g, "");
  }
  const d = t.slice(1);
  return /^\d{8,15}$/.test(d) ? "+" + d : tel.replace(/\s+/g, "");
}

function ficha(
  datos: {
    origen: string; nombre: string; email: string; telefono: string; lang: string;
    respuestas?: string[]; mensajeLibre?: string; plan?: string; precio?: string;
    dominio?: string; score?: number; resumen?: string | null;
  },
): string {
  const l: string[] = [];
  l.push(`NUEVO AUDIO PARA ENVIAR — ${new Date().toLocaleString("es-ES", { timeZone: "Europe/Madrid" })}`);
  l.push("");
  l.push(`· Origen: ${datos.origen}`);
  if (datos.nombre) l.push(`· Nombre: ${datos.nombre}`);
  l.push(`· Teléfono: ${datos.telefono}`);
  l.push(`· Email: ${datos.email}`);
  l.push(`· Idioma: ${datos.lang}`);
  if (datos.dominio) l.push(`· Web analizada: ${datos.dominio}`);
  if (datos.score !== undefined) l.push(`· Nota: ${datos.score}/100`);
  if (datos.plan) l.push(`· Plan: ${datos.plan}`);
  if (datos.precio) l.push(`· Precio: ${datos.precio}`);
  if (datos.respuestas?.length) l.push(`· Respuestas: ${datos.respuestas.join(" · ")}`);
  if (datos.mensajeLibre) l.push(`· Mensaje libre: «${datos.mensajeLibre}»`);
  if (datos.resumen) l.push(`· Resumen IA: ${datos.resumen.slice(0, 300)}`);
  l.push("");
  l.push(`Para enviarle el audio por WhatsApp:`);
  l.push(`  https://wa.me/${telE164(datos.telefono)}`);
  l.push("");
  l.push(`1) Descarga el MP3 adjunto.`);
  l.push(`2) Abre el enlace de arriba (o el número ${datos.telefono}) en WhatsApp.`);
  l.push(`3) Reenvía el audio. El cliente cree que lo has grabado tú — porque es verdad.`);
  l.push("");
  l.push("— WebProDev (automatización)");
  return l.join("\n");
}

/** Envía a Gerard el audio + ficha. Devuelve true si Resend lo aceptó. */
export async function avisaGerardAudio(
  datos: {
    origen: string; nombre: string; email: string; telefono: string; lang: Lang;
    respuestas?: string[]; mensajeLibre?: string; plan?: string; precio?: string;
    dominio?: string; score?: number; resumen?: string | null;
  },
  audio: Buffer,
  guion: string,
): Promise<boolean> {
  try {
    const asunto = `🎤 Audio ${datos.origen === "calculadora" ? "plan" : "diagnóstico"} · ${datos.nombre || "sin nombre"} · ${datos.telefono}`;
    const texto = ficha(datos) + `\n\nGUION DEL AUDIO:\n«${guion}»`;
    const r = await enviarCorreoHtml(
      GERARD_EMAIL,
      asunto,
      "",
      texto,
      undefined,
      [{ content: audio.toString("base64"), filename: `audio-${datos.nombre || "lead"}-${Date.now()}.mp3` }],
    );
    if (!r.ok) console.warn("[audioGerard] envío fallido:", r.error);
    return r.ok;
  } catch (e) {
    console.warn("[audioGerard] fallo:", e instanceof Error ? e.message.slice(0, 120) : e);
    return false;
  }
}
