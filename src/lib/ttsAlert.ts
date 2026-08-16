// ══ ttsAlert — aviso por correo si la voz falla (v3.94.2, Gerard) ══════
// Regla: se avisa a GERARD_EMAIL cuando el sintetizador falla (método
// caído, red, o que quiten el endpoint anónimo de ElevenLabs). Máximo 1
// aviso cada 6 h para no spamear; los fallos consecutivos se cuentan.
import { enviarCorreoHtml } from "./email";

const GERARD = process.env.GERARD_EMAIL ?? "webprodev.eu@gmail.com";
const MIN_ENTRE_AVISOS = 6 * 3600_000; // 6 horas

let ultimoAviso = 0;
let fallosDesdeUltimoAviso = 0;

/** Cuenta el fallo y, si toca, manda el correo de alerta. */
export async function avisaFalloTTS(contexto: string, detalle: string): Promise<void> {
  fallosDesdeUltimoAviso += 1;
  const ahora = Date.now();
  // primer fallo o ya pasaron 6 h desde el último aviso → avisar
  if (ultimoAviso !== 0 && ahora - ultimoAviso < MIN_ENTRE_AVISOS) return;
  ultimoAviso = ahora;
  const n = fallosDesdeUltimoAviso;
  fallosDesdeUltimoAviso = 0;

  const asunto = `⚠️ ALERTA VOZ — ${contexto}`;
  const texto = [
    `El sintetizador de voz ha fallado (${n} fallo${n === 1 ? "" : "s"} desde el último aviso).`,
    "",
    `Contexto: ${contexto}`,
    `Detalle: ${detalle}`,
    `Hora: ${new Date().toLocaleString("es-ES", { timeZone: "Europe/Madrid" })}`,
    "",
    "Qué significa: el audio del plan NO se está generando. Puede ser que hayan",
    "quitado o cambiado el método (Edge TTS / ElevenLabs), un fallo de red, o un",
    "cambio en el endpoint. El correo del plan al cliente sigue funcionando; solo",
    "falta el MP3 para que lo reenvíes por WhatsApp.",
    "",
    "— WebProDev (automatización de alertas)",
  ].join("\n");
  try {
    const r = await enviarCorreoHtml(GERARD, asunto, "", texto);
    if (!r.ok) console.warn("[ttsAlert] envío del aviso fallido:", r.error);
  } catch (e) {
    console.warn("[ttsAlert] fallo al enviar el aviso:", e instanceof Error ? e.message.slice(0, 120) : e);
  }
}

/** Reinicia el estado (útil en pruebas). */
export function _resetTTSAlert(): void {
  ultimoAviso = 0;
  fallosDesdeUltimoAviso = 0;
}
