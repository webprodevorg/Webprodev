import { NextRequest, NextResponse } from "next/server";
import { cookieValida } from "@/lib/mailAuth";
import { getMensaje, insertarEnviado } from "@/lib/mailDb";
import { enviarEmail } from "@/lib/mailResend";

export const maxDuration = 60;

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!cookieValida(req.cookies.get("wpd_mail")?.value)) {
    return NextResponse.json({ error: "no sesión" }, { status: 401 });
  }
  const { id } = await params;
  const orig = await getMensaje(id);
  if (!orig) return NextResponse.json({ error: "no mensaje" }, { status: 404 });

  const b = await req.json().catch(() => ({}));
  const { html, texto, adjuntos } = b;
  const from = process.env.MAIL_FROM ?? process.env.RESEND_FROM ?? "WebProDev <hola@webprodev.eu>";
  const para = orig.from_email ?? "";
  const asunto = orig.subject?.startsWith("Re:") ? orig.subject : `Re: ${orig.subject ?? ""}`;

  const refs = [orig.in_reply_to, orig.message_id, orig.references_text].filter(Boolean) as string[];

  const nuevoId = await enviarEmail({
    from, to: [para], subject: asunto,
    html: String(html ?? ""), text: String(texto ?? ""),
    inReplyTo: orig.message_id ?? undefined,
    references: refs.length ? refs : undefined,
    attachments: Array.isArray(adjuntos) ? adjuntos.filter((a: { content?: string; filename?: string }) => a?.content && a?.filename) : undefined,
  });
  if (!nuevoId) return NextResponse.json({ error: "no enviado" }, { status: 502 });

  await insertarEnviado({
    resend_email_id: nuevoId, from_email: from.includes("<") ? from.split("<")[1].replace(">", "").trim() : from, from_name: from.includes("<") ? from.split("<")[0].trim().replace(/^"|"$/g, "") : from, to_email: para, subject: asunto,
    cuerpo_html: String(html ?? ""), cuerpo_text: String(texto ?? ""),
    in_reply_to: orig.message_id ?? undefined,
    references_text: refs.join(" "),
  });
  return NextResponse.json({ ok: true, id: nuevoId });
}
