// ══ Webhook de correo entrante → buzón Supabase (v3.94.42) ══
// Acepta DOS orígenes:
//   A · Resend (email.received) — verificado con firma svix (HMAC del secret tal cual).
//   B · Forward Email — verificado con ?key=MAIL_WEBHOOK_KEY (payload form-urlencoded o JSON,
//       attachments con path de descarga firmada). El forward a Gmail lo hace Forward Email.
import { createHmac, timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { insertarRecibido, getMensajePorResendId, guardarCuerpo, guardarAdjunto } from "@/lib/mailDb";
import { getEmailResend } from "@/lib/mailResend";

const SECRET = process.env.RESEND_WEBHOOK_SECRET ?? "";
const FE_KEY = process.env.MAIL_WEBHOOK_KEY ?? "";

function firmaOk(raw: string, id: string, ts: string, sig: string): boolean {
  if (!SECRET || !sig.startsWith("v1,")) return false;
  const esperado = createHmac("sha256", SECRET).update(`${id}.${ts}.${raw}`).digest("base64");
  const a = Buffer.from(sig.slice(3), "utf8");
  const b = Buffer.from(esperado, "utf8");
  return a.length === b.length && timingSafeEqual(a, b);
}

function desglosaFrom(fromRaw: string): { name: string; email: string } {
  if (fromRaw.includes("<")) {
    const name = fromRaw.split("<")[0].trim().replace(/^"|"$/g, "") || fromRaw;
    const email = fromRaw.split("<")[1].replace(">", "").trim();
    return { name, email };
  }
  return { name: fromRaw, email: fromRaw };
}

export async function POST(req: NextRequest) {
  /* ── B · Forward Email ── */
  if (req.nextUrl.searchParams.get("key") === FE_KEY && FE_KEY) {
    const ct = req.headers.get("content-type") ?? "";
    let d: Record<string, unknown>;
    if (ct.includes("application/json")) {
      d = await req.json();
    } else {
      const txt = await req.text();
      const sp = new URLSearchParams(txt);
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

    const fila = await insertarRecibido({
      resend_email_id: emailId,
      from_email: email,
      from_name: name,
      to_email: toRaw,
      subject,
      message_id: messageId ?? undefined,
      recibido_at: new Date().toISOString(),
    });
    if (!fila) return NextResponse.json({ ok: true }); // duplicado

    if (html || text) await guardarCuerpo(fila.id, html, text);

    // adjuntos: array JSON o string JSON (form)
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
      } catch { /* si un adjunto falla, seguimos */ }
    }
    return NextResponse.json({ ok: true });
  }

  /* ── A · Resend (svix) ── */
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
  const { name: fromName, email: fromEmail } = desglosaFrom(String(d.from ?? ""));
  const toRaw = Array.isArray(d.to) ? d.to[0] : String(d.to ?? "hola@webprodev.eu");

  const fila = await insertarRecibido({
    resend_email_id: emailId,
    from_email: fromEmail,
    from_name: fromName,
    to_email: toRaw,
    subject: asunto,
    message_id: d.message_id ? String(d.message_id) : undefined,
    recibido_at: d.created_at ?? new Date().toISOString(),
  });
  if (!fila) return NextResponse.json({ ok: true });

  // el cuerpo se descarga bajo demanda al abrir el mensaje (GET /api/mail/message/:id)
  void getEmailResend;
  void getMensajePorResendId;
  return NextResponse.json({ ok: true });
}
