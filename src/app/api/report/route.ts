// ══ /api/report — el diagnóstico viaja SOLO por correo (v3.70, Gerard) ══
// El frontend nunca muestra el resultado: al terminar, el visitante deja
// su correo y aquí se construye un correo VISUAL con el mismo diseño que
// tenía el informe en pantalla (puntuaciones, categorías, hallazgos, plan)
// y se envía con Resend. Se guarda el lead en Supabase (origen "diagnostico").
import { NextRequest, NextResponse } from "next/server";
import { insertLead, supabaseOn, updateLead } from "@/lib/supabase";
import { enviarCorreoHtml, resendConfigurado } from "@/lib/email";
import { sintetiza } from "@/lib/tts";
import { guionIA, guionDiagnostico, sinTags } from "@/lib/guionIA";
import { avisaGerardAudio } from "@/lib/audioGerard";
import { CAT_LABEL, type Informe } from "@/lib/audit";
import { LANGS, type Lang } from "@/lib/i18n";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const RL_LIMIT = 6;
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

const esc = (s: unknown) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function colorNota(n: number): string {
  if (n >= 80) return "#3E715C";
  if (n >= 50) return "#8A6A2E";
  return "#8C3A2E";
}

const SEV: Record<string, { mark: string; color: string }> = {
  ok: { mark: "✓", color: "#3E715C" },
  aviso: { mark: "◐", color: "#8A6A2E" },
  fallo: { mark: "✗", color: "#8C3A2E" },
};

const T = (lang: Lang, es: string, ca: string, en: string, it: string, de: string, fr: string) =>
  ({ es, ca, en, it, de, fr }[lang] ?? es);

