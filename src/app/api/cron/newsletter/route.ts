// ══ /api/cron/newsletter — EL CORREO DEL TALLER (v3.94.26, Gerard) ══════
// v3.94.26: TODO TEXTO PLANO y conversacional. Nada de plantilla HTML
// bonita: cada lead recibe un correo que parece escrito a mano, con su
// bloque personal (diagnóstico o plan), un par de artículos sueltos, una
// novedad del taller y el cierre con WhatsApp. Envía solo texto (Resend
// sin HTML). Máx. 100 correos por ejecución; anti-duplicado por lead
// (newsletter_enviado_at, 7 días).
import { NextRequest, NextResponse } from "next/server";
import { articulosPublicados } from "@/lib/bitacora";
import { NEWSLETTER, articulosParaNewsletter } from "@/lib/newsletter";
import { bloquePersonalLead } from "@/lib/newsletterPersonal";
import { enviarCorreoHtml } from "@/lib/email";
import { LANGS, type Lang } from "@/lib/i18n";

export const dynamic = "force-dynamic";
export const maxDuration = 300;

function autorizado(req: NextRequest): boolean {
  const s = process.env.CRON_SECRET;
  if (!s) return false;
  return req.headers.get("authorization") === `Bearer ${s}`;
}

const RE_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const WA = "+34 674 97 97 52";

export async function GET(req: NextRequest) {
  if (!autorizado(req)) return NextResponse.json({ error: "no autorizado" }, { status: 401 });

  const articulos = articulosParaNewsletter(
    articulosPublicados().map((a) => ({ slug: a.slug, titulo: a.titulo, intro: a.intro, fechaISO: a.fechaISO })),
  );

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
  const leads = (await r.json()) as Record<string, unknown>[];

  /* Bloques compartidos (texto plano) */
  const bloqueArticulos = articulos.length
    ? "\nPor si te sirve, de la bitácora:\n" +
      articulos.map((a) => `· ${a.titulo} — https://webprodev.eu/bitacora/${a.slug}`).join("\n")
    : "";

  const bloqueNovedad = NEWSLETTER.novedades.length
    ? `\nY una cosa del taller: ${NEWSLETTER.novedades[0].t} — ${NEWSLETTER.novedades[0].d}`
    : "";

  const bloqueConsejo = NEWSLETTER.consejo ? `\n${NEWSLETTER.consejo}` : "";

  let ok = 0, fail = 0;
  for (const lead of leads) {
    const email = String(lead.email ?? "");
    if (!RE_EMAIL.test(email)) { fail++; continue; }
    const lang = (LANGS as readonly string[]).includes(String(lead.lang)) ? (String(lead.lang) as Lang) : "es";

    const pers = bloquePersonalLead(lead, lang);
    const texto = [
      pers.texto,
      bloqueArticulos,
      bloqueNovedad,
      bloqueConsejo,
      "",
      "Cualquier cosa, mi WhatsApp: " + WA + ". — Gerard",
      "",
      "---",
      "Si ya no quieres estos correos: https://webprodev.eu/api/leads/unsubscribe?email=" + encodeURIComponent(email),
    ].join("\n").replace(/\n{3,}/g, "\n\n");

    // v3.94.26: texto plano puro (sin HTML) — parece un correo personal
    const res = await enviarCorreoHtml(email, pers.asunto, "", texto);
    if (res.ok) {
      await fetch(`${SUPABASE_URL}/rest/v1/leads?id=eq.${encodeURIComponent(String(lead.id))}`, {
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

  return NextResponse.json({ ok: true, enviados: ok, fallidos: fail, total: leads.length });
}
