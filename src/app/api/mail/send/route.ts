import { NextRequest, NextResponse } from "next/server";
import { cookieValida } from "@/lib/mailAuth";
import { insertarEnviado } from "@/lib/mailDb";
import { enviarEmail } from "@/lib/mailResend";

export const maxDuration = 60;

export async function POST(req: NextRequest) {
  if (!cookieValida(req.cookies.get("wpd_mail")?.value)) {
    return NextResponse.json({ error: "no sesión" }, { status: 401 });
  }
  const b = await req.json().catch(() => ({}));
  const { para, asunto, html, texto, adjuntos, borrador } = b;
  if (!para || !asunto) return NextResponse.json({ error: "campos" }, { status: 400 });

  const from = process.env.MAIL_FROM ?? process.env.RESEND_FROM ?? "WebProDev <hola@webprodev.eu>";

  if (borrador) {
    await insertarEnviado({
      from_email: from.includes("<") ? from.split("<")[1].replace(">", "").trim() : from, from_name: from.includes("<") ? from.split("<")[0].trim().replace(/^"|"$/g, "") : from, to_email: String(para), subject: String(asunto),
      cuerpo_html: String(html ?? ""), cuerpo_text: String(texto ?? ""),
      carpeta: "borradores",
    });
    return NextResponse.json({ ok: true, borrador: true });
  }

  const id = await enviarEmail({
    from, to: [String(para)], subject: String(asunto),
    html: String(html ?? ""), text: String(texto ?? ""),
    attachments: Array.isArray(adjuntos) ? adjuntos.filter((a: { content?: string; filename?: string }) => a?.content && a?.filename) : undefined,
  });
  if (!id) return NextResponse.json({ error: "no enviado" }, { status: 502 });

  await insertarEnviado({
    resend_email_id: id, from_email: from.includes("<") ? from.split("<")[1].replace(">", "").trim() : from, from_name: from.includes("<") ? from.split("<")[0].trim().replace(/^"|"$/g, "") : from, to_email: String(para), subject: String(asunto),
    cuerpo_html: String(html ?? ""), cuerpo_text: String(texto ?? ""),
  });
  return NextResponse.json({ ok: true, id });
}
