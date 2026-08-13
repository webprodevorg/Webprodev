// ══ /api/plan — el plan de la calculadora, por correo (v3.67, Gerard) ══
// Flujo:
//   1. Recibe las respuestas de valor + el resultado calculado + email.
//   2. Guarda el lead en Supabase (origen «calculadora»).
//   3. La IA (NVIDIA NIM) redacta el plan personalizado: por qué este
//      combo, qué incluye, siguientes pasos — en el idioma del visitante
//      y con la TARIFA EXACTA (nunca inventa cifras).
//   4. Resend envía un correo VISUAL (HTML) + texto plano.
//   5. Si la IA falla → plan determinista (mismo contenido, menos prosa).
//      Si Resend falla → el usuario lo ve igualmente en pantalla.
import { NextRequest, NextResponse } from "next/server";
import { insertLead, supabaseOn, updateLead } from "@/lib/supabase";
import { enviarCorreoHtml } from "@/lib/email";
import { NIM_MODEL_FAST, nimChat } from "@/lib/nim";
import { LANGS, type Lang } from "@/lib/i18n";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const RL_LIMIT = 5;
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

/* ── El prompt de redacción: hechos del taller, tarifa exacta, tono casa ── */
const REDACTA: Record<Lang, string> = {
  es: "Escribe TODOS los textos en castellano natural.",
  ca: "Escriu TOTS els textos en català natural (sense calcs del castellà).",
  en: "Write ALL texts in natural English.",
  it: "Scrivi TUTTI i testi in italiano naturale.",
  de: "Schreibe ALLE Texte auf natürlichem Deutsch.",
  fr: "Écris TOUS les textes en français naturel.",
};

type PlanIA = {
  asunto: string;
  saludo: string;
  resumen: string;
  por_que: string[];
  pasos: string[];
  cierre: string;
};

