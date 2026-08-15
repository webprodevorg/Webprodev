// ══ /api/wa/audio — guarda el audio del plan generado en el navegador ════
// v3.92: el navegador del visitante genera el audio (ElevenLabs anónimo u
// otro sintetizador cliente) y lo sube aquí; queda asociado a su lead y el
// webhook de WhatsApp lo envía cuando el visitante confirma con 1 toque.
// Límite de seguridad: 6 MB base64 (≈4,5 MB MP3) y rate limit por IP.
import { NextRequest, NextResponse } from "next/server";
import { getLeadPorEmail, updateLead } from "@/lib/supabase";

export const dynamic = "force-dynamic";
export const maxDuration = 30;

const RL_LIMIT = 8;
const RL_WINDOW = 10 * 60 * 1000;
const rlBucket = new Map<string, { n: number; reset: number }>();

const RE_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_B64 = 6 * 1024 * 1024; // ~4,5 MB de MP3

export async function POST(req: NextRequest) {
  const ip = (req.headers.get("x-forwarded-for")?.split(",")[0] ?? "anon").trim();
  const now = Date.now();
  const e = rlBucket.get(ip);
  if (e && now < e.reset) {
    if (e.n >= RL_LIMIT) return NextResponse.json({ error: "Demasiadas peticiones." }, { status: 429 });
    e.n += 1;
  } else rlBucket.set(ip, { n: 1, reset: now + RL_WINDOW });

  let body: { email?: string; audio_b64?: string; mime?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido" }, { status: 400 });
  }
  const email = String(body?.email ?? "").trim().toLowerCase().slice(0, 120);
  const b64 = String(body?.audio_b64 ?? "");
  const mime = String(body?.mime ?? "audio/mpeg").slice(0, 60);
  if (!RE_EMAIL.test(email)) return NextResponse.json({ error: "email inválido" }, { status: 400 });
  if (!b64 || b64.length > MAX_B64 || !/^[A-Za-z0-9+/=\s]+$/.test(b64)) {
    return NextResponse.json({ error: "audio inválido o demasiado grande" }, { status: 400 });
  }

  const lead = await getLeadPorEmail(email);
  if (!lead?.id) return NextResponse.json({ error: "lead no encontrado" }, { status: 404 });

  const ok = await updateLead(String(lead.id), {
    wa_audio: b64.replace(/\s/g, ""),
    wa_audio_mime: mime,
  });
  return NextResponse.json({ ok, guardado: ok });
}
