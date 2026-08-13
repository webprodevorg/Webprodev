// ══ /api/cron/weekly — el correo personalizado de cada semana (v3.66) ══
// Cada lunes a las 8:00 (vercel.json → crons) la IA de NVIDIA (NIM) escribe
// UN mensaje a medida por lead — con su web, sus dolores marcados y su
// informe medido — y Resend lo envía. Nada de plantillas: cada texto sale
// de los datos reales de ese diagnóstico. Límite de seguridad: 15 correos
// por ejecución (cola de la casa: 2 proyectos/mes, no somos un mailer).
import { NextRequest, NextResponse } from "next/server";
import { leadsPendientes, updateLead } from "@/lib/supabase";
import { enviarCorreo, RESEND_FROM_NEWS } from "@/lib/email";
import { NIM_MODEL_FAST, nimChat } from "@/lib/nim";

export const dynamic = "force-dynamic";
export const maxDuration = 300;

function autorizado(req: NextRequest): boolean {
  const s = process.env.CRON_SECRET;
  if (!s) return false;
  const h = req.headers.get("authorization") ?? "";
  return h === `Bearer ${s}`;
}

const INSTRUCCION_LANG: Record<string, string> = {
  es: "Responde en castellano natural.",
  ca: "Respon en català natural.",
  en: "Reply in natural English.",
  it: "Rispondi in italiano naturale.",
  de: "Antworte auf natürlichem Deutsch.",
  fr: "Réponds en français naturel.",
};

type EmailIA = { subject: string; body: string };

/** La IA redacta el email con los datos REALES del lead. v3.67: soporta
    también los leads de la calculadora (informe.tipo === "calculadora"),
    que traen su plan en vez de un diagnóstico medido. */
async function redactaEmail(lead: Record<string, unknown>, lang: string): Promise<EmailIA | null> {
  const informe = lead.informe as {
    resumen?: string;
    secciones?: { cat: string; texto: string }[];
    tipo?: string;
    plan?: { combo?: string; comboNombre?: string; setup?: string; mensual?: string | null; waResumen?: string };
    email_resumen?: string;
  } | null;
  const esCalculadora = informe?.tipo === "calculadora";
  const resumen = esCalculadora
    ? `${informe?.plan?.comboNombre ?? ""} · ${informe?.plan?.setup ?? ""}${informe?.plan?.mensual ? ` + ${informe.plan.mensual}` : ""}. ${informe?.email_resumen ?? ""}`
    : informe?.resumen ?? "";
  const secciones = Array.isArray(informe?.secciones) ? informe.secciones : [];
  const marcas = Array.isArray(lead.marcas) ? (lead.marcas as string[]).join(", ") : "";
  const langIns = INSTRUCCION_LANG[lang] ?? INSTRUCCION_LANG.es;

  const SISTEMA =
    "Eres WebProDev, un estudio web independiente de Barcelona (Gerard) que atiende sobre todo a " +
    "clínicas dentales y negocios locales. Escribes correos CORTOS y PERSONALIZADOS, con el tono de " +
    "la casa: cercano, honesto, sin humo, sin fórmulas de vendedor, sin emojis, sin prometer " +
    "resultados. Máximo 120 palabras. El objetivo no es vender: es ser útil y quedar como alguien " +
    "de fiar. Incluye un consejo concreto basado en lo MEDIDO de su web y una invitación suave a " +
    "responder por WhatsApp (+34 674 97 97 52) o a repetir el diagnóstico en webprodev.eu/test. " +
    "Firma como Gerard.";

  try {
    const r = await nimChat({
      model: NIM_MODEL_FAST,
      temperature: 0.7,
      top_p: 0.95,
      max_tokens: 800,
      enableThinking: false, // el correo no necesita tesis: necesita tono
      timeoutMs: 45_000,
      messages: [
        { role: "system", content: SISTEMA },
        {
          role: "user",
          content:
            `${langIns}\n\nDatos reales del lead:\n` +
            `- Nombre: ${String(lead.nombre ?? "").slice(0, 60)}\n` +
            `- Origen: ${esCalculadora ? "calculadora de presupuestos (pidió su plan por correo)" : "diagnóstico de su web"}\n` +
            `- Web analizada: ${String(lead.web_url ?? "sin web").slice(0, 120)}\n` +
            `- Perfil: ${String(lead.perfil ?? "")}\n` +
            `- Respuestas / dolores: ${marcas || "ninguno"}\n` +
            `- Nota del test: ${String(lead.nota_test ?? "—")}\n` +
            `- Resumen del informe/plan: ${String(resumen).slice(0, 500)}\n` +
            `- Secciones del informe: ${secciones.map((s) => `${s.cat}: ${String(s.texto).slice(0, 140)}`).join(" | ").slice(0, 1200)}\n\n` +
            `Escribe SOLO un JSON con {"subject": "asunto corto (<60 caracteres)", "body": "texto plano con saludo y despedida de Gerard"}.`,
        },
      ],
    });
    const m = r.content.replace(/```(?:json)?/gi, "").trim();
    const ini = m.indexOf("{");
    const fin = m.lastIndexOf("}");
    if (ini === -1 || fin === -1) return null;
    const p = JSON.parse(m.slice(ini, fin + 1)) as Partial<EmailIA>;
    if (typeof p.subject !== "string" || typeof p.body !== "string") return null;
    return { subject: p.subject.slice(0, 80), body: p.body.slice(0, 2000) };
  } catch (e) {
    console.warn("[cron] redacción falló:", e instanceof Error ? e.message.slice(0, 120) : e);
    return null;
  }
}

export async function GET(req: NextRequest) {
  if (!autorizado(req)) {
    return NextResponse.json({ error: "no autorizado" }, { status: 401 });
  }
  const leads = await leadsPendientes(15, 7);
  let ok = 0;
  let fail = 0;
  for (const lead of leads) {
    const email = await redactaEmail(lead, String(lead.lang ?? "es"));
    if (!email) {
      console.warn(`[cron] lead ${String(lead.id).slice(0, 8)}: redacción IA falló (${String(lead.email)})`);
      fail++;
      continue;
    }
    console.info(`[cron] lead ${String(lead.id).slice(0, 8)}: redactado OK (${email.subject.slice(0, 60)}) → enviando a ${String(lead.email)}`);
    const enviado = await enviarCorreo(String(lead.email), email.subject, email.body, RESEND_FROM_NEWS); // v3.73: la newsletter sale de news@
    if (enviado) {
      await updateLead(String(lead.id), { email_enviado_at: new Date().toISOString() });
      ok++;
      console.info(`[cron] lead ${String(lead.id).slice(0, 8)}: enviado ✓`);
    } else {
      console.warn(`[cron] lead ${String(lead.id).slice(0, 8)}: Resend rechazó el envío (from=${RESEND_FROM_NEWS})`);
      fail++;
    }
    await new Promise((r) => setTimeout(r, 800)); // respiro entre envíos
  }
  return NextResponse.json({ ok, fail, total: leads.length });
}
