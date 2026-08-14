// ══ Supabase — almacén de leads del diagnóstico (v3.66, orden de Gerard) ══
// Solo servidor (la clave secreta nunca viaja al cliente). Todo con fetch
// plano a PostgREST — cero dependencias nuevas, como manda la casa.
// En Vercel: SUPABASE_URL + SUPABASE_SERVICE_KEY (Settings → Env).
const SUPABASE_URL = process.env.SUPABASE_URL ?? "";
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_KEY ?? "";

export function supabaseOn(): boolean {
  return !!SUPABASE_URL && !!SUPABASE_KEY;
}

function headers(): Record<string, string> {
  return {
    "Content-Type": "application/json",
    apikey: SUPABASE_KEY,
    Authorization: `Bearer ${SUPABASE_KEY}`,
  };
}

export type LeadIn = {
  nombre: string;
  email: string;
  telefono?: string;
  web_url?: string;
  lang: string;
  consent: boolean;
  origen?: string;
};

/** Crea el lead y devuelve su id (uuid). null si falla → la web sigue viva. */
export async function insertLead(d: LeadIn): Promise<string | null> {
  if (!supabaseOn()) return null;
  try {
    const r = await fetch(`${SUPABASE_URL}/rest/v1/leads`, {
      method: "POST",
      headers: { ...headers(), Prefer: "return=representation" },
      body: JSON.stringify(d),
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });
    if (!r.ok) {
      console.warn(`[supabase] insert HTTP ${r.status}: ${(await r.text()).slice(0, 200)}`);
      return null;
    }
    const j = (await r.json()) as { id?: string }[];
    return j?.[0]?.id ?? null;
  } catch (e) {
    console.warn("[supabase] insert fallo:", e instanceof Error ? e.message.slice(0, 120) : e);
    return null;
  }
}

/** v3.89 (Gerard): «que no lo registre si ya está registrado» — si el email
    ya existe en la base, ACTUALIZA la fila (conserva el historial del primer
    contacto y añade lo nuevo) y devuelve su id; si no existe, INSERTA.
    Así la misma persona nunca deja dos filas, ni desde el diagnóstico ni
    desde la calculadora. */
export async function upsertLead(d: LeadIn): Promise<string | null> {
  if (!supabaseOn()) return null;
  try {
    // 1) buscar por email (normalizado a minúsculas ya en la API)
    const bus = await fetch(
      `${SUPABASE_URL}/rest/v1/leads?email=eq.${encodeURIComponent(d.email)}&select=id&limit=1`,
      { headers: headers(), signal: AbortSignal.timeout(10_000), cache: "no-store" },
    );
    if (!bus.ok) {
      console.warn(`[supabase] lookup HTTP ${bus.status}`);
      return null;
    }
    const fila = (await bus.json()) as { id?: string }[];
    if (fila?.[0]?.id) {
      // ya existe → actualizar contacto (nunca pisar `baja`)
      const ok = await updateLead(fila[0].id, {
        nombre: d.nombre,
        telefono: d.telefono ?? "",
        web_url: d.web_url ?? "",
        lang: d.lang,
        consent: d.consent,
        origen: d.origen ?? "test",
      });
      return ok ? fila[0].id : null;
    }
    // 2) no existe → insertar
    return await insertLead(d);
  } catch (e) {
    console.warn("[supabase] upsert fallo:", e instanceof Error ? e.message.slice(0, 120) : e);
    return null;
  }
}

/** Actualiza un lead por id (resultados del diagnóstico, marca de envío…). */
export async function updateLead(id: string, patch: Record<string, unknown>): Promise<boolean> {
  if (!supabaseOn()) return false;
  try {
    const r = await fetch(`${SUPABASE_URL}/rest/v1/leads?id=eq.${encodeURIComponent(id)}`, {
      method: "PATCH",
      headers: { ...headers(), Prefer: "return=minimal" },
      body: JSON.stringify(patch),
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });
    if (!r.ok) {
      console.warn(`[supabase] update HTTP ${r.status}`);
      return false;
    }
    return true;
  } catch (e) {
    console.warn("[supabase] update fallo:", e instanceof Error ? e.message.slice(0, 120) : e);
    return false;
  }
}

/** Baja de comunicaciones (unsubscribe). */
export async function bajaPorEmail(email: string): Promise<boolean> {
  if (!supabaseOn()) return false;
  try {
    const r = await fetch(`${SUPABASE_URL}/rest/v1/leads?email=eq.${encodeURIComponent(email)}`, {
      method: "PATCH",
      headers: { ...headers(), Prefer: "return=minimal" },
      body: JSON.stringify({ baja: true }),
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });
    return r.ok;
  } catch {
    return false;
  }
}

/** Leads listos para el correo semanal: con informe, sin baja, nunca enviados,
    creados hace al menos `dias` días (madurez: ya tienen datos del diagnóstico). */
export async function leadsPendientes(limite = 15, dias = 7): Promise<Record<string, unknown>[]> {
  if (!supabaseOn()) return [];
  try {
    const desde = new Date(Date.now() - dias * 86_400_000).toISOString();
    const r = await fetch(
      `${SUPABASE_URL}/rest/v1/leads?baja=eq.false&informe=not.is.null&email_enviado_at=is.null&created_at=lte.${encodeURIComponent(desde)}&order=created_at.asc&limit=${limite}`,
      { headers: headers(), signal: AbortSignal.timeout(10_000), cache: "no-store" },
    );
    if (!r.ok) return [];
    return (await r.json()) as Record<string, unknown>[];
  } catch {
    return [];
  }
}
