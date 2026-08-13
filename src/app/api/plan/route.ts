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
  /** v3.69: texto de introducción — qué es este combo y qué incluye. */
  intro: string;
  /** v3.69: por qué este combo y no uno más barato ni uno más caro. */
  alternativas: string;
  /** v3.68: una explicación personalizada POR CADA línea del desglose. */
  lineas: string[];
  pasos: string[];
  cierre: string;
};

/** v3.69.1 (medido en producción): el modelo a veces se corrige en voz
    alta dentro del texto («el usuario está solicitando que eu escreva…»).
    Se limpia por si la regla del prompt fallara: fuera reflexiones,
    balbuceos y texto que no sea del correo. */
function limpiaAutoCorreccion(s: string): string {
  return s
    .replace(/^\s*(?:el usuario|the user|o usu[áa]rio|der benutzer|l'utilisateur|il visitatore)[^.]*\./gi, " ")
    .replace(/\b(?:um+|umm+|em+|emm+|eh+|hmm+)\b/gi, " ")
    .replace(/\b(?:deixa eu|vou escrever|let me|ich schreibe|je vais écrire)\b[^.]*\./gi, " ")
    .replace(/\s{2,}/g, " ")
    .trim();
}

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
      "- ESTRUCTURA del correo (en este orden):\n" +
      "  1) saludo con su nombre si lo hay.\n" +
      "  2) intro: UN párrafo de 3-5 frases en prosa que explique QUÉ ES este combo, QUÉ INCLUYE exactamente " +
      "y PARA QUIÉN es. En palabras de la calle, sin tecnicismos («es la web entera a medida, con el " +
      "asistente que contesta a tus pacientes por la noche, y te la entrego lista»).\n" +
      "  3) alternativas: UN párrafo de 3-4 frases que explique POR QUÉ ESTE COMBO Y NO uno más barato ni " +
      "uno más caro, comparando con la TARIFA que te doy y con SU caso. Honesto de verdad: si el más " +
      "barato le sirve, dilo sin rodeos («si solo necesitas una página simple para dar confianza, la " +
      "landing de 600€ te sobra»); si el más caro no le aporta, dilo también.\n" +
      "  4) lineas: UNA frase corta y personalizada POR CADA línea del desglose — el número de entradas " +
      "debe ser EXACTAMENTE igual al número de líneas del desglose (ni una más ni una menos); explica " +
      "qué cubre ESA línea y por qué está en SU caso, sin repetir el concepto tal cual.\n" +
      "  5) pasos: 3 pasos concretos y verbo primero.\n" +
      "  6) cierre honesto con tu WhatsApp +34 674 97 97 52 y firmado «— Gerard».\n" +
      "- ESPECÍFICO, NUNCA PLANTILLA (regla de oro): este correo es para ESTA persona y ESTE caso. Si dos " +
      "personas respondieran distinto, el correo debe ser distinto. Prohibido frases que valdrían para " +
      "cualquiera («tu web necesita una presencia online», «adaptamos soluciones a tus necesidades»): " +
      "concreta con SU sector, SUS respuestas y SUS cifras (p. ej. «tu clínica», «el botón de cita», «el " +
      "arranque de 400€»). No copies el ejemplo: úsalo solo como guía de tono.\n" +
      "- SALIDA LIMPIA (regla dura, medido en producción): contesta EXCLUSIVAMENTE con el JSON pedido. " +
      "PROHIBIDO cualquier texto fuera del JSON, cualquier auto-corrección o ensayo en voz alta " +
      "(«el usuario está solicitando…», «deixa eu», «vou escrever», «ummm», «espera», «let me…»). " +
      "Si te equivocas a mitad, vuelve a empezar el JSON desde cero, entero y limpio. El contenido de " +
      "cada campo del JSON DEBE ser texto final de correo, nunca reflexiones ni diálogo contigo mismo.";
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
            `TARIFA COMPLETA (la única fuente de precios; la usarás para comparar en «alternativas», pero el plan elegido es SOLO el del resultado):\n` +
            `A: web a medida a pago único — landing 600€, con funciones 1.200€, con IA a medida desde 2.500€ (50% al empezar, 50% al entregar).\n` +
            `B: web + mantenimiento — 400€ de arranque + 100€/mes (hosting, seguridad, soporte WhatsApp, 2 cambios pequeños/mes; primer mes gratis).\n` +
            `C1: web + 2 vídeos/mes — 300€/mes (primer mes a 150€), arranque 400€.\n` +
            `C2: web + 3 vídeos/mes — 400€/mes, arranque 400€.\n` +
            `C4: solo 2 vídeos/mes, sin web — 250€/mes.\n` +
            `D: prueba suelta (un vídeo o una mejora) — 90€.\n\n` +
            `Datos del visitante:\n- Nombre: ${args.nombre || "(sin nombre)"}\n` +
            `- Respuestas de valor: ${args.respuestas.join(" · ") || "(ninguna)"}\n\n` +
            `Resultado calculado (REAL, no lo cambies):\n${JSON.stringify(args.resultado, null, 1)}\n\n` +
            `EJEMPLO DEL TONO (castellano; tradúcelo al idioma pedido manteniendo el mismo aire):\n` +
            `Datos: Marta, clínica dental, «la web no convierte», llegan por Google, lo quiere ya, 300-500€/mes, resultado C1 (400€ arranque + 300€/mes, primer mes 150€).\n` +
            `→ asunto: "Tu plan para la clínica, Marta"\n` +
            `→ saludo: "Hola Marta, soy Gerard. He visto lo que has calculado y te lo cuento en plata."\n` +
            `→ intro: "El C1 es la web a medida con el asistente que propone citas 24/7 (en tu caso, clínica dental: los pacientes no esperan a que abras), más 2 vídeos al mes para redes. Incluye la web entera: diseño, código, citas online, SEO local y los dos vídeos mensuales — y yo me encargo de que todo siga vivo."\n` +
            `→ alternativas: "¿Por qué este y no otro? Más barato sería el B (400€ + 100€/mes): te hace la web y la cuida, pero sin vídeos ni asistente — si en tu caso los vídeos no aportan, ese es un acierto y te lo diría. Más caro, el C2 (400€/mes): añade un tercer vídeo mensual, que solo merece la pena cuando la constancia manda mucho. Para lo que me contaste — que la web no os convierte y os encuentran por Google — el C1 es donde el dinero trabaja: cita online + asistente + presencia semanal."\n` +
            `→ pasos: ["Escríbeme por WhatsApp y te preparo el presupuesto cerrado", "Lo firmamos y arrancamos (50% al empezar)", "En 7 días laborables la web está viva y el primer vídeo, en marcha"]\n` +
            `→ lineas: ["El arranque de 400€ es la web entera a medida — diseño, código, citas online y el asistente que contesta a los pacientes por las noches.", "Los 300€/mes son la web viva: hosting, seguridad y soporte por WhatsApp, más 2 vídeos al mes para redes.", "Y el primer mes te sale a 150€, porque el primer mes de C1 lo hacemos a mitad."]\n` +
            `→ cierre: "Sin humo: si al final no te cuadra, me lo dices y tan contentos. Cualquier cosa, mi WhatsApp es +34 674 97 97 52. — Gerard"\n\n` +
            `Responde SOLO con un JSON con estas claves:\n` +
            `{"asunto": "...", "saludo": "...", "intro": "...", "alternativas": "...", "lineas": ["...tantas como líneas del desglose..."], "pasos": ["..."], "cierre": "..."}`,
        },
      ],
    });
    const m = r.content.replace(/```(?:json)?/gi, "").trim();
    const ini = m.indexOf("{");
    const fin = m.lastIndexOf("}");
    if (ini === -1 || fin === -1) return null;
    const p = JSON.parse(m.slice(ini, fin + 1)) as Partial<PlanIA>;
    if (typeof p.asunto !== "string" || typeof p.intro !== "string") return null;
    const limpia = (x: unknown, max: number) => (typeof x === "string" ? limpiaAutoCorreccion(x).slice(0, max) : "");
    return {
      asunto: limpia(p.asunto, 90),
      saludo: limpia(p.saludo, 300),
      intro: limpia(p.intro, 900),
      alternativas: limpia(p.alternativas, 900),
      lineas: Array.isArray(p.lineas) ? p.lineas.filter((x) => typeof x === "string").map((x) => limpiaAutoCorreccion(x).slice(0, 300)) : [],
      pasos: Array.isArray(p.pasos) ? p.pasos.filter((x) => typeof x === "string").map((x) => limpiaAutoCorreccion(x).slice(0, 300)).slice(0, 3) : [],
      cierre: limpia(p.cierre, 500),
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
    intro: `El ${combo} (${comboNombre}) es lo que encaja con lo que has respondido: ${setup}${mensual}. Incluye lo que ves en el desglose de abajo, con el precio público y cerrado por escrito antes de empezar.`,
    alternativas: notas.slice(0, 4).join(" "),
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
    v3.69: texto de introducción (qué es y por qué este) + desglose visual
    tipo factura: cada línea con su número, su explicación y su precio en
    una pastilla; el total destacado en caja oscura. */
function htmlPlan(p: PlanIA, resultado: Record<string, unknown>, lang: Lang): string {
  const combo = esc(String(resultado.combo ?? ""));
  const comboNombre = esc(String(resultado.comboNombre ?? ""));
  const setup = esc(String(resultado.setup ?? ""));
  const mensual = resultado.mensual ? esc(String(resultado.mensual)) : "";
  const saludo = p.saludo ? `<p style="margin:0 0 16px">${esc(p.saludo)}</p>` : "";
  const intro = p.intro ? `<p style="margin:0 0 18px;font-size:15.5px;line-height:1.7;color:#2A2620">${esc(p.intro)}</p>` : "";
  const alternativas = p.alternativas ? (
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 24px"><tr><td style="background:#F7F1E7;border-left:3px solid #C9A87C;border-radius:8px;padding:14px 18px">` +
    `<p style="margin:0 0 4px;font-family:Arial,Helvetica,sans-serif;font-size:10px;letter-spacing:0.14em;text-transform:uppercase;color:#7E6547">¿Y por qué este y no otro?</p>` +
    `<p style="margin:0;font-size:14.5px;line-height:1.65;color:#2A2620">${esc(p.alternativas)}</p>` +
    `</td></tr></table>`
  ) : "";
  const pasos = p.pasos.map((x, i) => `<li style="margin:6px 0;line-height:1.55"><strong>${i + 1}.</strong> ${esc(x)}</li>`).join("");

  /* ── El desglose visual (v3.69): número en círculo + concepto + precio ── */
  const lineas = Array.isArray(resultado.lineas) ? (resultado.lineas as { concepto?: string; precio?: string }[]) : [];
  const filasDesglose = lineas.map((l, i) => {
    const concepto = esc(String(l.concepto ?? ""));
    const precio = esc(String(l.precio ?? ""));
    const nota = p.lineas[i] ? `<p style="margin:3px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:11px;line-height:1.5;color:#6F6454;font-style:italic">${esc(p.lineas[i])}</p>` : "";
    return (
      `<tr>` +
      `<td style="padding:12px 0;border-bottom:1px solid #F0EBE2;vertical-align:top;width:30px">` +
      `<span style="display:inline-block;width:24px;height:24px;line-height:24px;border-radius:50%;background:#FAF9F6;border:1px solid #D8CDBB;font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:700;color:#7E6547;text-align:center">${i + 1}</span>` +
      `</td>` +
      `<td style="padding:12px 0 12px 12px;border-bottom:1px solid #F0EBE2;vertical-align:top">` +
      `<p style="margin:0;font-size:14.5px;line-height:1.45;color:#1A1713">${concepto}</p>${nota}` +
      `</td>` +
      `<td style="padding:12px 0 12px 16px;border-bottom:1px solid #F0EBE2;text-align:right;vertical-align:top;white-space:nowrap">` +
      `<span style="display:inline-block;background:#F2EBDD;border:1px solid #E2D5BD;border-radius:999px;padding:5px 12px;font-family:Arial,Helvetica,sans-serif;font-size:14px;font-weight:700;color:#7E6547">${precio}</span>` +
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
        ${intro}
        ${alternativas}
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FAF9F6;border:1px solid #E5E0D8;border-radius:10px;margin:0 0 24px;overflow:hidden">
          <tr><td style="padding:18px 24px 14px">
            <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:10px;letter-spacing:0.14em;text-transform:uppercase;color:#7E6547">Combo ${combo} · el desglose</p>
          </td></tr>
          <tr><td style="padding:0 24px">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
              ${filasDesglose || `<tr><td style="padding:10px 0;border-bottom:1px solid #F0EBE2"><p style="margin:0;font-size:14px">Plan completo</p></td><td style="padding:10px 0 10px 16px;border-bottom:1px solid #F0EBE2;text-align:right;white-space:nowrap"><span style="display:inline-block;background:#F2EBDD;border:1px solid #E2D5BD;border-radius:999px;padding:5px 12px;font-family:Arial,Helvetica,sans-serif;font-size:14px;font-weight:700;color:#7E6547">${setup}</span></td></tr>`}
              <tr>
                <td colspan="2" style="padding:16px 0 18px">
                  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#1A1713;border-radius:10px">
                    <tr>
                      <td style="padding:16px 20px">
                        <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:10px;letter-spacing:0.14em;text-transform:uppercase;color:#C9A87C">Total · precio cerrado por escrito</p>
                        <p style="margin:6px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:30px;font-weight:700;color:#FAF9F6;line-height:1.1">${setup}</p>
                        ${mensual ? `<p style="margin:4px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:16px;font-weight:600;color:#C9A87C">+ ${mensual}</p>` : ""}
                        <p style="margin:8px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:10.5px;color:#A79B8A">Pago 50/50 · código y diseño tuyos</p>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
            </table>
          </td></tr>
        </table>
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
    p.saludo, p.intro,
    "",
    `¿Y POR QUÉ ESTE Y NO OTRO?\n${p.alternativas}`,
    "",
    `EL DESGLOSE (combo ${String(resultado.combo ?? "")} — ${String(resultado.comboNombre ?? "")})`,
    ...lineas.map((l, i) => `  · ${String(l.concepto ?? "")}: ${String(l.precio ?? "")}${p.lineas[i] ? ` — ${p.lineas[i]}` : ""}`),
    `  TOTAL: ${String(resultado.setup ?? "")}${resultado.mensual ? ` + ${String(resultado.mensual)}` : ""}`,
    "",
    "SIGUIENTES PASOS", ...p.pasos.map((x, i) => `${i + 1}. ${x}`),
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
        email_intro: p.intro,
        email_alternativas: p.alternativas,
        email_lineas: p.lineas,
      },
    }).catch(() => {});
  }

  return NextResponse.json({ ok: true, enviado });
}
