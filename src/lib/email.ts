// ══ Resend — correo del taller (v3.66, orden de Gerard) ════════════════
// Envío de los informes y del correo personalizado semanal. Clave SOLO en
// servidor. El remitente por defecto es el de pruebas de Resend: para
// enviar de verdad desde tu dominio hay que verificarlo en resend.com y
// poner RESEND_FROM="WebProDev <hola@webprodev.eu>".
const RESEND_KEY = process.env.RESEND_API_KEY ?? "";
// v3.66.1: default = el dominio verificado (webprodev.eu está verificado en
// Resend desde el 13-ago-2026). El onboarding@resend.dev solo envía al
// correo de la cuenta y daba 403 en el cron (medido en producción).
export const RESEND_FROM =
  process.env.RESEND_FROM ?? "WebProDev <hola@webprodev.eu>";

export async function enviarCorreo(to: string, subject: string, text: string): Promise<boolean> {
  return enviarCorreoHtml(to, subject, "", text);
}

/** Envío con cuerpo HTML (visual) + texto plano. v3.67: el plan de la
    calculadora llega bonito (HTML) y legible (texto) a la vez. */
export async function enviarCorreoHtml(to: string, subject: string, html: string, text: string): Promise<boolean> {
  if (!RESEND_KEY) return false;
  try {
    const body: Record<string, unknown> = { from: RESEND_FROM, to: [to], subject, text };
    if (html.trim()) body.html = html;
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${RESEND_KEY}` },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(15_000),
      cache: "no-store",
    });
    if (!r.ok) {
      console.warn(`[resend] HTTP ${r.status}: ${(await r.text()).slice(0, 200)}`);
      return false;
    }
    return true;
  } catch (e) {
    console.warn("[resend] fallo:", e instanceof Error ? e.message.slice(0, 120) : e);
    return false;
  }
}
