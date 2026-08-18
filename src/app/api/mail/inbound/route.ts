// ══ Webhook de Resend: email.received → buzón Supabase + copia a Gmail (v3.94.40) ══
// Verificación de firma svix manual (sin dependencia): el body se firma
// con HMAC-SHA256 del secret (base64). Si el secret no está configurado,
// rechazamos todo (seguro por defecto).
import { createHmac, timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { insertarRecibido, getMensajePorResendId, guardarCuerpo, guardarAdjunto, listarAdjuntosPendientes } from "@/lib/mailDb";
import { getEmailResend, listarAdjuntosResend, descargarAdjuntoResend, reenviarCopia } from "@/lib/mailResend";

export const maxDuration = 60;

const SECRET = process.env.RESEND_WEBHOOK_SECRET ?? "";
const GERARD = process.env.GERARD_EMAIL ?? "webprodev.eu@gmail.com";

function firmaOk(raw: string, id: string, ts: string, sig: string): boolean {
  if (!SECRET || !sig.startsWith("v1,")) return false;
  // svix: la clave HMAC es el secret TAL CUAL (string "whsec_…"), sin
  // base64-decode. (v3.94.41: corregido — antes hacía Buffer.from(secret,"base64").)
  const esperado = createHmac("sha256", SECRET).update(`${id}.${ts}.${raw}`).digest("base64");
  const a = Buffer.from(sig.slice(3), "utf8");
  const b = Buffer.from(esperado, "utf8");
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function POST(req: NextRequest) {
  const raw = await req.text();
  const id = req.headers.get("svix-id") ?? "";
  const ts = req.headers.get("svix-timestamp") ?? "";
  const sig = req.headers.get("svix-signature") ?? "";
  if (!firmaOk(raw, id, ts, sig)) {
    return NextResponse.json({ error: "firma inválida" }, { status: 401 });
  }
  const evt = JSON.parse(raw);
  if (evt.type !== "email.received") return NextResponse.json({ ok: true });

  const d = evt.data ?? {};
  const emailId: string = d.email_id;
  const asunto = String(d.subject ?? "(sin asunto)");
  const fromRaw = String(d.from ?? "");
  const fromName = fromRaw.includes("<") ? fromRaw.split("<")[0].trim().replace(/^"|"$/g, "") : fromRaw;
  const fromEmail = fromRaw.includes("<") ? fromRaw.split("<")[1].replace(">", "").trim() : fromRaw;
  const toRaw = Array.isArray(d.to) ? d.to[0] : String(d.to ?? "hola@webprodev.eu");

  // 1) fila ligera (idempotente)
  const fila = await insertarRecibido({
    resend_email_id: emailId,
    from_email: fromEmail,
    from_name: fromName,
    to_email: toRaw,
    subject: asunto,
    message_id: d.message_id ? String(d.message_id) : undefined,
    recibido_at: d.created_at ?? new Date().toISOString(),
  });

  // 2) copia de seguridad a Gmail (nunca perder un lead aunque falle el resto)
  await reenviarCopia(emailId, [GERARD]).catch(() => {});

  if (!fila) return NextResponse.json({ ok: true }); // duplicado

  // 3) cuerpo bajo demanda se baja al abrir el mensaje; aquí solo metadata
  return NextResponse.json({ ok: true });
}

/** GET auxiliar (poco usado): fuerza la descarga del cuerpo+adjuntos de un mensaje. */
export async function GET(req: NextRequest) {
  const emailId = req.nextUrl.searchParams.get("id");
  if (!emailId || !SECRET) return NextResponse.json({ error: "bad" }, { status: 400 });
  const em = await getEmailResend(emailId);
  if (!em) return NextResponse.json({ error: "no email" }, { status: 404 });

  const fila = await getMensajePorResendId(emailId);
  if (!fila) return NextResponse.json({ error: "no fila" }, { status: 404 });
  await guardarCuerpo(fila.id, em.html, em.text);

  const adjResend = await listarAdjuntosResend(emailId);
  const pendientes = await listarAdjuntosPendientes(fila.id);
  for (const a of adjResend ?? []) {
    if (pendientes.some((p) => p.resend_attachment_id === a.id)) continue;
    const buf = await descargarAdjuntoResend(emailId, a.id);
    if (buf) await guardarAdjunto({
      message_id: fila.id, resend_attachment_id: a.id,
      filename: a.filename, content_type: a.content_type, size: a.size,
      data: buf.toString("base64"),
    });
  }
  return NextResponse.json({ ok: true });
}
