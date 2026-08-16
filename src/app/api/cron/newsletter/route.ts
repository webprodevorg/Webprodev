// ══ /api/cron/newsletter — EL BOLETÍN del taller (v3.90, Gerard) ═══════
// Un solo correo para TODA la lista (los que no se han dado de baja):
//   · artículos recientes de la bitácora
//   · novedades del taller (src/lib/newsletter.ts — lo edita Gerard)
//   · un consejo breve para clínicas dentales
// La IA (NIM) redacta asunto + intro con el tono de la casa; si falla,
// plantilla fija. Cada lead se marca con newsletter_enviado_at para no
// repetirle el mismo boletín. MÁX. 100 correos por ejecución (seguridad).
import { NextRequest, NextResponse } from "next/server";
import { articulosPublicados } from "@/lib/bitacora";
import { NEWSLETTER, articulosParaNewsletter } from "@/lib/newsletter";
import { bloquePersonalLead } from "@/lib/newsletterPersonal";
import { enviarCorreoHtml } from "@/lib/email";
import { NIM_MODEL_FAST, nimChat } from "@/lib/nim";
import { LANGS, type Lang } from "@/lib/i18n";

export const dynamic = "force-dynamic";
export const maxDuration = 300;

function autorizado(req: NextRequest): boolean {
  const s = process.env.CRON_SECRET;
  if (!s) return false;
  return req.headers.get("authorization") === `Bearer ${s}`;
}

