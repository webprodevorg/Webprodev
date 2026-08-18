import { NextRequest, NextResponse } from "next/server";
import { cookieValida } from "@/lib/mailAuth";
import { getMensaje } from "@/lib/mailDb";
import { analizaCorreo } from "@/lib/mailAurora";

export const maxDuration = 120;

export async function POST(req: NextRequest) {
  if (!cookieValida(req.cookies.get("wpd_mail")?.value)) {
    return NextResponse.json({ error: "no sesión" }, { status: 401 });
  }
  const { id } = await req.json().catch(() => ({}));
  if (!id) return NextResponse.json({ error: "falta id" }, { status: 400 });

  const m = await getMensaje(String(id));
  if (!m) return NextResponse.json({ error: "no mensaje" }, { status: 404 });

  const cuerpo = m.cuerpo_text || (m.cuerpo_html ? m.cuerpo_html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim() : "");
  const aurora = await analizaCorreo({
    de: m.from_email ?? "",
    asunto: m.subject ?? "",
    cuerpo,
  });
  if (!aurora) return NextResponse.json({ error: "no ia" }, { status: 502 });
  return NextResponse.json({ aurora });
}
