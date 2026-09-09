// ══ Alias del webhook de Forward Email (v3.94.42b) ══
// Algunas configuraciones apuntan aquí; el manejo real vive en
// /api/mail/inbound (dual FE+Resend). Este alias reutiliza la misma lógica.
import { NextRequest, NextResponse } from "next/server";
import { insertarRecibidoSeguro, guardarCuerpo, guardarAdjunto } from "@/lib/mailDb";

const FE_KEY = process.env.MAIL_WEBHOOK_KEY ?? "";

function desglosaFrom(fromRaw: string): { name: string; email: string } {
  if (fromRaw.includes("<")) {
    const name = fromRaw.split("<")[0].trim().replace(/^"|"$/g, "") || fromRaw;
    const email = fromRaw.split("<")[1].replace(">", "").trim();
    return { name, email };
  }
  return { name: fromRaw, email: fromRaw };
}

export async function POST(req: NextRequest) {
  if (req.nextUrl.searchParams.get("key") !== FE_KEY || !FE_KEY) {
    return NextResponse.json({ error: "no autorizado" }, { status: 401 });
  }
  const ct = req.headers.get("content-type") ?? "";
  let d: Record<string, unknown>;
  if (ct.includes("application/json")) {
    d = await req.json();
  } else {
    const sp = new URLSearchParams(await req.text());
    d = Object.fromEntries(sp.entries());
  }
  if (!d || !d.from || !d.to) return NextResponse.json({ error: "bad" }, { status: 400 });

  const emailId = String(d.id ?? `fe-${Date.now()}`);
  const { name, email } = desglosaFrom(String(d.from));
  const toRaw = Array.isArray(d.to) ? d.to[0] : String(d.to ?? "hola@webprodev.eu");
  const subject = String(d.subject ?? "(sin asunto)");
  const html = typeof d.html === "string" && d.html ? d.html : null;
  const text = typeof d.text === "string" && d.text ? d.text : null;
  let messageId: string | null = null;
  if (typeof d.headers === "string") {
    try {
      const h = JSON.parse(d.headers);
      messageId = h?.["message-id"] ?? h?.messageId ?? null;
    } catch { /* ok */ }
  }

  const fila0 = await insertarRecibidoSeguro({
    resend_email_id: emailId,
    from_email: email,
    from_name: name,
    to_email: toRaw,
    subject,
    message_id: messageId ?? undefined,
    recibido_at: new Date().toISOString(),
  });
  if (!fila0.ok) {
    console.error(`[mail] NO GUARDADO (fwd · ${subject.slice(0, 60)}): ${fila0.motivo}`);
    return NextResponse.json({ error: "buzón no disponible", motivo: fila0.motivo.slice(0, 200) }, { status: 502 });
  }
  if (fila0.duplicado) return NextResponse.json({ ok: true, duplicado: true });
  const fila = { id: fila0.id };

  if (html || text) await guardarCuerpo(fila.id, html, text);

  let atts: { path?: string; filename?: string; contentType?: string; size?: number }[] = [];
  if (Array.isArray(d.attachments)) atts = d.attachments as typeof atts;
  else if (typeof d.attachments === "string") {
    try { atts = JSON.parse(d.attachments); } catch { /* ok */ }
  }
  for (const a of atts) {
    if (!a?.path) continue;
    try {
      const buf = Buffer.from(await (await fetch(a.path)).arrayBuffer());
      if (buf.length > 0 && buf.length < 6 * 1024 * 1024) {
        await guardarAdjunto({
          message_id: fila.id,
          resend_attachment_id: a.path,
          filename: a.filename ?? "adjunto",
          content_type: a.contentType ?? "application/octet-stream",
          size: a.size ?? buf.length,
          data: buf.toString("base64"),
        });
      }
    } catch { /* seguir */ }
  }
  return NextResponse.json({ ok: true });
}