const RE_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const esc = (s: unknown) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/* ── La IA redacta asunto + intro (tono casa) ── */
async function redactaIntroIA(articulos: { titulo: string; intro: string }[], novedades: { t: string }[]): Promise<{ asunto: string; intro: string } | null> {
  try {
    const r = await nimChat({
      model: NIM_MODEL_FAST,
      temperature: 0.7,
      top_p: 0.95,
      max_tokens: 500,
      enableThinking: false,
      timeoutMs: 40_000,
      messages: [
        {
          role: "system",
          content:
            "Eres Gerard, el artesano de las webs de clínicas dentales de Cardedeu. Escribes la INTRO de tu boletín semanal: 2-3 frases cercanas, honestas, sin humo, sin fórmulas de newsletter ('no dudes en', 'estamos encantados'), sin emojis. Primera persona. Menciona UNA de las novedades o artículos de forma natural, sin enumerar.",
        },
        {
          role: "user",
          content:
            "Artículos de esta semana:\n" +
            articulos.map((a) => `- ${a.titulo}: ${a.intro.slice(0, 120)}`).join("\n") +
            "\n\nNovedades del taller:\n" +
            (novedades.map((n) => `- ${n.t}`).join("\n") || "(ninguna)") +
            "\n\nResponde SOLO con un JSON: {\"asunto\": \"asunto corto (<70 caracteres)\", \"intro\": \"2-3 frases\"}",
        },
      ],
    });
    const m = r.content.replace(/```(?:json)?/gi, "").trim();
    const ini = m.indexOf("{");
    const fin = m.lastIndexOf("}");
    if (ini === -1 || fin === -1) return null;
    const p = JSON.parse(m.slice(ini, fin + 1)) as { asunto?: string; intro?: string };
    if (typeof p.asunto !== "string" || typeof p.intro !== "string") return null;
    return { asunto: p.asunto.slice(0, 90), intro: p.intro.slice(0, 500) };
  } catch {
    return null;
  }
}

/* ── HTML del boletín (estilo de la casa) ── */
function htmlBoletin(args: { intro: string; articulos: { slug: string; titulo: string; intro: string }[]; novedades: { t: string; d: string }[]; consejo: string; personal?: string }): string {
  const arts = args.articulos
    .map(
      (a) =>
        `<tr><td style="padding:14px 0;border-bottom:1px solid #EDE7DC">` +
        `<a href="https://webprodev.eu/bitacora/${esc(a.slug)}" style="color:#1A1713;font-size:17px;font-family:Georgia,serif;text-decoration:none;font-weight:bold">${esc(a.titulo)}</a>` +
        `<p style="margin:5px 0 0;font-size:13.5px;line-height:1.55;color:#4A443B">${esc(a.intro.slice(0, 160))}…</p>` +
        `</td></tr>`,
    )
    .join("");

  const nov = args.novedades
    .map(
      (n) =>
        `<tr><td style="padding:12px 0;border-bottom:1px solid #EDE7DC">` +
        `<p style="margin:0;font-size:15px;font-weight:bold;color:#1A1713">${esc(n.t)}</p>` +
        `<p style="margin:4px 0 0;font-size:13.5px;line-height:1.55;color:#4A443B">${esc(n.d)}</p>` +
        `</td></tr>`,
    )
    .join("");

  return `<!doctype html>
<html><body style="margin:0;padding:0;background:#F4F1EA;color:#1A1713;font-family:Georgia,'Times New Roman',serif">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F4F1EA"><tr><td align="center" style="padding:32px 16px">
    <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#FFFFFF;border:1px solid #E5E0D8;border-radius:10px;overflow:hidden">
      <tr><td style="padding:26px 34px 8px">
        <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#7E6547">WebProDev · ${esc(NEWSLETTER.nombre)}</p>
        <h1 style="margin:10px 0 0;font-size:24px;line-height:1.2;font-weight:normal">${esc(NEWSLETTER.asunto)}</h1>
      </td></tr>
      <tr><td style="padding:12px 34px 30px">
        <p style="margin:0 0 18px;font-size:15.5px;line-height:1.7;color:#2A2620">${esc(args.intro)}</p>

        ${args.personal ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 6px">${args.personal}</table>` : ""}

        ${arts ? `<p style="margin:22px 0 4px;font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#7E6547">De la bitácora</p>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${arts}</table>` : ""}

        ${nov ? `<p style="margin:22px 0 4px;font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#7E6547">Del taller</p>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${nov}</table>` : ""}

        ${args.consejo ? `<p style="margin:22px 0 4px;font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#7E6547">Consejo del taller</p>
        <p style="margin:6px 0 0;font-size:14.5px;line-height:1.65;color:#2A2620;border-left:3px solid #C9A87C;padding-left:14px">${esc(args.consejo)}</p>` : ""}

        <p style="margin:24px 0 0;font-size:14.5px;line-height:1.7;color:#2A2620">${esc(NEWSLETTER.cierre)}</p>
        <p style="margin:20px 0 0;font-size:13px;color:#1A1713">Gerard — Cardedeu · webprodev.eu</p>
        <p style="margin:26px 0 0;padding-top:14px;border-top:1px solid #EEE9E1;font-family:Arial,Helvetica,sans-serif;font-size:11px;color:#6F6454">
          Recibes este boletín porque pediste información en webprodev.eu. Si ya no quieres avisos: <a href="https://webprodev.eu/api/leads/unsubscribe?email=%EMAIL%" style="color:#7E6547">darte de baja en un clic</a>.
        </p>
      </td></tr>
    </table>
  </td></tr></table>
</body></html>`;
}

export async function GET(req: NextRequest) {
  if (!autorizado(req)) return NextResponse.json({ error: "no autorizado" }, { status: 401 });

  const articulos = articulosParaNewsletter(
    articulosPublicados().map((a) => ({ slug: a.slug, titulo: a.titulo, intro: a.intro, fechaISO: a.fechaISO })),
  );

  const ia = await redactaIntroIA(articulos, NEWSLETTER.novedades);
  const asunto = ia?.asunto ?? NEWSLETTER.asunto;
  const intro = ia?.intro ?? "Esto es lo que ha salido del taller esta semana. En plata y sin humo.";

  /* consejo: el configurado, o la IA lo escribe */
  let consejo = NEWSLETTER.consejo ?? "";
  if (!consejo) {
    try {
      const r = await nimChat({
        model: NIM_MODEL_FAST,
        temperature: 0.7,
        max_tokens: 200,
        enableThinking: false,
        timeoutMs: 30_000,
        messages: [
          { role: "system", content: "Eres Gerard, experto en webs para clínicas dentales. Escribe UN consejo corto (2 frases) y honesto para clínicas dentales sobre su presencia online. Sin humo, sin emojis." },
          { role: "user", content: "Escribe el consejo." },
        ],
      });
      consejo = r.content.trim().slice(0, 280);
    } catch { /* sin consejo */ }
  }

  const html = htmlBoletin({ intro, articulos, novedades: NEWSLETTER.novedades, consejo });
  const texto = [
    intro,
    "",
    articulos.length ? "DE LA BITÁCORA" : "",
    ...articulos.map((a) => `· ${a.titulo} — https://webprodev.eu/bitacora/${a.slug}`),
    "",
    NEWSLETTER.novedades.length ? "DEL TALLER" : "",
    ...NEWSLETTER.novedades.map((n) => `· ${n.t}: ${n.d}`),
    consejo ? `\nCONSEJO: ${consejo}` : "",
    "",
    NEWSLETTER.cierre,
    "",
    "Baja en un clic: https://webprodev.eu/api/leads/unsubscribe?email=",
  ].join("\n");

  /* destinatarios: todos los leads activos que no han recibido este boletín
     aún (newsletter_enviado_at null o < hace 7 días). Máx 100. */
  const SUPABASE_URL = process.env.SUPABASE_URL ?? "";
  const SUPABASE_KEY = process.env.SUPABASE_SERVICE_KEY ?? "";
  if (!SUPABASE_URL || !SUPABASE_KEY) return NextResponse.json({ ok: false, error: "sin Supabase" }, { status: 503 });

  const H = { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` };
  const hace7 = new Date(Date.now() - 7 * 86400000).toISOString();
  const r = await fetch(
    `${SUPABASE_URL}/rest/v1/leads?baja=eq.false&consent=eq.true&or=(${encodeURIComponent(`newsletter_enviado_at.is.null,newsletter_enviado_at.lt.${hace7}`)})&select=id,email,lang,nombre,perfil,marcas,informe,scores,nota_test,web_url&limit=100`,
    { headers: H, signal: AbortSignal.timeout(15_000), cache: "no-store" },
  );
  if (!r.ok) return NextResponse.json({ ok: false, error: `supabase ${r.status}` }, { status: 502 });
  const leads = (await r.json()) as { id: string; email: string; lang: string }[];

  let ok = 0, fail = 0;
  for (const lead of leads) {
    if (!RE_EMAIL.test(lead.email)) { fail++; continue; }
    // v3.94.25 (Gerard): bloque PERSONALIZADO por lead — su diagnóstico o su
    // plan, el dato de la competencia y la cuenta del valor percibido.
    const pers = bloquePersonalLead(lead, (lead.lang as Lang) ?? "es");
    const asuntoLead = pers.asunto ?? asunto;
    const htmlLead = htmlBoletin({
      intro, articulos, novedades: NEWSLETTER.novedades, consejo, personal: pers.html,
    }).replaceAll("%EMAIL%", encodeURIComponent(lead.email));
    const textoLead = texto + pers.texto + "\nBaja en un clic: https://webprodev.eu/api/leads/unsubscribe?email=" + encodeURIComponent(lead.email);
    const res = await enviarCorreoHtml(lead.email, asuntoLead, htmlLead, textoLead);
    if (res.ok) {
      await fetch(`${SUPABASE_URL}/rest/v1/leads?id=eq.${encodeURIComponent(lead.id)}`, {
        method: "PATCH",
        headers: { ...H, Prefer: "return=minimal" },
        body: JSON.stringify({ newsletter_enviado_at: new Date().toISOString() }),
        signal: AbortSignal.timeout(10_000),
      }).catch(() => {});
      ok++;
    } else {
      fail++;
    }
    await new Promise((s) => setTimeout(s, 300)); // respiro
  }

  return NextResponse.json({ ok: true, enviados: ok, fallidos: fail, total: leads.length, asunto });
}
