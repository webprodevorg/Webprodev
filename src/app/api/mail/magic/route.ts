// ══ Magic link — solicitar enlace (v3.94.46) ══
// Envía al correo de Gerard un enlace de un solo uso (10 min) para entrar
// en /mail sin contraseña. Rate limit: máx 3 solicitudes / 15 min por IP.
import { NextRequest, NextResponse } from "next/server";
import { crearMagicToken } from "@/lib/mailAuth";
import { intentosLogin, registrarIntento } from "@/lib/mailDb";
import { enviarEmail } from "@/lib/mailResend";

export const maxDuration = 30;

const DESTINO = process.env.GERARD_EMAIL ?? "webprodev.eu@gmail.com";
const FROM = process.env.MAIL_FROM ?? process.env.RESEND_FROM ?? "WebProDev <hola@webprodev.eu>";
const BASE = process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://webprodev.eu";

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "desconocida";
  const intentos = await intentosLogin(ip);
  if (intentos >= 3) {
    return NextResponse.json({ error: "demasiadas solicitudes" }, { status: 429 });
  }
  await registrarIntento(ip);

  const token = crearMagicToken();
  const url = `${BASE}/api/mail/magic/verify?token=${encodeURIComponent(token)}`;
  const ok = await enviarEmail({
    from: FROM,
    to: [DESTINO],
    subject: "Entrar al buzón — enlace de 10 minutos",
    text: `Abre este enlace para entrar al buzón del taller (caduca en 10 minutos):\n\n${url}\n\nSi no lo has pedido tú, ignora este correo.`,
    html: `<p>Para entrar al buzón del taller, abre este enlace (<b>caduca en 10 minutos</b>):</p>
<p><a href="${url}">${url}</a></p>
<p style="color:#666">Si no lo has pedido tú, ignora este correo.</p>`,
  });

  if (!ok) return NextResponse.json({ error: "no enviado" }, { status: 502 });
  return NextResponse.json({ ok: true });
}
