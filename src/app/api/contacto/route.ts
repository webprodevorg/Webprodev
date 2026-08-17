// ══ /api/contacto — formulario de contacto real (auditoría 6.1) ═══════
// El único canal de entrada era WhatsApp (saliente, exige dar el número
// personal a un desconocido). Ahora hay un formulario corto en #contacto:
// nombre · clínica · ciudad · web actual · qué necesitas. Guarda el lead
// (origen "contacto") y avisa a Gerard por correo en texto plano.
import { NextRequest, NextResponse } from "next/server";
import { insertLead } from "@/lib/supabase";
import { enviarCorreoHtml } from "@/lib/email";
import { LANGS, type Lang } from "@/lib/i18n";

export const dynamic = "force-dynamic";
export const maxDuration = 30;

const RL_LIMIT = 8;
const RL_WINDOW = 10 * 60 * 1000;
const rlBucket = new Map<string, { n: number; reset: number }>();
const RE_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(req: NextRequest) {
  const ip = (req.headers.get("x-forwarded-for")?.split(",")[0] ?? "anon").trim();
  const now = Date.now();
  const e = rlBucket.get(ip);
  if (e && now < e.reset) {
    if (e.n >= RL_LIMIT) return NextResponse.json({ error: "Demasiadas peticiones." }, { status: 429 });
    e.n += 1;
  } else rlBucket.set(ip, { n: 1, reset: now + RL_WINDOW });

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido" }, { status: 400 });
  }
  const nombre = String(body?.nombre ?? "").trim().slice(0, 60);
  const clinica = String(body?.clinica ?? "").trim().slice(0, 80);
  const ciudad = String(body?.ciudad ?? "").trim().slice(0, 60);
  const web = String(body?.web ?? "").trim().slice(0, 120);
  const que = String(body?.que ?? "").trim().slice(0, 600);
  const email = String(body?.email ?? "").trim().toLowerCase().slice(0, 120);
  const telefono = String(body?.telefono ?? "").trim().slice(0, 30);
  const consent = body?.consent === true;
  const honeypot = String(body?.empresa ?? "").trim();
  const langRaw = String(body?.lang ?? "es");
  const lang: Lang = (LANGS as readonly string[]).includes(langRaw) ? (langRaw as Lang) : "es";

  if (!RE_EMAIL.test(email) || !consent) {
    return NextResponse.json({ error: "Faltan correo o consentimiento." }, { status: 400 });
  }
  if (honeypot) return NextResponse.json({ ok: true }); // bot

  // Lead en Supabase (si está configurado; el correo sigue igual)
  await insertLead({ nombre: nombre || "Anónimo", email, telefono, lang, consent, origen: "contacto" }).catch(() => {});

  // Aviso a Gerard en texto plano (nada de plantilla)
  const texto = [
    "NUEVO CONTACTO DESDE LA WEB",
    "",
    `· Nombre: ${nombre || "—"}`,
    `· Clínica: ${clinica || "—"}`,
    `· Ciudad: ${ciudad || "—"}`,
    `· Web actual: ${web || "—"}`,
    `· Qué necesita: ${que || "—"}`,
    `· Email: ${email}`,
    telefono ? `· Teléfono: ${telefono}` : "",
    "",
    `Respóndele en menos de 24 h: ${email}`,
    "",
    "— WebProDev (formulario de contacto)",
  ].filter(Boolean).join("\n");

  const r = await enviarCorreoHtml(
    process.env.GERARD_EMAIL ?? "webprodev.eu@gmail.com",
    `📩 Contacto web · ${nombre || "sin nombre"} · ${clinica || ciudad || "—"}`,
    "",
    texto,
    undefined,
  );
  return NextResponse.json({ ok: true, enviado: r.ok });
}
