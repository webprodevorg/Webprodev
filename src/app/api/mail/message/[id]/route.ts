import { NextRequest, NextResponse } from "next/server";
import { cookieValida } from "@/lib/mailAuth";
import { getMensaje, guardarCuerpo, guardarAdjunto, listarAdjuntosPendientes, setEstado } from "@/lib/mailDb";
import { getEmailResend, listarAdjuntosResend, descargarAdjuntoResend } from "@/lib/mailResend";

export const maxDuration = 60;

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!cookieValida(req.cookies.get("wpd_mail")?.value)) {
    return NextResponse.json({ error: "no sesión" }, { status: 401 });
  }
  const { id } = await params;
  const m = await getMensaje(id);
  if (!m) return NextResponse.json({ error: "no mensaje" }, { status: 404 });

  // si aún no tenemos el cuerpo y es un recibido → descargar de Resend bajo demanda
  if (!m.cuerpo_html && !m.cuerpo_text && m.resend_email_id) {
    const em = await getEmailResend(m.resend_email_id);
    if (em) {
      await guardarCuerpo(m.id, em.html, em.text);
      m.cuerpo_html = em.html;
      m.cuerpo_text = em.text;
    }
    const adjResend = await listarAdjuntosResend(m.resend_email_id);
    const pendientes = await listarAdjuntosPendientes(m.id);
    for (const a of adjResend ?? []) {
      if (pendientes.some((p) => p.resend_attachment_id === a.id)) continue;
      const buf = await descargarAdjuntoResend(m.resend_email_id, a.id);
      if (buf && buf.length < 6 * 1024 * 1024) {
        await guardarAdjunto({
          message_id: m.id, resend_attachment_id: a.id,
          filename: a.filename, content_type: a.content_type, size: a.size,
          data: buf.toString("base64"),
        });
      }
    }
    m.adjuntos = await (await import("@/lib/mailDb")).listarAdjuntosPendientes(m.id).then((l) =>
      l.map((x) => ({ id: x.id, filename: x.filename, content_type: x.content_type, size: x.size })),
    );
  }

  if (!m.leido) await setEstado(m.id, { leido: true });
  return NextResponse.json({ mensaje: m });
}