/** La IA redacta el plan a partir de las respuestas y el resultado real. */
async function redactaPlanIA(args: {
  lang: Lang; nombre: string;
  respuestas: string[]; resultado: Record<string, unknown>;
}): Promise<PlanIA | null> {
  try {
    const SISTEMA =
      "Eres WebProDev, un estudio web independiente de Barcelona (Gerard). " +
      "Redactas el plan de la calculadora de presupuestos con el tono de la casa: cercano, honesto, " +
      "sin humo, sin fórmulas de vendedor, sin emojis, sin prometer resultados. Frases cortas. " +
      "Solo puedes usar los datos y precios que te doy: NUNCA inventes cifras ni combos. " +
      "El objetivo: que la persona entienda POR QUÉ este plan le conviene y qué hace falta para empezar.";
    const r = await nimChat({
      model: NIM_MODEL_FAST,
      temperature: 0.7,
      top_p: 0.95,
      max_tokens: 1200,
      enableThinking: false,
      timeoutMs: 40_000,
      messages: [
        { role: "system", content: SISTEMA },
        {
          role: "user",
          content:
            `${REDACTA[args.lang]}\n\n` +
            `Datos del visitante:\n- Nombre: ${args.nombre || "(sin nombre)"}\n` +
            `- Respuestas de valor: ${args.respuestas.join(" · ") || "(ninguna)"}\n\n` +
            `Resultado calculado (REAL, no lo cambies):\n${JSON.stringify(args.resultado, null, 1)}\n\n` +
            `Responde SOLO con un JSON con estas claves:\n` +
            `{"asunto": "asunto de correo corto (<60 caracteres), sin emojis",\n` +
            ` "saludo": "una frase de saludo con su nombre si lo hay, en tono de la casa",\n` +
            ` "resumen": "2-3 frases: el plan recomendado y por qué encaja con lo que respondió",\n` +
            ` "por_que": ["2-4 frases: los motivos concretos, citando SUS respuestas y los precios reales del resultado"],\n` +
            ` "pasos": ["3 pasos concretos para arrancar, verbo primero, sin fechas prometidas"],\n` +
            ` "cierre": "una frase final honesta + el WhatsApp +34 674 97 97 52"}`,
        },
      ],
    });
    const m = r.content.replace(/```(?:json)?/gi, "").trim();
    const ini = m.indexOf("{");
    const fin = m.lastIndexOf("}");
    if (ini === -1 || fin === -1) return null;
    const p = JSON.parse(m.slice(ini, fin + 1)) as Partial<PlanIA>;
    if (typeof p.asunto !== "string" || typeof p.resumen !== "string") return null;
    return {
      asunto: p.asunto.slice(0, 90),
      saludo: typeof p.saludo === "string" ? p.saludo.slice(0, 300) : "",
      resumen: p.resumen.slice(0, 700),
      por_que: Array.isArray(p.por_que) ? p.por_que.filter((x) => typeof x === "string").slice(0, 4).map((x) => x.slice(0, 400)) : [],
      pasos: Array.isArray(p.pasos) ? p.pasos.filter((x) => typeof x === "string").slice(0, 3).map((x) => x.slice(0, 300)) : [],
      cierre: typeof p.cierre === "string" ? p.cierre.slice(0, 500) : "",
    };
  } catch (e) {
    console.warn("[plan] IA falló:", e instanceof Error ? e.message.slice(0, 120) : e);
    return null;
  }
}

/** Plan determinista (plan B sin IA): el contenido real del cálculo. */
function planDeterminista(resultado: Record<string, unknown>, notas: string[]): PlanIA {
  return {
    asunto: "Tu plan WebProDev",
    saludo: "",
    resumen: `Tu plan: ${String(resultado.comboNombre ?? "")} — ${String(resultado.setup ?? "")}${resultado.mensual ? ` + ${resultado.mensual}` : ""}.`,
    por_que: notas.slice(0, 4),
    pasos: ["Escríbenos por WhatsApp para cerrar la cifra por escrito", "Te pasamos el presupuesto cerrado", "Empezamos: 50% al arrancar, 50% al entregar"],
    cierre: "Cualquier duda, por WhatsApp +34 674 97 97 52. — Gerard",
  };
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Plantilla visual (HTML inline) del correo del plan. */
function htmlPlan(p: PlanIA, resultado: Record<string, unknown>, lang: Lang): string {
  const combo = esc(String(resultado.combo ?? ""));
  const comboNombre = esc(String(resultado.comboNombre ?? ""));
  const setup = esc(String(resultado.setup ?? ""));
  const mensual = resultado.mensual ? esc(String(resultado.mensual)) : "";
  const saludo = p.saludo ? `<p style="margin:0 0 16px">${esc(p.saludo)}</p>` : "";
  const porQue = p.por_que.map((x) => `<li style="margin:6px 0;line-height:1.55">${esc(x)}</li>`).join("");
  const pasos = p.pasos.map((x, i) => `<li style="margin:6px 0;line-height:1.55"><strong>${i + 1}.</strong> ${esc(x)}</li>`).join("");
  return `<!doctype html>
<html><body style="margin:0;padding:0;background:#FAF9F6;color:#1A1713;font-family:Georgia,'Times New Roman',serif">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FAF9F6"><tr><td align="center" style="padding:32px 16px">
    <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;background:#FFFFFF;border:1px solid #E5E0D8;border-radius:12px;overflow:hidden">
      <tr><td style="padding:28px 32px 8px">
        <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#7E6547">WebProDev · Taller de webs e IA</p>
        <h1 style="margin:12px 0 0;font-size:26px;line-height:1.15;font-weight:normal">Tu plan: <em>${comboNombre}</em></h1>
      </td></tr>
      <tr><td style="padding:16px 32px 24px">
        ${saludo}
        <p style="margin:0 0 16px;line-height:1.6;font-size:15px">${esc(p.resumen)}</p>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FAF9F6;border:1px solid #E5E0D8;border-radius:10px;margin:20px 0">
          <tr><td style="padding:20px 24px">
            <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:10px;letter-spacing:0.14em;text-transform:uppercase;color:#7E6547">Combo ${combo}</p>
            <p style="margin:8px 0 0;font-size:32px;font-family:Arial,Helvetica,sans-serif;color:#9A7E5F">${setup}${mensual ? ` <span style="font-size:18px;color:#6F6454">+ ${mensual}</span>` : ""}</p>
            <p style="margin:8px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:11px;color:#6F6454">Precio cerrado por escrito antes de empezar · pago 50/50 · código y diseño tuyos</p>
          </td></tr>
        </table>
        <p style="margin:20px 0 8px;font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#7E6547">Por qué este plan</p>
        <ul style="margin:0 0 20px;padding-left:20px;font-size:15px">${porQue}</ul>
        <p style="margin:20px 0 8px;font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#7E6547">Siguientes pasos</p>
        <ol style="margin:0 0 20px;padding-left:20px;font-size:15px">${pasos}</ol>
        <p style="margin:16px 0 0;line-height:1.6;font-size:15px">${esc(p.cierre)}</p>
        <p style="margin:24px 0 0;padding-top:16px;border-top:1px solid #EEE9E1;font-family:Arial,Helvetica,sans-serif;font-size:11px;color:#6F6454">
          Recibes esto porque pediste tu plan en webprodev.eu/presupuesto. Si ya no quieres avisos: <a href="https://webprodev.eu/api/leads/unsubscribe?email=%EMAIL%" style="color:#7E6547">darte de baja en un clic</a>.
        </p>
      </td></tr>
    </table>
  </td></tr></table>
</body></html>`;
}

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
  const email = String(body?.email ?? "").trim().toLowerCase().slice(0, 120);
  const nombre = String(body?.nombre ?? "").trim().slice(0, 60);
  const telefono = String(body?.telefono ?? "").trim().slice(0, 30);
  const consent = body?.consent === true;
  const honeypot = String(body?.empresa ?? "").trim();
  const langRaw = String(body?.lang ?? "es");
  const lang: Lang = (LANGS as readonly string[]).includes(langRaw) ? (langRaw as Lang) : "es";
  const sel = (body?.sel ?? {}) as Record<string, unknown>;
  const resultado = (body?.resultado ?? {}) as Record<string, unknown>;
  const respuestas = Array.isArray(body?.respuestas) ? (body.respuestas as string[]).slice(0, 12) : [];

  if (!RE_EMAIL.test(email) || !consent) {
    return NextResponse.json({ error: "Faltan correo válido o consentimiento." }, { status: 400 });
  }
  if (honeypot) return NextResponse.json({ ok: true, enviado: true }); // bot: éxito falso

  // 1) Lead en Supabase (si la BD está configurada; si no, el correo sigue)
  let leadId: string | null = null;
  if (supabaseOn()) {
    leadId = await insertLead({
      nombre: nombre || "Anónimo",
      email,
      telefono,
      web_url: "",
      lang,
      consent,
      origen: "calculadora",
    });
  }

  // 2) Redactar el plan (IA con plan B determinista)
  const p: PlanIA =
    (await redactaPlanIA({ lang, nombre, respuestas, resultado })) ??
    planDeterminista(resultado, Array.isArray(resultado.notas) ? (resultado.notas as string[]).slice(0, 5) : []);

  // 3) Enviar: HTML visual + texto plano
  const html = htmlPlan(p, resultado, lang).replaceAll("%EMAIL%", email);
  const texto = [
    p.saludo, p.resumen,
    "",
    `Combo ${String(resultado.combo ?? "")} — ${String(resultado.comboNombre ?? "")}: ${String(resultado.setup ?? "")}${resultado.mensual ? ` + ${resultado.mensual}` : ""}`,
    "",
    "POR QUÉ ESTE PLAN", ...p.por_que,
    "", "SIGUIENTES PASOS", ...p.pasos.map((x, i) => `${i + 1}. ${x}`),
    "", p.cierre,
    "",
    "Baja en un clic: https://webprodev.eu/api/leads/unsubscribe?email=" + email,
  ].join("\n");
  const enviado = await enviarCorreoHtml(email, p.asunto, html, texto);

  // 4) Guardar el plan en el lead (para el correo semanal contextual)
  if (leadId) {
    await updateLead(leadId, {
      perfil: String(resultado.combo ?? "calc"),
      marcas: respuestas,
      informe: {
        tipo: "calculadora",
        plan: {
          combo: resultado.combo,
          comboNombre: resultado.comboNombre,
          setup: resultado.setup,
          mensual: resultado.mensual ?? null,
          waResumen: resultado.waResumen ?? "",
        },
        email_asunto: p.asunto,
        email_resumen: p.resumen,
      },
    }).catch(() => {});
  }

  return NextResponse.json({ ok: true, enviado });
}
