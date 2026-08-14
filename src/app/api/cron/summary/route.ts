// ══ /api/cron/summary — el resumen semanal PARA GERARD (v3.91) ═══════
// Cada lunes, un correo con TODOS los leads de la última semana (diagnóstico
// + calculadora): nombre, teléfono, email, web, qué respondió en cada
// pregunta, el correo que se le envió, y el score de su web con lo bueno
// y lo malo. Todo en un vistazo, sin abrir Supabase.
// Destino: GERARD_EMAIL (env) o webprodev.eu@gmail.com por defecto.
import { NextRequest, NextResponse } from "next/server";
import { enviarCorreoHtml } from "@/lib/email";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

function autorizado(req: NextRequest): boolean {
  const s = process.env.CRON_SECRET;
  if (!s) return false;
  return req.headers.get("authorization") === `Bearer ${s}`;
}

const GERARD = process.env.GERARD_EMAIL ?? "webprodev.eu@gmail.com";
const esc = (s: unknown) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/* ── helpers de formato ── */
const fmtFecha = (iso?: string) =>
  iso ? new Date(iso).toLocaleString("es-ES", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" }) : "—";

const SCORE_LABEL: Record<string, string> = {
  velocidad: "Velocidad", visibilidad: "Google", presenciaIA: "IA", conversion: "Conversión", seguridad: "Seguridad", correo: "Correo",
};

function sevMark(sev: string): string {
  if (sev === "fallo") return "✗";
  if (sev === "aviso") return "◐";
  return "✓";
}

/* ── HTML del informe (un bloque por lead) ── */
function htmlResumen(leads: Record<string, unknown>[], desde: string): string {
  const bloques = leads.map((l) => {
    const informe = (l.informe ?? {}) as Record<string, unknown>;
    const plan = (informe.plan ?? {}) as Record<string, unknown>;
    const scores = (l.scores ?? {}) as Record<string, number>;
    const marcas = Array.isArray(l.marcas) ? (l.marcas as string[]) : [];
    const propias = Array.isArray(l.propias_palabras) ? (l.propias_palabras as string[]) : [];
    const hallazgos = Array.isArray(informe.hallazgos) ? (informe.hallazgos as { sev?: string; titulo?: string; detalle?: string }[]) : [];

    const scoreBarras = Object.entries(SCORE_LABEL)
      .map(([k, label]) => {
        const v = scores[k];
        if (typeof v !== "number") return "";
        const color = v >= 70 ? "#3E715C" : v >= 45 ? "#8A6A2E" : "#8C3A2E";
        return (
          `<tr><td style="padding:3px 10px 3px 0;font-size:12px;color:#4A443B;width:100px">${label}</td>` +
          `<td style="padding:3px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>` +
          `<td style="width:${Math.max(4, Math.round((v / 100) * 100))}%;background:${color};border-radius:2px;height:6px"></td>` +
          `<td style="background:#EDE7DC;border-radius:2px;height:6px"></td></tr></table></td>` +
          `<td style="padding:3px 0 3px 10px;font-size:12px;font-weight:700;color:${color};text-align:right;white-space:nowrap">${v}</td></tr>`
        );
      })
      .join("");

    const hallazgosHtml = hallazgos.slice(0, 8).map((h) =>
      `<div style="padding:4px 0;font-size:12.5px;color:#4A443B;border-bottom:1px solid #F0EBE2">` +
      `<span style="font-weight:700;color:${h.sev === "fallo" ? "#8C3A2E" : h.sev === "aviso" ? "#8A6A2E" : "#3E715C"}">${sevMark(h.sev ?? "")}</span> ` +
      `${esc(h.titulo)}${h.detalle ? ` <span style="color:#8A8A8A">— ${esc(h.detalle.slice(0, 90))}</span>` : ""}</div>`
    ).join("") || "<div style='font-size:12px;color:#8A8A8A'>sin hallazgos detallados</div>";

    /* el correo que se le envió */
    const correoEnviado =
      (typeof informe.email_asunto === "string" && informe.email_asunto) ||
      (typeof informe.resumen === "string" && informe.resumen ? `Informe: ${informe.resumen.slice(0, 80)}…` : "") ||
      "—";

    return (
      `<tr><td style="padding:22px 24px;background:#FFFFFF;border:1px solid #E5E0D8;border-radius:10px;vertical-align:top">` +
      `<table role="presentation" width="100%" cellpadding="0" cellspacing="0">` +
      `<tr><td style="padding-bottom:10px;border-bottom:1px solid #EDE7DC">` +
      `<p style="margin:0;font-size:17px;font-weight:bold;color:#1A1713">${esc(l.nombre ?? "Anónimo")}</p>` +
      `<p style="margin:3px 0 0;font-size:12px;color:#6F6454">${fmtFecha(l.created_at as string)} · ${esc(l.origen ?? "")} · ${esc(l.lang ?? "")}</p>` +
      `</td></tr>` +
      `<tr><td style="padding:12px 0 4px">` +
      `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:12.5px;color:#2A2620">` +
      `<tr><td style="padding:2px 0;width:110px;color:#8A8A8A">Teléfono</td><td style="padding:2px 0;font-weight:600">${esc(l.telefono ?? "—")}</td></tr>` +
      `<tr><td style="padding:2px 0;color:#8A8A8A">Email</td><td style="padding:2px 0">${esc(l.email ?? "—")}</td></tr>` +
      `<tr><td style="padding:2px 0;color:#8A8A8A">Web</td><td style="padding:2px 0">${esc(l.web_url ?? "—")}</td></tr>` +
      `<tr><td style="padding:2px 0;color:#8A8A8A">Perfil</td><td style="padding:2px 0">${esc(l.perfil ?? "—")}${typeof l.nota_test === "number" ? ` · test ${l.nota_test}/100` : ""}</td></tr>` +
      `</table></td></tr>` +
      (marcas.length ? `<tr><td style="padding:6px 0 0;font-size:12px;color:#4A443B"><strong style="color:#1A1713">Respuestas:</strong> ${esc(marcas.join(" · "))}</td></tr>` : "") +
      (propias.length ? `<tr><td style="padding:4px 0 0;font-size:12px;color:#6F6454"><em>«${esc(propias.join(" » · « "))}»</em></td></tr>` : "") +
      (typeof (scores as Record<string, number> | undefined)?.global === "number" ? (
        `<tr><td style="padding:10px 0 2px"><p style="margin:0;font-size:11px;letter-spacing:0.1em;text-transform:uppercase;color:#7E6547">Score de la web — global <strong style="font-size:15px">${(scores as Record<string, number>).global}/100</strong></p></td></tr>` +
        `<tr><td style="padding:10px 0 2px"><p style="margin:0;font-size:11px;letter-spacing:0.1em;text-transform:uppercase;color:#7E6547">Score de la web — global <strong style="font-size:15px">${(scores as Record<string, number>).global}/100</strong></p></td></tr>` +
        `<tr><td style="padding:0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">${scoreBarras}</table></td></tr>`
      ) : "") +
      (hallazgosHtml ? `<tr><td style="padding:10px 0 2px"><p style="margin:0;font-size:11px;letter-spacing:0.1em;text-transform:uppercase;color:#7E6547">Hallazgos</p></td></tr><tr><td>${hallazgosHtml}</td></tr>` : "") +
      (typeof informe.resumen === "string" && informe.resumen ? `<tr><td style="padding:10px 0 2px"><p style="margin:0;font-size:11px;letter-spacing:0.1em;text-transform:uppercase;color:#7E6547">Informe IA</p><p style="margin:4px 0 0;font-size:12.5px;color:#4A443B">${esc(informe.resumen)}</p></td></tr>` : "") +
      (plan.combo ? `<tr><td style="padding:8px 0 0;font-size:12.5px;color:#2A2620"><strong>Plan:</strong> ${esc(plan.comboNombre ?? plan.combo)} · ${esc(plan.setup ?? "")}${plan.mensual ? ` + ${esc(plan.mensual)}` : ""}</td></tr>` : "") +
      `<tr><td style="padding:10px 0 0;border-top:1px solid #EDE7DC"><p style="margin:0;font-size:11px;letter-spacing:0.1em;text-transform:uppercase;color:#7E6547">Correo que se le envió</p><p style="margin:4px 0 0;font-size:12.5px;color:#2A2620">${esc(correoEnviado)}</p></td></tr>` +
      `</table></td></tr>`
    );
  }).join("");

  return `<!doctype html>
<html><body style="margin:0;padding:0;background:#F4F1EA;color:#1A1713;font-family:Arial,Helvetica,sans-serif">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F4F1EA"><tr><td align="center" style="padding:28px 14px">
    <table role="presentation" width="640" cellpadding="0" cellspacing="0" style="max-width:640px;width:100%">
      <tr><td style="padding:0 0 16px">
        <h1 style="margin:0;font-size:22px;color:#1A1713">Resumen semanal de leads</h1>
        <p style="margin:6px 0 0;font-size:13px;color:#6F6454">${leads.length} ${leads.length === 1 ? "lead nuevo" : "leads nuevos"} desde el ${fmtFecha(desde)} · diagnóstico + calculadora</p>
      </td></tr>
      ${bloques || `<tr><td style="padding:40px 24px;background:#FFFFFF;border:1px solid #E5E0D8;border-radius:10px;text-align:center;font-size:14px;color:#8A8A8A">Sin leads nuevos esta semana.</td></tr>`}
    </table>
  </td></tr></table>
</body></html>`;
}

export async function GET(req: NextRequest) {
  if (!autorizado(req)) return NextResponse.json({ error: "no autorizado" }, { status: 401 });

  const SUPABASE_URL = process.env.SUPABASE_URL ?? "";
  const SUPABASE_KEY = process.env.SUPABASE_SERVICE_KEY ?? "";
  if (!SUPABASE_URL || !SUPABASE_KEY) return NextResponse.json({ ok: false, error: "sin Supabase" }, { status: 503 });

  const H = { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` };
  const desde = new Date(Date.now() - 7 * 86400000).toISOString();
  const r = await fetch(
    `${SUPABASE_URL}/rest/v1/leads?created_at=gte.${encodeURIComponent(desde)}&select=*&order=created_at.asc&limit=200`,
    { headers: H, signal: AbortSignal.timeout(15_000), cache: "no-store" },
  );
  if (!r.ok) return NextResponse.json({ ok: false, error: `supabase ${r.status}` }, { status: 502 });
  const leads = (await r.json()) as Record<string, unknown>[];

  const asunto = `Resumen semanal WebProDev — ${leads.length} ${leads.length === 1 ? "lead" : "leads"} (${new Date().toLocaleDateString("es-ES", { day: "2-digit", month: "short" })})`;
  const html = htmlResumen(leads, desde);
  const texto = [
    `Resumen semanal — ${leads.length} leads nuevos (desde ${fmtFecha(desde)})`,
    "",
    ...leads.map((l) => {
      const inf = (l.informe ?? {}) as Record<string, unknown>;
      const sc = (l.scores ?? {}) as Record<string, number>;
      const marcas = Array.isArray(l.marcas) ? (l.marcas as string[]).join(" · ") : "";
      return [
        `■ ${l.nombre ?? "Anónimo"} — ${l.telefono ?? "sin teléfono"}`,
        `  ${l.email} · ${l.web_url ?? "sin web"} · ${l.origen} · ${fmtFecha(l.created_at as string)}`,
        marcas ? `  Respuestas: ${marcas}` : "",
        typeof sc.global === "number" ? `  Score: ${sc.global}/100` : "",
        inf.resumen ? `  Informe: ${String(inf.resumen).slice(0, 160)}` : "",
        inf.email_asunto ? `  Enviado: ${inf.email_asunto}` : "",
      ].filter(Boolean).join("\n");
    }),
    "",
    "— WebProDev",
  ].join("\n\n");

  const res = await enviarCorreoHtml(GERARD, asunto, html, texto);
  return NextResponse.json({ ok: true, enviado: res.ok, leads: leads.length, a: GERARD, detalle: res.error });
}
