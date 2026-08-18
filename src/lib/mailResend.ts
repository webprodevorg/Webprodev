// ══ Buzón WebProDev — llamadas a la API de Resend (v3.94.40) ══
const KEY = process.env.RESEND_API_KEY ?? "";
const API = "https://api.resend.com";

async function r<T>(path: string, opts: RequestInit = {}): Promise<T | null> {
  if (!KEY) return null;
  try {
    const res = await fetch(`${API}${path}`, { ...opts, headers: { Authorization: `Bearer ${KEY}`, ...(opts.headers ?? {}) } });
    if (!res.ok) {
      const txt = await res.text().catch(() => "");
      console.error("resend error", res.status, path, txt.slice(0, 300));
      return null;
    }
    return (await res.json()) as T;
  } catch (e) {
    console.error("resend fetch fail", path, e);
    return null;
  }
}

export type EmailRecibidoResend = {
  id: string;
  subject: string | null;
  from: string;
  to: string[];
  html: string | null;
  text: string | null;
  created_at: string;
  headers?: { "message-id"?: string; "in-reply-to"?: string; references?: string | string[] };
};

export function getEmailResend(emailId: string): Promise<EmailRecibidoResend | null> {
  return r<EmailRecibidoResend>(`/emails/${emailId}`);
}

export type AdjuntoResend = { id: string; filename: string; content_type: string; size: number };

export function listarAdjuntosResend(emailId: string): Promise<AdjuntoResend[] | null> {
  return r<AdjuntoResend[]>(`/emails/${emailId}/attachments`);
}

export async function descargarAdjuntoResend(emailId: string, attachmentId: string): Promise<Buffer | null> {
  if (!KEY) return null;
  try {
    const res = await fetch(`${API}/emails/${emailId}/attachments/${attachmentId}`, { headers: { Authorization: `Bearer ${KEY}` } });
    if (!res.ok) return null;
    return Buffer.from(await res.arrayBuffer());
  } catch {
    return null;
  }
}

/** Copia de seguridad: reenvía el correo recibido a otra dirección (p. ej. tu Gmail). */
export function reenviarCopia(emailId: string, to: string[]): Promise<unknown> {
  return r(`/emails/${emailId}/forward`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ to }) });
}

export type EnviarArgs = {
  from: string; to: string[]; subject: string;
  html?: string; text?: string;
  inReplyTo?: string; references?: string[];
  attachments?: { content: string; filename: string }[];
};

export async function enviarEmail(a: EnviarArgs): Promise<string | null> {
  const body: Record<string, unknown> = {
    from: a.from, to: a.to, subject: a.subject,
    ...(a.html ? { html: a.html } : {}),
    ...(a.text ? { text: a.text } : {}),
    ...(a.inReplyTo ? { in_reply_to: a.inReplyTo } : {}),
    ...(a.references ? { references: a.references } : {}),
    ...(a.attachments?.length ? { attachments: a.attachments } : {}),
  };
  const res = await r<{ id: string }>("/emails", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return res?.id ?? null;
}

/** Crea el webhook de inbound (una vez) y devuelve {id, signing_secret}. */
export function crearWebhookInbound(url: string): Promise<{ id: string; signing_secret: string } | null> {
  return r(`/webhooks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ url, events: ["email.received"] }),
  });
}
