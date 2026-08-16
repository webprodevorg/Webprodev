// ══ /api/cron/tts-check — verificación de la voz (v3.94.2, Gerard) ═══
// Llamada programada (vercel.json) o desde cron-job.org con ?key=CRON_SECRET.
// Comprueba:
//   1. El sintetizador Edge TTS genera audio de verdad.
//   2. El endpoint anónimo de ElevenLabs sigue vivo (canary: si responde
//      algo distinto de 4xx esperado — o desaparece — es que quitaron el
//      método → alerta por correo).
// Si algo falla → correo de alerta a GERARD_EMAIL (máx. 1 cada 6 h).
import { NextRequest, NextResponse } from "next/server";
import { sintetiza } from "@/lib/tts";
import { avisaFalloTTS } from "@/lib/ttsAlert";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const CANARY_URL = "https://api.elevenlabs.io/v1/text-to-speech/G17SuINrv2H9FC6nvetn/stream/with-timestamps/anonymous";

export async function GET(req: NextRequest) {
  const key = req.nextUrl.searchParams.get("key") ?? req.headers.get("authorization")?.replace("Bearer ", "") ?? "";
  if (!process.env.CRON_SECRET || key !== process.env.CRON_SECRET) {
    return NextResponse.json({ error: "no autorizado" }, { status: 401 });
  }

  const res: Record<string, unknown> = { ok: true };

  // Modo prueba: ?force_alert=1 envía una alerta real para comprobar que
  // el correo llega (útil la primera vez).
  if (req.nextUrl.searchParams.get("force_alert") === "1") {
    await avisaFalloTTS("PRUEBA del mecanismo de alerta", "Esto es una prueba: si recibes este correo, el aviso de fallo de voz funciona.");
    res.alerta_prueba = "enviada";
  }

  // 1) Edge TTS: ¿genera audio?
  try {
    const audio = await sintetiza("Prueba de verificación del sintetizador de voz.", "es");
    res.tts = audio ? "ok" : "error";
    if (!audio) {
      res.ok = false;
      await avisaFalloTTS("chequeo programado", "El sintetizador Edge TTS no devolvió audio en la comprobación automática.");
    }
  } catch (e) {
    res.tts = "error";
    res.ok = false;
    await avisaFalloTTS("chequeo programado (excepción)", e instanceof Error ? e.message.slice(0, 150) : String(e));
  }

  // 2) Canary ElevenLabs anónimo: ¿sigue vivo el método del truco?
  try {
    const r = await fetch(CANARY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: "hola" }), // sin hcaptcha_token: esperamos 4xx
      signal: AbortSignal.timeout(15_000),
    });
    const esperado = r.status === 422 || r.status === 401 || r.status === 400 || r.status === 403;
    res.eleven = esperado ? `vivo (HTTP ${r.status})` : `cambiado (HTTP ${r.status})`;
    if (!esperado) {
      res.ok = false;
      await avisaFalloTTS("método ElevenLabs anónimo", `El endpoint anónimo respondió HTTP ${r.status} — puede que hayan cambiado o quitado el método del truco.`);
    }
  } catch (e) {
    res.eleven = "error de red";
    res.ok = false;
    await avisaFalloTTS("método ElevenLabs anónimo", "Error de red al comprobar el endpoint: " + (e instanceof Error ? e.message.slice(0, 120) : String(e)));
  }

  return NextResponse.json(res);
}
