// ══ Buzón WebProDev — acceso a Supabase (v3.94.40) ══
// Solo servidor. Mismo estilo que supabase.ts: fetch plano a PostgREST.
const URL = process.env.SUPABASE_URL ?? "";
const KEY = process.env.SUPABASE_SERVICE_KEY ?? "";

function h(): Record<string, string> {
  return { "Content-Type": "application/json", apikey: KEY, Authorization: `Bearer ${KEY}` };
}

export type MensajeMail = {
  id: string;
  resend_email_id: string | null;
  carpeta: string;
  from_email: string | null;
  from_name: string | null;
  to_email: string | null;
  to_name: string | null;
  subject: string | null;
  cuerpo_html: string | null;
  cuerpo_text: string | null;
  message_id: string | null;
  in_reply_to: string | null;
  references_text: string | null;
  leido: boolean;
  recibido_at: string | null;
  created_at: string;
  adjuntos?: { id: string; filename: string; content_type: string | null; size: number | null }[];
};

export type AdjuntoMail = {
  id: string;
  message_id: string;
  filename: string;
  content_type: string | null;
  size: number | null;
  data: string | null; // base64
};

async function q<T>(path: string, opts: RequestInit = {}): Promise<T | null> {
  if (!URL || !KEY) return null;
  try {
    const r = await fetch(`${URL}/rest/v1/${path}`, { ...opts, headers: { ...h(), ...(opts.headers ?? {}) } });
    if (!r.ok) return null;
    return (await r.json()) as T;
  } catch {
    return null;
  }
}

export async function insertarRecibido(m: {
  resend_email_id: string; from_email: string; from_name: string; to_email: string;
  subject: string; message_id?: string; recibido_at: string; carpeta?: string;
}): Promise<{ id: string } | null> {
  const r = await q<{ id: string }[]>("mail_messages?select=id", {
    method: "POST",
    body: JSON.stringify({ ...m, carpeta: m.carpeta ?? "recibidos", leido: false }),
    // FIX v3.94.43: sin Prefer: return=representation, PostgREST responde 201
    // con body vacío y la fila se crea pero nunca se sabe su id → el cuerpo
    // de los correos entrantes no se guardaba.
    headers: { Prefer: "return=representation" },
  });
  return r?.[0] ?? null;
}

export async function listarMensajes(carpeta: string): Promise<MensajeMail[]> {
  const r = await q<MensajeMail[]>(
    `mail_messages?select=id,resend_email_id,carpeta,from_email,from_name,to_email,subject,leido,recibido_at,created_at&carpeta=eq.${carpeta}&deleted_at=is.null&order=created_at.desc&limit=200`,
  );
  return r ?? [];
}

export async function getMensaje(id: string): Promise<MensajeMail | null> {
  const r = await q<MensajeMail[]>(
    `mail_messages?select=id,resend_email_id,carpeta,from_email,from_name,to_email,to_name,subject,cuerpo_html,cuerpo_text,message_id,in_reply_to,references_text,leido,recibido_at,created_at&id=eq.${id}&limit=1`,
  );
  if (!r?.[0]) return null;
  const adj = await q<{ id: string; filename: string; content_type: string | null; size: number | null }[]>(
    `mail_attachments?select=id,filename,content_type,size&message_id=eq.${id}&order=created_at`,
  );
  return { ...r[0], adjuntos: adj ?? [] };
}

export async function getMensajePorResendId(resendId: string): Promise<MensajeMail | null> {
  const r = await q<MensajeMail[]>(
    `mail_messages?select=id&resend_email_id=eq.${encodeURIComponent(resendId)}&limit=1`,
  );
  return r?.[0] ?? null;
}

export async function guardarCuerpo(id: string, html: string | null, text: string | null): Promise<void> {
  await q(`mail_messages?id=eq.${id}`, { method: "PATCH", body: JSON.stringify({ cuerpo_html: html, cuerpo_text: text }) });
}

export async function guardarAdjunto(a: {
  message_id: string; resend_attachment_id: string; filename: string;
  content_type: string; size: number; data: string;
}): Promise<void> {
  await q("mail_attachments", { method: "POST", body: JSON.stringify(a) });
}

