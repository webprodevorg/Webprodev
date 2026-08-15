// ══ /api/wa/webhook — WhatsApp Cloud API (Meta) ════════════════════════════
// v3.92 (Gerard): el plan hablado, automático, sin sorpresa.
// · GET  → verificación del webhook por Meta (hub.challenge).
// · POST → llega el primer mensaje del visitante (el «peaje» de 1 toque que
//          abre la ventana de 24h). Buscamos su lead por teléfono y
//          respondemos con el AUDIO del plan (wa_audio) o el resumen en
//          texto (wa_resumen). El remitente es siempre el número de negocio.
// Config en Vercel: WHATSAPP_PHONE_ID, WHATSAPP_TOKEN, WHATSAPP_VERIFY_TOKEN.
import { NextRequest, NextResponse } from "next/server";
import { getLeadPorTelefono, updateLead } from "@/lib/supabase";
import { waConfigurado, waEnviarAudio, waEnviarTexto, waNormalizaTelefono } from "@/lib/whatsapp";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const mode = req.nextUrl.searchParams.get("hub.mode");
  const token = req.nextUrl.searchParams.get("hub.verify_token");
  const challenge = req.nextUrl.searchParams.get("hub.challenge");
  if (mode === "subscribe" && token && token === process.env.WHATSAPP_VERIFY_TOKEN && challenge) {
    return new NextResponse(challenge, { status: 200, headers: { "Content-Type": "text/plain" } });
  }
  return NextResponse.json({ error: "verificación fallida" }, { status: 403 });
}

// mensajes ya procesados (en memoria) para no responder dos veces
const vistos = new Set<string>();
const maxVistos = 500;

export async function POST(req: NextRequest) {
  // Meta exige responder 200 rápido aunque no hagamos nada
  if (!waConfigurado()) return NextResponse.json({ ok: true });
  let body: { entry?: { changes?: { value?: { messages?: unknown[]; statuses?: unknown[] } }[] }[] };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: true });
  }
  const msg = body?.entry?.[0]?.changes?.[0]?.value?.messages?.[0] as
    | { id?: string; from?: string; type?: string; text?: { body?: string } }
    | undefined;
  if (!msg?.id || !msg.from) return NextResponse.json({ ok: true });
  if (vistos.has(msg.id)) return NextResponse.json({ ok: true });
  vistos.add(msg.id);
  if (vistos.size > maxVistos) vistos.clear();

  const telefono = waNormalizaTelefono(msg.from);
  if (!telefono) return NextResponse.json({ ok: true });

  // Por si el lead se guardó con el teléfono en otro formato, probamos
  // también el literal (la API de Meta manda E.164 sin «+»).
  const lead =
    (await getLeadPorTelefono(telefono)) ??
    (await getLeadPorTelefono(msg.from.replace(/\D/g, "")));
  if (!lead) {
    // No conocemos a este número: respondemos una sola vez con lo justo.
    await waEnviarTexto(telefono, "Hola, soy Gerard de WebProDev. No tengo tu plan a mano todavía, pero si has pedido uno, revisa tu correo (y el spam). Si quieres, te lo cuento por aquí.");
    return NextResponse.json({ ok: true });
  }

  const leadId = String(lead.id ?? "");
  const audioB64 = typeof lead.wa_audio === "string" && lead.wa_audio ? lead.wa_audio : null;

  let res;
  if (audioB64) {
    try {
      res = await waEnviarAudio(telefono, Buffer.from(audioB64, "base64"));
    } catch {
      res = { ok: false, error: "audio corrupto" };
    }
  } else {
    const resumen =
      typeof lead.wa_resumen === "string" && lead.wa_resumen
        ? lead.wa_resumen
        : "Hola, soy Gerard de WebProDev. Tu plan ya está en tu correo. Si quieres lo hablamos por aquí.";
    res = await waEnviarTexto(telefono, resumen);
  }
  if (leadId && res.ok) {
    await updateLead(leadId, { wa_enviado_at: new Date().toISOString() }).catch(() => {});
  } else if (!res.ok) {
    console.warn(`[wa] respuesta a ${telefono} falló: ${res.error ?? "?"}`);
  }
  return NextResponse.json({ ok: true });
}
