// ══ Webhook de Forward Email → buzón Supabase (v3.94.42) ══
// Forward Email (plan free) manda el correo COMPLETO por webhook:
// JSON con html, text, from, recipients, messageId, attachments (Buffer).
// Verificación de origen: session.mta debe ser de forwardemail.net.
// La copia a Gmail la hace el propio Forward Email vía el TXT
// "forward-email=webprodev.eu@gmail.com" — aquí solo guardamos en el buzón.
import { createHash } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { insertarRecibido, guardarCuerpo, guardarAdjunto, getMensajePorResendId } from "@/lib/mailDb";

export const maxDuration = 60;

export async function POST(req: NextRequest) {
  const payload = await req.json().catch(() => null);
  if (!payload) return NextResponse.json({ error: "bad json" }, { status: 400 });

  // verificación ligera de origen (session.mta lo pone el servidor de Forward Email)
  const mta = String(payload.session?.mta ?? "");
  if (!mta.includes("forwardemail.net")) {
    return NextResponse.json({ error: "origen" }, { status: 403 });
  }

  const fromObj = payload.from?.value?.[0] ?? {};
  const fromEmail = String(fromObj.address ?? "");
  const fromName = String(fromObj.name ?? "");
  const tos: string[] = Array.isArray(payload.recipients) ? payload.recipients.map(String) : [];
  const toEmail = tos[0] ?? "hola@webprodev.eu";
  const subject = String(payload.subject ?? "(sin asunto)");
  const messageId = String(payload.messageId ?? "");
  const html = payload.html ? String(payload.html) : null;
  const text = payload.text ? String(payload.text) : null;
  const fecha = payload.date ? new Date(payload.date).toISOString() : new Date().toISOString();

  // id local estable (idempotencia: mismo messageId+destino+fecha → misma fila)
  const localId = createHash("sha256").update(`${messageId}|${toEmail}|${fecha}`).digest("hex").slice(0, 32);

  const existe = await getMensajePorResendId(localId);
  if (existe) return NextResponse.json({ ok: true, duplicado: true });

  const fila = await insertarRecibido({
    resend_email_id: localId,
    from_email: fromEmail,
    from_name: fromName,
    to_email: toEmail,
    subject,
    message_id: messageId,
    recibido_at: fecha,
  });
  if (!fila) return NextResponse.json({ ok: true, duplicado: true });

  await guardarCuerpo(fila.id, html, text);

  // adjuntos: content = { type: "Buffer", data: [números] }
  const adjuntos = Array.isArray(payload.attachments) ? payload.attachments : [];
  for (const a of adjuntos) {
    const nombre = String(a.filename ?? `adjunto-${Date.now()}`);
    const ct = String(a.contentType ?? "application/octet-stream");
    const data = Array.isArray(a.content?.data) ? a.content.data : [];
    const buf = Buffer.from(data);
    if (buf.length === 0) continue;
    if (buf.length > 5 * 1024 * 1024) continue; // límite del buzón; el original va a Gmail
    await guardarAdjunto({
      message_id: fila.id,
      resend_attachment_id: `fa-${Date.now()}-${nombre}`,
      filename: nombre,
      content_type: ct,
      size: buf.length,
      data: buf.toString("base64"),
    });
  }

  return NextResponse.json({ ok: true });
}