export async function listarAdjuntosPendientes(messageId: string): Promise<{ id: string; resend_attachment_id: string; filename: string; content_type: string | null; size: number | null }[]> {
  const r = await q<{ id: string; resend_attachment_id: string; filename: string; content_type: string | null; size: number | null }[]>(
    `mail_attachments?select=id,resend_attachment_id,filename,content_type,size&message_id=eq.${messageId}&order=created_at`,
  );
  return r ?? [];
}

export async function getAdjunto(id: string): Promise<AdjuntoMail | null> {
  const r = await q<AdjuntoMail[]>(`mail_attachments?select=id,message_id,filename,content_type,size,data&id=eq.${id}&limit=1`);
  return r?.[0] ?? null;
}

export async function setEstado(id: string, cambios: { leido?: boolean; carpeta?: string; deleted_at?: string | null }): Promise<void> {
  await q(`mail_messages?id=eq.${id}`, { method: "PATCH", body: JSON.stringify(cambios) });
}

export async function insertarEnviado(m: {
  resend_email_id?: string; from_email: string; from_name?: string; to_email: string;
  subject: string; cuerpo_html: string; cuerpo_text: string; message_id?: string;
  in_reply_to?: string; references_text?: string; carpeta?: string;
}): Promise<void> {
  await q("mail_messages", { method: "POST", body: JSON.stringify({ ...m, carpeta: m.carpeta ?? "enviados", leido: true, recibido_at: null }) });
}

/* ── rate limit de login (tabla login_attempts) ── */
export async function intentosLogin(ip: string): Promise<number> {
  const r = await q<{ intentos: number; updated_at: string }[]>(`login_attempts?select=intentos,updated_at&ip=eq.${encodeURIComponent(ip)}&limit=1`);
  if (!r?.[0]) return 0;
  const viejo = Date.now() - Date.parse(r[0].updated_at) > 15 * 60_000;
  return viejo ? 0 : r[0].intentos;
}

export async function registrarIntento(ip: string): Promise<void> {
  const actual = await intentosLogin(ip);
  if (actual === 0) {
    await q("login_attempts", { method: "POST", body: JSON.stringify({ ip, intentos: 1 }) });
  } else {
    await q(`login_attempts?ip=eq.${encodeURIComponent(ip)}`, { method: "PATCH", body: JSON.stringify({ intentos: actual + 1 }) });
  }
}

export async function limpiarIntentos(ip: string): Promise<void> {
  await q(`login_attempts?ip=eq.${encodeURIComponent(ip)}`, { method: "DELETE" });
}

// ══ v3.100: escribir sin tragarse el fallo ══
// El `q()` de arriba devuelve null TANTO si el mensaje ya estaba (duplicado,
// inocuo) como si Supabase no responde (clave, tabla, proyecto pausado). Los
// webhooks de entrada trataban los dos como «ok» y contestaban 200 → Forward
// Email daba el correo por entregado y LO BORRABA. Con esto el webhook puede
// distinguir: guardado / duplicado / fallo real (y en el fallo se devuelve
// 502 para que reintente y RETENGA el mensaje, en vez de perderlo).
export type ResultadoInsercion =
  | { ok: true; id: string; duplicado: boolean }
  | { ok: false; estado: number; motivo: string };