/** Construye el HTML visual del informe (mismo lenguaje visual que el front). */
function htmlInforme(inf: Informe, nombre: string, lang: Lang): string {
  const nota = inf.scores.global ?? 0;
  const color = colorNota(nota);
  const cats = (Object.keys(CAT_LABEL) as (keyof typeof CAT_LABEL)[])
    .map((c) => ({ key: c, label: CAT_LABEL[c], nota: inf.scores[c] ?? 0 }));

  const barras = cats.map((c) => {
    const cc = colorNota(c.nota);
    return (
      `<tr>` +
      `<td style="padding:7px 12px 7px 0;font-size:13px;color:#2A2620;width:38%">${esc(c.label)}</td>` +
      `<td style="padding:7px 0;width:46%">` +
      `<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>` +
      `<td style="width:${Math.max(4, Math.round((c.nota / 100) * 100))}%;background:${cc};border-radius:3px;height:8px"></td>` +
      `<td style="background:#EDE7DC;border-radius:3px;height:8px"></td>` +
      `</tr></table>` +
      `</td>` +
      `<td style="padding:7px 0 7px 12px;font-size:13px;font-weight:700;color:${cc};text-align:right;white-space:nowrap">${c.nota}</td>` +
      `</tr>`
    );
  }).join("");

  const seccionesIa = (inf.ia?.secciones ?? [])
    .map((sec) => {
      const label = CAT_LABEL[sec.cat as keyof typeof CAT_LABEL] ?? sec.cat;
      return (
        `<p style="margin:0 0 12px;font-size:14.5px;line-height:1.65;color:#2A2620">` +
        `<strong style="color:#1A1713">${esc(label)}.</strong> ${esc(sec.texto)}</p>`
      );
    })
    .join("");

  const hallazgos = (inf.hallazgos ?? [])
    .filter((h) => h.sev !== "ok")
    .slice(0, 8)
    .map((h) => {
      const s = SEV[h.sev] ?? SEV.aviso;
      return (
        `<tr>` +
        `<td style="padding:9px 12px 9px 0;border-bottom:1px solid #EDE7DC;vertical-align:top;width:22px">` +
        `<span style="color:${s.color};font-weight:700">${s.mark}</span></td>` +
        `<td style="padding:9px 0;border-bottom:1px solid #EDE7DC;font-size:13.5px;line-height:1.5;color:#2A2620">` +
        `<strong>${esc(h.titulo)}</strong>` +
        (h.detalle ? `<div style="font-size:12.5px;color:#6F6454;margin-top:2px">${esc(h.detalle)}</div>` : "") +
        `</td></tr>`
      );
    })
    .join("");

  const plan = (inf.ia?.plan ?? []).map((p, i) =>
    `<li style="margin:5px 0;font-size:14px;line-height:1.6;color:#2A2620"><strong>${i + 1}.</strong> ${esc(p)}</li>`
  ).join("");

  const whatsapp = inf.ia?.whatsapp
    ? inf.ia.whatsapp
    : T(lang,
        `Hola Gerard, soy ${nombre || "un cliente"}. Acabo de pasar el diagnóstico y quería ver qué se puede hacer con mi web.`,
        `Hola Gerard, sóc ${nombre || "un client"}. Acabo de passar el diagnòstic i volia veure què es pot fer amb la meva web.`,
        `Hi Gerard, I'm ${nombre || "a client"}. I just ran the diagnostic and wanted to see what can be done with my website.`,
        `Ciao Gerard, sono ${nombre || "un cliente"}. Ho appena fatto il test e volevo vedere cosa si può fare con il mio sito.`,
        `Hallo Gerard, ich bin ${nombre || "ein Kunde"}. Ich habe gerade die Diagnose gemacht und wollte sehen, was man mit meiner Website machen kann.`,
        `Salut Gerard, je suis ${nombre || "un client"}. Je viens de faire le diagnostic et je voulais voir ce qu'on peut faire avec mon site.`);

  return `<!doctype html>
<html><body style="margin:0;padding:0;background:#F4F1EA;color:#1A1713;font-family:Georgia,'Times New Roman',serif">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F4F1EA"><tr><td align="center" style="padding:32px 16px">
    <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#FFFFFF;border:1px solid #E5E0D8;border-radius:10px;overflow:hidden">
      <tr><td style="padding:26px 34px 8px">
        <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#7E6547">WebProDev · el diagnóstico de tu web</p>
        <h1 style="margin:10px 0 0;font-size:24px;line-height:1.2;font-weight:normal">${esc(inf.dominio || inf.finalUrl || "")} <span style="color:#6F6454;font-size:15px">· ${esc(nombre || "")}</span></h1>
      </td></tr>
      <tr><td style="padding:16px 34px 30px">

        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FAF9F6;border:1px solid #E5E0D8;border-radius:10px;margin:0 0 22px">
          <tr><td align="center" style="padding:22px 20px">
            <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:10px;letter-spacing:0.14em;text-transform:uppercase;color:#7E6547">Nota global</p>
            <p style="margin:4px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:44px;font-weight:700;color:${color};line-height:1">${nota}<span style="font-size:20px;color:#6F6454">/100</span></p>
            <p style="margin:8px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:11px;color:#6F6454">Medido hoy con la herramienta pública de Google y lecturas propias</p>
          </td></tr>
        </table>

        ${inf.ia?.resumen ? `<p style="margin:0 0 20px;font-size:15.5px;line-height:1.7;color:#2A2620">${esc(inf.ia.resumen)}</p>` : ""}

        <p style="margin:22px 0 4px;font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#7E6547">Las seis caras</p>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:6px 0 0">${barras}</table>

        ${seccionesIa ? `<p style="margin:22px 0 4px;font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#7E6547">Lo que hemos encontrado</p>
        <div style="margin:10px 0 0">${seccionesIa}</div>` : ""}

        ${hallazgos ? `<p style="margin:22px 0 4px;font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#7E6547">Los hallazgos</p>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:6px 0 0">${hallazgos}</table>` : ""}

        ${plan ? `<p style="margin:22px 0 4px;font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#7E6547">Por dónde empezar</p>
        <ol style="margin:8px 0 0;padding-left:20px">${plan}</ol>` : ""}

        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:26px 0 0">
          <tr><td align="center">
            <a href="https://wa.me/34674979752?text=${encodeURIComponent(whatsapp)}" style="display:inline-block;background:#1A1713;color:#FAF9F6;text-decoration:none;font-family:Arial,Helvetica,sans-serif;font-size:14px;font-weight:600;padding:13px 26px;border-radius:999px">WhatsApp con Gerard →</a>
          </td></tr>
        </table>

        <p style="margin:22px 0 0;font-size:14px;color:#1A1713">Gerard — Cardedeu · webprodev.eu</p>
        <p style="margin:26px 0 0;padding-top:14px;border-top:1px solid #EEE9E1;font-family:Arial,Helvetica,sans-serif;font-size:11px;color:#6F6454">
          Recibes esto porque pediste el diagnóstico en webprodev.eu/test. Si ya no quieres avisos: <a href="https://webprodev.eu/api/leads/unsubscribe?email=%EMAIL%" style="color:#7E6547">darte de baja en un clic</a>.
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
  const web_url = String(body?.web_url ?? "").trim().slice(0, 200);
  const informe = (body?.informe ?? null) as Informe | null;

  // v3.91: teléfono OBLIGATORIO (decisión de Gerard)
  const TEL_OK = /^[+0-9][0-9 ()-]{5,}$/.test(telefono);
  if (!RE_EMAIL.test(email) || !TEL_OK || !consent) {
    return NextResponse.json({ error: "Faltan correo válido, teléfono o consentimiento." }, { status: 400 });
  }
  if (honeypot) return NextResponse.json({ ok: true, enviado: true });
  if (!informe || !informe.scores || typeof informe.scores.global !== "number") {
    return NextResponse.json({ error: "Falta el informe." }, { status: 400 });
  }

  // 1) Lead en Supabase
  let leadId: string | null = null;
  if (supabaseOn()) {
    leadId = await insertLead({ nombre: nombre || "Anónimo", email, telefono, web_url, lang, consent, origen: "diagnostico" });
    if (leadId) {
      await updateLead(leadId, {
        perfil: String((body?.contexto as Record<string, unknown> | null)?.perfil ?? ""),
        nota_test: Number((body?.contexto as Record<string, unknown> | null)?.notaTest ?? 0),
        marcas: (body?.contexto as Record<string, unknown> | null)?.marcas ?? [],
        propias_palabras: (body?.contexto as Record<string, unknown> | null)?.propiasPalabras ?? [],
        scores: informe.scores,
        informe: {
          tipo: "diagnostico",
          url: informe.finalUrl,
          resumen: informe.ia?.resumen ?? null,
          secciones: informe.ia?.secciones ?? null,
          plan: informe.ia?.plan ?? null,
        },
      }).catch(() => {});
    }
  }

  // 2) Enviar el correo visual
  const html = htmlInforme(informe, nombre, lang).replaceAll("%EMAIL%", email);
  const asunto = T(lang,
    `El diagnóstico de tu web (${informe.dominio || ""}) · ${informe.scores.global}/100`,
    `El diagnòstic de la teva web (${informe.dominio || ""}) · ${informe.scores.global}/100`,
    `Your website's diagnostic (${informe.dominio || ""}) · ${informe.scores.global}/100`,
    `La diagnosi del tuo sito (${informe.dominio || ""}) · ${informe.scores.global}/100`,
    `Die Diagnose deiner Website (${informe.dominio || ""}) · ${informe.scores.global}/100`,
    `Le diagnostic de ton site (${informe.dominio || ""}) · ${informe.scores.global}/100`);
  const texto = [
    `${nombre ? "Hola " + nombre + "," : "Hola,"}`,
    "",
    `Tu web (${informe.finalUrl}) mide ${informe.scores.global}/100 en el diagnóstico del taller.`,
    informe.ia?.resumen ? `\n${informe.ia.resumen}` : "",
    "",
    ...Object.keys(CAT_LABEL).map((c) => `${CAT_LABEL[c as keyof typeof CAT_LABEL]}: ${informe.scores[c as keyof typeof CAT_LABEL] ?? 0}/100`),
    "",
    "Por dónde empezar:",
    ...(informe.ia?.plan ?? []).map((p, i) => `${i + 1}. ${p}`),
    "",
    `Para hablarlo: WhatsApp +34 674 97 97 52. — Gerard`,
    "",
    "Baja en un clic: https://webprodev.eu/api/leads/unsubscribe?email=" + email,
  ].join("\n");

  const res = await enviarCorreoHtml(email, asunto, html, texto);
  if (!res.ok) {
    return NextResponse.json({ ok: true, enviado: false, detalle: res.error ?? "Resend rechazó el envío" });
  }

  // v3.94 (Gerard): el audio del diagnóstico + la ficha, a SU correo,
  // para que lo reenvíe por WhatsApp a mano. Nunca bloquea el flujo.
  let audioGerard = false;
  try {
    // v3.94.23: guion IA (GLM-5.2) con fallback determinista
    let guion = await guionIA({
      lang, origen: "diagnostico", nombre,
      dominio: informe.dominio ?? "", score: informe.scores.global,
      resumen: informe.ia?.resumen ?? null,
    });
    if (!guion) guion = guionDiagnostico(lang, nombre, informe.dominio ?? "", informe.scores.global);
    const guionAudio = sinTags(guion);
    const audio = await sintetiza(guionAudio, lang);
    if (audio) {
      audioGerard = await avisaGerardAudio({
        origen: "diagnostico",
        nombre,
        email,
        telefono,
        lang,
        dominio: informe.finalUrl || informe.dominio || "",
        score: informe.scores.global,
        resumen: informe.ia?.resumen ?? null,
      }, audio, guionAudio);
    }
  } catch (e) {
    console.warn("[report] audio a Gerard falló:", e instanceof Error ? e.message.slice(0, 120) : e);
  }
  return NextResponse.json({ ok: true, enviado: true, audio_gerard: audioGerard });
}
