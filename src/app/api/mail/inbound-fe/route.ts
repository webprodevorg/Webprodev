// ══ Webhook de Forward Email → buzón Supabase (v3.94.42/43) ══
// Plan B: la recepción del dominio sale de Amazon SES (donde se perdía)
// y pasa a Forward Email (gratis, con webhook). Este endpoint recibe el
// JSON de mailparser: {html, text, from, subject, messageId, attachments[]}.
// Verificación de origen: PTR inverso de la IP → debe ser mx1/mx2.forwardemail.net.
import { NextRequest, NextResponse } from "next/server";
import { reverse } from "node:dns/promises";
import { insertarRecibidoSeguro, guardarAdjunto } from "@/lib/mailDb";

export const maxDuration = 60;

// Forward Email publica sus IPs (forwardemail.net/ips, copiado 09-09-2026). Si su
// PTR falla algún día, la lista las sigue dejando pasar: el PTR era la ÚNICA puerta
// y un DNS raro en iad/EU habría tirado todo el correo entrante.
const IPES_FE = new Set([
  "104.248.224.170", "138.197.213.185", "149.28.215.223",
  "121.127.44.56", "121.127.44.59", "121.127.44.61", "121.127.44.66", "121.127.44.68",
  "121.127.44.69", "121.127.44.70", "121.127.44.71", "121.127.44.72", "121.127.44.73",
  "121.127.44.75", "121.127.44.86", "121.127.44.92", "121.127.44.99", "121.127.44.103",
]);

async function origenValido(req: NextRequest): Promise<boolean> {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip")?.trim();
  if (!ip) {
    console.warn("[mail] webhook rechazado: sin x-forwarded-for");
    return false;
  }
  if (IPES_FE.has(ip)) return true; // en la lista publicada: ni hace falta el DNS
  try {
    const hosts = await reverse(ip);
    const vale = hosts.some((h) => h.toLowerCase().endsWith("forwardemail.net"));
    if (!vale) console.warn(`[mail] webhook rechazado: PTR de ${ip} = ${hosts.join(",") || "sin PTR"}`);
    return vale;
  } catch (e) {
    // v3.100: antes esto mataba el correo en silencio. Ahora se queda registrado.
    console.error(`[mail] no se pudo resolver el PTR de ${ip}: ${(e as Error).message}`);
    return false;
  }
}

type AdjFE = {
  filename?: string;
  contentType?: string;
  size?: number;
  content?: { type?: string; data?: number[] };
};

export async function POST(req: NextRequest) {
  if (!(await origenValido(req))) {
    return NextResponse.json({ error: "origen inválido" }, { status: 401 });
  }
  const p = await req.json().catch(() => null);
  if (!p) return NextResponse.json({ error: "json inválido" }, { status: 400 });

  const messageId = String(p.messageId ?? `fe-${Date.now()}`);
  const fromObj = p.from?.value?.[0] ?? {};
  const fromEmail: string =
    fromObj.address ??
    String(p.from?.text ?? "")
      .split("<")[1]?.replace(">", "")
      .trim() ??
    "";
  const fromName: string =
    fromObj.name ??
    String(p.from?.text ?? fromEmail).split("<")[0].trim().replace(/^"|"$/g, "") ??
    fromEmail;
  const toEmail: string = Array.isArray(p.recipients)
    ? String(p.recipients[0])
    : String(p.to ?? "hola@webprodev.eu");
  const subject = String(p.subject ?? "(sin asunto)");
  const html = typeof p.html === "string" ? p.html : null;
  const text = typeof p.text === "string" ? p.text : null;
  const recibidoAt = p.date ? new Date(p.date).toISOString() : new Date().toISOString();

  // idempotencia: messageId va a la columna unique resend_email_id
  const fila0 = await insertarRecibidoSeguro({
    resend_email_id: messageId,
    from_email: fromEmail,
    from_name: fromName,
    to_email: toEmail,
    subject,
    message_id: messageId,
    recibido_at: recibidoAt,
    cuerpo_html: html,
    cuerpo_text: text,
  });
  if (!fila0.ok) {
    // 502 a propósito: Forward Email reintenta y MIENTRAS TANTO RETIENE el
    // mensaje. Contestar 200 (lo que hacía antes) era borrar el correo.
    console.error(`[mail] NO GUARDADO (${fromEmail} → ${toEmail} · ${subject.slice(0, 60)}): ${fila0.motivo}`);
    return NextResponse.json({ error: "buzón no disponible", motivo: fila0.motivo.slice(0, 200) }, { status: 502 });
  }
  if (fila0.duplicado) return NextResponse.json({ ok: true, duplicado: true });
  const fila = { id: fila0.id };
  // El cuerpo ya viene en la inserción de arriba (v3.100): antes era una segunda
  // llamada y, si fallaba, el correo quedaba en el buzón sin texto.

  for (const a of (p.attachments ?? []) as AdjFE[]) {
    if (!a?.content?.data?.length) continue;
    if (a.size && a.size > 8 * 1024 * 1024) continue; // límite 8 MB en el buzón
    const buf = Buffer.from(a.content.data);
    await guardarAdjunto({
      message_id: fila.id,
      resend_attachment_id: `fe-${a.filename ?? "adj"}-${a.size ?? buf.length}`,
      filename: a.filename ?? "adjunto",
      content_type: a.contentType ?? "application/octet-stream",
      size: a.size ?? buf.length,
      data: buf.toString("base64"),
    });
  }

  // 200 siempre: si no, Forward Email reintenta el webhook (y retiene el correo)
  return NextResponse.json({ ok: true });
}
