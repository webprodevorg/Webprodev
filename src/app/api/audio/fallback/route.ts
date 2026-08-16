// ══ /api/audio/fallback — si el truco de ElevenLabs falla en el ════════
// navegador (captcha, red, bloqueador), el frontend avisa y aquí se
// genera el audio con Edge TTS (voz nativa del idioma) y se manda a
// Gerard con la ficha. Así NUNCA te quedas sin audio.
import { NextRequest, NextResponse } from "next/server";
import { avisaGerardAudio } from "@/lib/audioGerard";
import { sintetiza } from "@/lib/tts";
import { sinTags } from "@/lib/guion";
import type { Lang } from "@/lib/i18n";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const RL_LIMIT = 10;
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
  const email = String(body?.email ?? "").trim().toLowerCase().slice(0, 120);
  const lang = (String(body?.lang ?? "es") as Lang);
  const guion = String(body?.guion ?? "");
  if (!RE_EMAIL.test(email)) return NextResponse.json({ error: "email inválido" }, { status: 400 });
  if (!guion || guion.length < 30) return NextResponse.json({ error: "guion inválido" }, { status: 400 });

  // Edge no entiende los tags de Eleven v3 → guion limpio
  const audio = await sintetiza(sinTags(guion), lang);
  if (!audio) {
    return NextResponse.json({ ok: false, error: "Edge tampoco generó audio" });
  }

  const ok = await avisaGerardAudio(
    {
      origen: String(body?.origen ?? "calculadora"),
      nombre: String(body?.nombre ?? ""),
      email,
      telefono: String(body?.telefono ?? ""),
      lang,
      respuestas: Array.isArray(body?.respuestas) ? (body.respuestas as string[]) : [],
      mensajeLibre: String(body?.mensaje_libre ?? ""),
      plan: String(body?.plan ?? ""),
      precio: String(body?.precio ?? ""),
      dominio: String(body?.dominio ?? ""),
      score: typeof body?.score === "number" ? body.score : undefined,
      resumen: typeof body?.resumen === "string" ? body.resumen : null,
    },
    audio,
    guion,
  );
  return NextResponse.json({ ok, audio_gerard: ok, origen: "edge" });
}
