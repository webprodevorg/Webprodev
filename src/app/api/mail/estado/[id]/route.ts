import { NextRequest, NextResponse } from "next/server";
import { cookieValida } from "@/lib/mailAuth";
import { setEstado } from "@/lib/mailDb";

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!cookieValida(req.cookies.get("wpd_mail")?.value)) {
    return NextResponse.json({ error: "no sesión" }, { status: 401 });
  }
  const { id } = await params;
  const { accion } = await req.json().catch(() => ({}));

  if (accion === "trash") await setEstado(id, { carpeta: "papelera" });
  else if (accion === "untrash") await setEstado(id, { carpeta: "recibidos" });
  else if (accion === "delete") await setEstado(id, { deleted_at: new Date().toISOString() });
  else if (accion === "read") await setEstado(id, { leido: true });
  else if (accion === "unread") await setEstado(id, { leido: false });
  else return NextResponse.json({ error: "accion" }, { status: 400 });

  return NextResponse.json({ ok: true });
}
