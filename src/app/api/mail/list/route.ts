import { NextRequest, NextResponse } from "next/server";
import { cookieValida } from "@/lib/mailAuth";
import { listarMensajes } from "@/lib/mailDb";

export async function GET(req: NextRequest) {
  if (!cookieValida(req.cookies.get("wpd_mail")?.value)) {
    return NextResponse.json({ error: "no sesión" }, { status: 401 });
  }
  const carpeta = req.nextUrl.searchParams.get("carpeta") ?? "recibidos";
  const ok = ["recibidos", "enviados", "borradores", "papelera"];
  if (!ok.includes(carpeta)) return NextResponse.json({ error: "carpeta" }, { status: 400 });
  const msgs = await listarMensajes(carpeta);
  return NextResponse.json({ mensajes: msgs });
}
