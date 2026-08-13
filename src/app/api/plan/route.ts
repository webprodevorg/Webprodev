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
  /** v3.68: una explicación personalizada POR CADA línea del desglose. */
  lineas: string[];
  pasos: string[];
  cierre: string;
};

/** La IA redacta el plan a partir de las respuestas y el resultado real.
    v3.68 (Gerard): el correo DEBE sonar a persona — a Gerard, el artesano
    de Cardedeu — no a newsletter de agencia. Reglas duras + ejemplo. */
async function redactaPlanIA(args: {
  lang: Lang; nombre: string;
  respuestas: string[]; resultado: Record<string, unknown>;
}): Promise<PlanIA | null> {
  try {
    const SISTEMA =
      "Eres Gerard, el artesano de las webs de Cardedeu. Escribes un correo personal a alguien que acaba de " +
      "usar tu calculadora de presupuestos. ESCRIBES COMO HABLAS: como una carta breve o un WhatsApp largo a un " +
      "vecino que te ha pedido consejo. Frases cortas. Palabras de la calle, en plata. Cero humo.\n\n" +
      "REGLAS DURAS (incumplir cualquiera invalida el correo):\n" +
      "- PROHIBIDO sonar a sistema o agencia: nada de «nos complace», «nuestro equipo», «gracias por tu interés», " +
      "«esperamos que este correo te encuentre bien», «no dudes en contactarnos», «soluciones integrales», " +
      "«sinergias», «disruptivo», «optimizar», «increíble», «espectacular».\n" +
      "- PROHIBIDO emojis, exclamaciones de vendedor, preguntas de teleoperador al final, y prometer resultados " +
      "(«con esto venderás más»).\n" +
      "- Habla en PRIMERA PERSONA SINGULAR («te lo he calculado», «lo que yo haría»). Eres una persona, no un equipo.\n" +
      "- HONESTIDAD RADICAL: si sus respuestas sugieren que NO le conviene este plan, dilo con naturalidad (" +
      "«si al final no te cuadra, me lo dices y tan contentos»). No inventes NUNCA cifras ni combos: usa solo " +
      "los del resultado que te dan, tal cual.\n" +
      "- CERCANÍA DE PUEBLO: de tú a tú, sin gurús, sin postureo. Puedes empezar con un «Hola Marta, soy Gerard.» " +
      "y usar expresiones naturales («mira», «en plata», «vamos a ver») sin abusar.\n" +
      "- El asunto: corto, en mayúsculas de frase normal, como lo escribiría una persona (" +
      "«Tu plan para la clínica, Marta»), NUNCA con corchetes ni [PLANTILLA] ni «Newsletter». " +
      "Usa el nombre O el sector, NO los dos repetidos: nunca escribas el nombre dos veces en el asunto.\n" +
      "- ESTRUCTURA: saludo con su nombre si lo hay → resumen de 2-3 frases → «por qué» citando SUS respuestas y " +
      "los precios reales → «lineas»: UNA frase corta y personalizada POR CADA línea del desglose — el número " +
      "de entradas de «lineas» debe ser EXACTAMENTE igual al número de líneas del desglose (ni una más ni una " +
      "menos); explica qué cubre ESA línea y por qué está en SU caso, sin repetir el concepto tal cual → 3 " +
      "pasos concretos y verbo primero → cierre honesto con tu WhatsApp +34 674 97 97 52 y firmado «— Gerard».\n" +
      "- ESPECÍFICO, NUNCA PLANTILLA (regla de oro): este correo es para ESTA persona y ESTE caso. Si dos " +
      "personas respondieran distinto, el correo debe ser distinto. Prohibido frases que valdrían para " +
      "cualquiera («tu web necesita una presencia online», «adaptamos soluciones a tus necesidades»): " +
      "concreta con SU sector, SUS respuestas y SUS cifras (p. ej. «tu clínica», «el botón de cita», «el " +
      "arranque de 400€»). No copies el ejemplo: úsalo solo como guía de tono.";
    const r = await nimChat({
      model: NIM_MODEL_FAST,
      temperature: 0.8,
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
            `EJEMPLO DEL TONO (castellano; tradúcelo al idioma pedido manteniendo el mismo aire):\n` +
            `Datos: Marta, clínica dental, «la web no convierte», llegan por Google, lo quiere ya, 300-500€/mes, resultado C1 (400€ arranque + 300€/mes, primer mes 150€).\n` +
            `→ asunto: "Tu plan para la clínica, Marta"\n` +
            `→ saludo: "Hola Marta, soy Gerard. He visto lo que has calculado y te lo cuento en plata."\n` +
            `→ resumen: "Para tu caso — clínica dental, con pacientes que llegan buscando en Google — el plan que encaja es el C1: la web con citas online más 2 vídeos al mes. Sale a 300€/mes, y el primer mes a 150€."\n` +
            `→ por_que: ["Me dijiste que la web no os convierte: el teléfono y el botón de cita a la vista, más un asistente que propone cita 24/7, es lo que recupera al paciente que hoy se va.", "Me dijiste que os encuentran por Google: la web irá con SEO local y datos estructurados para que os encuentren a ti, no al de al lado.", "El precio es el público y cerrado por escrito: 400€ de arranque + 300€/mes, y el primer mes de C1 a 150€. Sin sorpresas."]\n` +
            `→ pasos: ["Escríbeme por WhatsApp y te preparo el presupuesto cerrado", "Lo firmamos y arrancamos (50% al empezar)", "En 7 días laborables la web está viva y el primer vídeo, en marcha"]\n` +
            `→ lineas: ["El arranque de 400€ es la web entera a medida — diseño, código, citas online y el asistente que contesta a los pacientes por las noches.", "Los 300€/mes son la web viva: hosting, seguridad y soporte por WhatsApp, más 2 vídeos al mes para redes.", "Y el primer mes te sale a 150€, porque el primer mes de C1 lo hacemos a mitad."]\n` +
            `→ cierre: "Sin humo: si al final no te cuadra, me lo dices y tan contentos. Cualquier cosa, mi WhatsApp es +34 674 97 97 52. — Gerard"\n\n` +
            `Responde SOLO con un JSON con estas claves:\n` +
            `{"asunto": "...", "saludo": "...", "resumen": "...", "por_que": ["..."], "lineas": ["...tantas como líneas del desglose..."], "pasos": ["..."], "cierre": "..."}`,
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
      lineas: Array.isArray(p.lineas) ? p.lineas.filter((x) => typeof x === "string").map((x) => x.slice(0, 300)) : [],
      pasos: Array.isArray(p.pasos) ? p.pasos.filter((x) => typeof x === "string").slice(0, 3).map((x) => x.slice(0, 300)) : [],
      cierre: typeof p.cierre === "string" ? p.cierre.slice(0, 500) : "",
    };
  } catch (e) {
    console.warn("[plan] IA falló:", e instanceof Error ? e.message.slice(0, 120) : e);
    return null;
  }
}

/** Plan determinista (plan B sin IA): el contenido real del cálculo,
    escrito en el tono de la casa (v3.68: humano, primera persona).
    Las notas de cada línea salen de las condiciones reales del combo. */
function planDeterminista(resultado: Record<string, unknown>, notas: string[]): PlanIA {
  const combo = String(resultado.combo ?? "");
  const comboNombre = String(resultado.comboNombre ?? "");
  const setup = String(resultado.setup ?? "");
  const mensual = resultado.mensual ? ` + ${String(resultado.mensual)}` : "";
  const lineas = Array.isArray(resultado.lineas)
    ? (resultado.lineas as { concepto?: string; precio?: string }[])
    : [];
  return {
    asunto: `Tu plan (${combo}) — tal como lo has calculado`,
    saludo: "Hola, soy Gerard. Te dejo el plan que has calculado, en plata.",
    resumen: `El combo ${combo} (${comboNombre}) es el que encaja con lo que has respondido: ${setup}${mensual}. El precio es el público, cerrado por escrito antes de empezar.`,
    por_que: notas.slice(0, 4),
    lineas: lineas.map((l) => `${String(l.concepto ?? "")}: ${String(l.precio ?? "")}.`),
    pasos: [
      "Escríbeme por WhatsApp y te preparo el presupuesto cerrado",
      "Lo firmamos y arrancamos (50% al empezar, 50% al entregar)",
      "En 7 días laborables está entregado",
    ],
    cierre: "Si al final no te cuadra, me lo dices y tan contentos. Mi WhatsApp: +34 674 97 97 52. — Gerard",
  };
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Plantilla visual (HTML inline) del correo del plan.
    v3.68: el desglose se dibuja como una factura — cada línea con su
    explicación personalizada debajo, y el total en grande. */
function htmlPlan(p: PlanIA, resultado: Record<string, unknown>, lang: Lang): string {
  const combo = esc(String(resultado.combo ?? ""));
  const comboNombre = esc(String(resultado.comboNombre ?? ""));
  const setup = esc(String(resultado.setup ?? ""));
  const mensual = resultado.mensual ? esc(String(resultado.mensual)) : "";
  const saludo = p.saludo ? `<p style="margin:0 0 16px">${esc(p.saludo)}</p>` : "";
  const porQue = p.por_que.map((x) => `<li style="margin:6px 0;line-height:1.55">${esc(x)}</li>`).join("");
  const pasos = p.pasos.map((x, i) => `<li style="margin:6px 0;line-height:1.55"><strong>${i + 1}.</strong> ${esc(x)}</li>`).join("");

  /* ── El desglose, línea a línea (v3.68) ── */
  const lineas = Array.isArray(resultado.lineas) ? (resultado.lineas as { concepto?: string; precio?: string }[]) : [];
  const filasDesglose = lineas.map((l, i) => {
    const concepto = esc(String(l.concepto ?? ""));
    const precio = esc(String(l.precio ?? ""));
    const nota = p.lineas[i] ? `<p style="margin:2px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:11px;color:#6F6454;font-style:italic">${esc(p.lineas[i])}</p>` : "";
    return (
      `<tr>` +
      `<td style="padding:10px 0;border-bottom:1px solid #EEE9E1;vertical-align:top">` +
      `<p style="margin:0;font-size:14px;line-height:1.45">${concepto}</p>${nota}` +
      `</td>` +
      `<td style="padding:10px 0 10px 16px;border-bottom:1px solid #EEE9E1;text-align:right;vertical-align:top;white-space:nowrap">` +
      `<p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:15px;font-weight:600;color:#1A1713">${precio}</p>` +
      `</td>` +
      `</tr>`
    );
  }).join("");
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
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FAF9F6;border:1px solid #E5E0D8;border-radius:10px;margin:20px 0;overflow:hidden">
          <tr><td style="padding:18px 24px 14px">
            <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:10px;letter-spacing:0.14em;text-transform:uppercase;color:#7E6547">Combo ${combo} · el desglose, línea a línea</p>
          </td></tr>
          <tr><td style="padding:0 24px">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
              ${filasDesglose || `<tr><td style="padding:10px 0;border-bottom:1px solid #EEE9E1"><p style="margin:0;font-size:14px">Plan completo</p></td><td style="padding:10px 0 10px 16px;border-bottom:1px solid #EEE9E1;text-align:right;white-space:nowrap"><p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:15px;font-weight:600">${setup}</p></td></tr>`}
              <tr>
                <td style="padding:14px 0 16px;vertical-align:bottom">
                  <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#7E6547">Total</p>
                  <p style="margin:0 0 2px;font-family:Arial,Helvetica,sans-serif;font-size:10px;color:#6F6454">Precio cerrado por escrito · pago 50/50 · código y diseño tuyos</p>
                </td>
                <td style="padding:14px 0 16px 16px;text-align:right;vertical-align:bottom;white-space:nowrap">
                  <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:30px;font-weight:600;color:#9A7E5F;line-height:1.1">${setup}</p>
                  ${mensual ? `<p style="margin:2px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:15px;font-weight:600;color:#6F6454">+ ${mensual}</p>` : ""}
                </td>
              </tr>
            </table>
          </td></tr>
        </table>
        <p style="margin:20px 0 8px;font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#7E6547">Por qué este plan</p>
        <ul style="margin:0 0 20px;padding-left:20px;font-size:15px">${porQue}</ul>
        <p style="margin:20px 0 8px;font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#7E6547">Siguientes pasos</p>
        <ol style="margin:0 0 20px;padding-left:20px;font-size:15px">${pasos}</ol>
        <p style="margin:16px 0 0;line-height:1.6;font-size:15px">${esc(p.cierre)}</p>
        <p style="margin:20px 0 0;font-family:Georgia,serif;font-size:13px;color:#1A1713">Gerard — Cardedeu · webprodev.eu</p>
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
  const lineas = Array.isArray(resultado.lineas) ? (resultado.lineas as { concepto?: string; precio?: string }[]) : [];
  const texto = [
    p.saludo, p.resumen,
    "",
    `Combo ${String(resultado.combo ?? "")} — ${String(resultado.comboNombre ?? "")}`,
    ...lineas.map((l, i) => `  · ${String(l.concepto ?? "")}: ${String(l.precio ?? "")}${p.lineas[i] ? ` — ${p.lineas[i]}` : ""}`),
    `  TOTAL: ${String(resultado.setup ?? "")}${resultado.mensual ? ` + ${String(resultado.mensual)}` : ""}`,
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
          lineas: resultado.lineas ?? [],
          waResumen: resultado.waResumen ?? "",
        },
        email_asunto: p.asunto,
        email_resumen: p.resumen,
        email_lineas: p.lineas,
      },
    }).catch(() => {});
  }

  return NextResponse.json({ ok: true, enviado });
}