export async function insertarRecibidoSeguro(m: {
  resend_email_id: string; from_email: string; from_name: string; to_email: string;
  subject: string; message_id?: string; recibido_at: string; carpeta?: string;
}): Promise<ResultadoInsercion> {
  if (!URL || !KEY) return { ok: false, estado: 0, motivo: "SUPABASE_URL o SUPABASE_SERVICE_KEY sin configurar" };
  const cuerpo = JSON.stringify({ ...m, carpeta: m.carpeta ?? "recibidos", leido: false });
  const cabeceras = { "Content-Type": "application/json", apikey: KEY, Authorization: `Bearer ${KEY}`, Prefer: "return=representation" };
  // Primero upsert idempotente (si reentregan el mismo messageId no se duplica).
  let r: Response;
  try {
    r = await fetch(`${URL}/rest/v1/mail_messages?on_conflict=resend_email_id&Prefer=return=representation,resolution=merge-duplicates`, {
      method: "POST", headers: cabeceras, body: cuerpo,
    });
  } catch (e) {
    return { ok: false, estado: 0, motivo: `Supabase inalcanzable (${(e as Error).name})` };
  }
  if (r.status === 400 || r.status === 409) {
    // Si el índice unique de resend_email_id no existiera, el upsert falla: se
    // reintenta como inserción normal para no dejar el buzón ciego por esto.
    try {
      const r2 = await fetch(`${URL}/rest/v1/mail_messages`, { method: "POST", headers: cabeceras, body: cuerpo });
      if (r2.ok) {
        const j2 = (await r2.json().catch(() => null)) as { id: string }[] | null;
        if (j2?.[0]?.id) return { ok: true, id: j2[0].id, duplicado: false };
        return { ok: false, estado: r2.status, motivo: "insert sin id en la respuesta" };
      }
      if (r2.status === 409) return { ok: true, id: "", duplicado: true };
      r = r2;
    } catch (e) {
      return { ok: false, estado: 0, motivo: `Supabase inalcanzable en el reintento (${(e as Error).name})` };
    }
  }
  if (!r.ok) {
    const txt = (await r.text().catch(() => "")).slice(0, 300);
    const motivo = /could not connect|paused|timeout|ECONN|fetch failed/i.test(txt)
      ? `base de datos no responde: ${txt.slice(0, 140)}`
      : `PostgREST ${r.status}: ${txt.slice(0, 140)}`;
    return { ok: false, estado: r.status, motivo };
  }
  const j = (await r.json().catch(() => null)) as ({ id: string } & Record<string, unknown>)[] | { id?: string }[] | null;
  const id = (Array.isArray(j) ? j[0]?.id : undefined) ?? "";
  if (!id) return { ok: false, estado: r.status, motivo: "respuesta sin id (¿RLS o columnas cambiadas?)" };
  return { ok: true, id, duplicado: false };
}

/** Termómetro para el webhook: qué ve el servidor cuando intenta tocar la base. */
export async function estadoBuzon(): Promise<{
  variables: "ok" | "faltan"; acceso: "si" | "no"; estado: number; detalle: string;
  total: number | null; ultima: string | null;
}> {
  if (!URL || !KEY) return { variables: "faltan", acceso: "no", estado: 0, detalle: "SUPABASE_URL o SUPABASE_SERVICE_KEY ausentes en este entorno", total: null, ultima: null };
  let r: Response;
  try {
    r = await fetch(`${URL}/rest/v1/mail_messages?select=id,recibido_at&order=created_at.desc&limit=1`, {
      headers: { apikey: KEY, Authorization: `Bearer ${KEY}` },
    });
  } catch (e) {
    return { variables: "ok", acceso: "no", estado: 0, detalle: `inalcanzable: ${(e as Error).name}`, total: null, ultima: null };
  }
  const txt = (await r.text().catch(() => "")).slice(0, 240);
  if (!r.ok) {
    const detalle = /paused|could not connect/i.test(txt) ? `proyecto caído o pausado: ${txt.slice(0, 120)}` : `HTTP ${r.status}: ${txt.slice(0, 120)}`;
    return { variables: "ok", acceso: "no", estado: r.status, detalle, total: null, ultima: null };
  }
  let fila: { id: string; recibido_at: string | null }[] | null = null;
  try { fila = JSON.parse(txt); } catch { /* nada */ }
  let total: number | null = null;
  try {
    const rc = await fetch(`${URL}/rest/v1/mail_messages?select=id&limit=0`, {
      headers: { apikey: KEY, Authorization: `Bearer ${KEY}`, Prefer: "count=exact" },
    });
    const cr = rc.headers.get("content-range") || "";
    total = cr.includes("/") ? Number(cr.split("/")[1]) : null;
  } catch { /* opcional */ }
  return { variables: "ok", acceso: "si", estado: r.status, detalle: "PostgREST responde", total, ultima: fila?.[0]?.recibido_at ?? null };
}
