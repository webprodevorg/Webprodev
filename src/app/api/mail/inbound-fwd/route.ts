// ══ Webhook de Forward Email: correo entrante → buzón Supabase (v3.94.42) ══
// Plan B de recepción (auditoría del buzón): el MX de SES se pierde en una
// regla ajena, así que la RECEPCIÓN pasa a Forward Email (free, webhooks).
// El ENVÍO sigue por Resend intacto (send.* no se toca).
// Payload de Forward Email: JSON con {envelope, from, to, subject, text,
// html, attachments:[{filename, contentType, content(base64), size}], ...}.
// El endpoint se protege con un token en la query (?token=MAIL_FWD_TOKEN).
import { NextRequest, NextResponse } from "next/server";
import { insertarRecibido, guardarCuerpo, guardarAdjunto, getMensajePorResendId } from "@/lib/mailDb";

export const maxDuration = 60;

const TOKEN = process.env.MAIL_FWD_TOKEN ?? "";

function nombreDe(raw: string): string {
  if (!raw) return "";
  return raw.includes("<") ? raw.split("<")[0].trim().replace(/^"|"$/g, "") : raw.split("@")[0];
}
function emailDe(raw: string): string {
  if (!raw) return "";
  return raw.includes("<") ? raw.split("<")[1].replace(">", "").trim() : raw.trim();
}

export async function POST(req: NextRequest) {
  const t = req.nextUrl.searchParams.get("token");
  if (!TOKEN || t !== TOKEN) return NextResponse.json({ error: "no" }, { status: 401 });

  const b = await req.json().catch(() => null);
  if (!b) return NextResponse.json({ error: "bad json" }, { status: 400 });

  const toRaw = Array.isArray(b.to) ? b.to[0] : String(b.to ?? "hola@webprodev.eu");
  const fromRaw = String(b.from ?? "");
  const subject = String(b.subject ?? "(sin asunto)");
  const emailId = String(b.messageId ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`);

  const fila = await insertarRecibido({
    resend_email_id: emailId, // usamos la columna existente para el id único (el messageId)
    from_email: emailDe(fromRaw),
    from_name: nombreDe(fromRaw),
    to_email: toRaw,
    subject,
    message_id: emailId,
    recibido_at: b.date ? new Date(b.date).toISOString() : new Date().toISOString(),
  });

  if (!fila) return NextResponse.json({ ok: true }); // duplicado

  await guardarCuerpo(fila.id, b.html ?? null, b.text ?? null);

  for (const a of Array.isArray(b.attachments) ? b.attachments : []) {
    if (!a?.filename || !a?.content) continue;
    const buf = Buffer.from(String(a.content), "base64");
    if (buf.length > 6 * 1024 * 1024) continue;
    await guardarAdjunto({
      message_id: fila.id,
      resend_attachment_id: String(a.filename),
      filename: String(a.filename),
      content_type: String(a.contentType ?? "application/octet-stream"),
      size: a.size ?? buf.length,
      data: buf.toString("base64"),
    });
  }

  // Nota: la copia a Gmail la hace el propio Forward Email (alias hola@ → Gmail).
  return NextResponse.json({ ok: true });
}
