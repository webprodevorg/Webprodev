import { NextRequest, NextResponse } from "next/server";
import { crearCookie, passwordOk } from "@/lib/mailAuth";
import { intentosLogin, registrarIntento, limpiarIntentos } from "@/lib/mailDb";

export const maxDuration = 30;

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "desconocida";
  const { password } = await req.json().catch(() => ({ password: "" }));

  const intentos = await intentosLogin(ip);
  if (intentos >= 5) return NextResponse.json({ error: "demasiados intentos" }, { status: 429 });

  if (!passwordOk(String(password ?? ""))) {
    await registrarIntento(ip);
    return NextResponse.json({ error: "contraseña incorrecta" }, { status: 401 });
  }

  await limpiarIntentos(ip);
  const res = NextResponse.json({ ok: true });
  res.cookies.set("wpd_mail", crearCookie(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 30 * 86400,
  });
  return res;
}
