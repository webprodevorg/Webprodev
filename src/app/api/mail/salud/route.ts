// ══ Termómetro del buzón (v3.100) ══
// GET /api/mail/salud?key=<MAIL_WEBHOOK_KEY>
// Con la key devuelve SOLO estados (para poder mirarlo desde fuera sin dejar
// huella de datos). Con la cookie de sesión del buzón, además, el número de
// mensajes y la fecha de la última recepción.
import { NextRequest, NextResponse } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { estadoBuzon } from "@/lib/mailDb";
import { cookieValida } from "@/lib/mailAuth";

export const dynamic = "force-dynamic";

function igual(a: string, b: string): boolean {
  const ba = Buffer.from(a);
  const bb = Buffer.from(b);
  if (ba.length !== bb.length) return false;
  return timingSafeEqual(ba, bb);
}

export async function GET(req: NextRequest) {
  const KLAVE = process.env.MAIL_WEBHOOK_KEY ?? "";
  const key = req.nextUrl.searchParams.get("key") ?? "";
  const conSesion = cookieValida(req.cookies.get("wpd_mail")?.value);
  if (!KLAVE) return NextResponse.json({ error: "MAIL_WEBHOOK_KEY no está en este entorno" }, { status: 500 });
  if (!igual(key, KLAVE) && !conSesion) return NextResponse.json({ error: "no autorizado" }, { status: 401 });

  const e = await estadoBuzon();
  const base: Record<string, unknown> = {
    variables: e.variables,
    acceso_a_supabase: e.acceso,
    http: e.estado || null,
    detalle: e.detalle,
    webhooks: "los POST a /api/mail/inbound-fe se aceptan si el PTR de la IP termina en forwardemail.net",
  };
  if (conSesion) base.detalles_inbox = { mensajes: e.total, ultima_recepcion: e.ultima };
  return NextResponse.json(base, { headers: { "Cache-Control": "no-store" } });
}
