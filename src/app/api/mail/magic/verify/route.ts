// ══ Magic link — verificar token y abrir sesión (v3.94.46) ══
import { NextRequest, NextResponse } from "next/server";
import { crearCookie, magicTokenValido } from "@/lib/mailAuth";

export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get("token") ?? "";
  if (!magicTokenValido(token)) {
    return NextResponse.redirect(new URL("/mail?magic=invalido", req.nextUrl.origin), 307);
  }
  const res = NextResponse.redirect(new URL("/mail", req.nextUrl.origin), 307);
  res.cookies.set("wpd_mail", crearCookie(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 30 * 86400,
  });
  return res;
}
