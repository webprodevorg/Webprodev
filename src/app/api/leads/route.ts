// ══ /api/leads — captación del diagnóstico (v3.66, orden de Gerard) ═════
// POST: crea el lead (nombre, email, teléfono opcional, web, idioma,
//       consentimiento RGPD). Es lo que DESBLOQUEA el diagnóstico.
// PATCH: guarda los resultados (perfil, nota, dolores, informe) para el
//        correo personalizado semanal.
// GET /api/leads/unsubscribe?email=… : baja inmediata (un clic).
// Degradación elegante: si falta la env de Supabase, la web sigue viva.
import { NextRequest, NextResponse } from "next/server";
import { bajaPorEmail, insertLead, supabaseOn, updateLead, upsertLead } from "@/lib/supabase";

export const dynamic = "force-dynamic";

const RL_LIMIT = 10;
const RL_WINDOW = 10 * 60 * 1000;
const rlBucket = new Map<string, { n: number; reset: number }>();

function rateLimit(req: NextRequest): boolean {
  const ip = (
    req.headers.get("x-forwarded-for")?.split(",")[0] ??
    req.headers.get("x-real-ip") ??
    "anon"
  ).trim();
  const now = Date.now();
  const e = rlBucket.get(ip);
  if (rlBucket.size > 10_000) rlBucket.clear();
  if (e && now < e.reset) {
    if (e.n >= RL_LIMIT) return false;
    e.n += 1;
    return true;
  }
  rlBucket.set(ip, { n: 1, reset: now + RL_WINDOW });
  return true;
}

const RE_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(req: NextRequest) {
  if (!rateLimit(req)) {
    return NextResponse.json({ error: "Demasiadas peticiones. Prueba en unos minutos." }, { status: 429 });
  }
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido" }, { status: 400 });
  }
  const nombre = String(body?.nombre ?? "").trim().slice(0, 60);
  const email = String(body?.email ?? "").trim().toLowerCase().slice(0, 120);
  const telefono = String(body?.telefono ?? "").trim().slice(0, 30);
  const web_url = String(body?.web_url ?? "").trim().slice(0, 200);
  const lang = String(body?.lang ?? "es").slice(0, 2);
  const consent = body?.consent === true;
  const honeypot = String(body?.empresa ?? "").trim(); // trampa anti-bot

  const TEL_OK = /^[+0-9][0-9 ()-]{5,}$/.test(telefono);
  if (!nombre || !RE_EMAIL.test(email) || !TEL_OK || !consent) {
    return NextResponse.json({ error: "Faltan nombre, email, teléfono o el consentimiento." }, { status: 400 });
  }
  if (honeypot) return NextResponse.json({ ok: true, id: null }); // bot: éxito falso, nada se guarda

  if (!supabaseOn()) {
    return NextResponse.json({ ok: false, error: "La base de datos aún no está configurada en Vercel." }, { status: 503 });
  }
  // v3.89: si el email ya está registrado, se actualiza (no se duplica)
  const id = await upsertLead({ nombre, email, telefono, web_url, lang, consent, origen: String(body?.origen ?? "test").slice(0, 20) });
  if (!id) {
    return NextResponse.json({ ok: false, error: "No se pudo guardar el registro. Inténtalo en unos minutos." }, { status: 502 });
  }
  return NextResponse.json({ ok: true, id });
}

const CAMPOS_RESULTADO = ["perfil", "nota_test", "marcas", "propias_palabras", "informe", "scores"] as const;

export async function PATCH(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido" }, { status: 400 });
  }
  const id = String(body?.id ?? "");
  if (!id || id.length > 64) return NextResponse.json({ error: "id requerido" }, { status: 400 });
  if (!supabaseOn()) return NextResponse.json({ ok: true }); // sin BD no hay nada que actualizar
  const patch: Record<string, unknown> = {};
  for (const k of CAMPOS_RESULTADO) {
    if (body[k] !== undefined) patch[k] = body[k];
  }
  if (Object.keys(patch).length === 0) return NextResponse.json({ ok: true });
  const ok = await updateLead(id, patch);
  return NextResponse.json({ ok });
}

export async function GET(req: NextRequest) {
  const email = String(req.nextUrl.searchParams.get("email") ?? "").trim().toLowerCase();
  if (!RE_EMAIL.test(email)) return NextResponse.json({ error: "email inválido" }, { status: 400 });
  await bajaPorEmail(email);
  return NextResponse.json({ ok: true });
}
