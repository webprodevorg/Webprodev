// ══ /api/audio/eleven — el MP3 de ElevenLabs generado en el navegador ══
// v3.94.24 (Gerard): el audio que te llega ha de ser de ElevenLabs, no de
// Edge. El truco solo funciona en el navegador del visitante (hCaptcha),
// así que el frontend genera el MP3 con el guion IA y lo sube aquí; este
// endpoint te lo manda por correo con la ficha del lead. Edge queda solo
// como fallback en /api/audio/fallback.
import { NextRequest, NextResponse } from "next/server";
import { avisaGerardAudio } from "@/lib/audioGerard";
import type { Lang } from "@/lib/i18n";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const RL_LIMIT = 10;
const RL_WINDOW = 10 * 60 * 1000;
const rlBucket = new Map<string, { n: number; reset: number }>();
const MAX_B64 = 1_500_000; // ~1,1 MB de MP3 (un guion son 30-60 s, de sobra)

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
  const email = String(body?.email ?? "").trim().toLowerCase().slice(0, 120);
  const audioB64 = String(body?.audio_b64 ?? "");
  if (!RE_EMAIL.test(email)) return NextResponse.json({ error: "email inválido" }, { status: 400 });
  if (!audioB64 || audioB64.length > MAX_B64 || !/^[A-Za-z0-9+/=\s]+$/.test(audioB64)) {
    return NextResponse.json({ error: "audio inválido o demasiado grande" }, { status: 400 });
  }

  const ok = await avisaGerardAudio(
    {
      origen: String(body?.origen ?? "calculadora"),
      nombre: String(body?.nombre ?? ""),
      email,
      telefono: String(body?.telefono ?? ""),
      lang: (String(body?.lang ?? "es") as Lang),
      respuestas: Array.isArray(body?.respuestas) ? (body.respuestas as string[]) : [],
      mensajeLibre: String(body?.mensaje_libre ?? ""),
      plan: String(body?.plan ?? ""),
      precio: String(body?.precio ?? ""),
      dominio: String(body?.dominio ?? ""),
      score: typeof body?.score === "number" ? body.score : undefined,
      resumen: typeof body?.resumen === "string" ? body.resumen : null,
    },
    Buffer.from(audioB64.replace(/\s/g, ""), "base64"),
    String(body?.guion ?? ""),
  );
  return NextResponse.json({ ok, audio_gerard: ok });
}
