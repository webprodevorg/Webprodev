// ══ Render adaptativo (v3.53) — Gerard + consejo de su amigo «ciber» ════
// La sugerencia del amigo era sana en el fondo: la lectura ESTÁTICA del
// HTML no ve lo que el navegador pinta después (formularios inyectados por
// JS, teléfonos que aparecen tras hidratar). Su plan pedía una «browser
// rendering API» nueva; la corrección del taller: NO hace falta — Firecrawl
// ya está pagada e integrada (paso «vistazo») y devuelve el DOM renderizado.
// REGLA DE ORO (contra la tentación de renderizarlo todo):
//   — El render SOLO salta cuando la estática se queda corta:
//       a) la página «depende de JS» (llega casi vacía, mucho <script>), o
//       b) ni portada ni internas mostraron NINGÚN canal de contacto.
//     Una renderización por auditoría como máximo: cuota y latencia a raya.
//   — Si el render tampoco encuentra nada, se DECLARA (js_vacio) — eso
//     convierte las ausencias en confirmadas por dos vías, no en supuestas.
// Falla limpio a null si no hay clave o el servicio no responde: el resto
// de la radiografía nunca depende del render.
import { extraeTecnica, type SubCrawl, type Tecnica } from "./audit";

export type RazonRender = "js" | "canales";

/** ¿Hace falta abrir la página en un navegador remoto de verdad? */
export function decideRender(tecHome: Tecnica, sub: SubCrawl): RazonRender | null {
  if (tecHome.jsDependiente) return "js";
  const sinCanalesEnPortada =
    tecHome.forms === 0 &&
    !tecHome.canales.some((c) => c === "WhatsApp" || c === "teléfono" || c === "email");
  const sinCanalesEnInternas =
    sub.paginas === 0 || (sub.forms === 0 && !sub.tel && !sub.wa && !sub.mail);
  if (sinCanalesEnPortada && sinCanalesEnInternas) return "canales";
  return null;
}

export type RenderInfo = {
  ms: number;
  /** caracteres de texto visible tras el render (el «peso» real del contenido) */
  texto: number;
  tec: Tecnica;
  tel: boolean;
  wa: boolean;
  mail: boolean;
};

/** Abre la URL en el navegador remoto de Firecrawl y extrae lo pintado. */
export async function renderAdaptativo(finalUrl: string): Promise<RenderInfo | null> {
  const fc = process.env.FIRECRAWL_API_KEY;
  if (!fc || process.env.SCRAPER_OFF === "1") return null;
  try {
    const t0 = Date.now();
    const r = await fetch("https://api.firecrawl.dev/v1/scrape", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${fc}` },
      body: JSON.stringify({
        url: finalUrl,
        formats: ["rawHtml"],
        // 4 s: hidratación + widgets de contacto (tardíos vocaciones a aparecer).
        // Medido el 8-ago-2026 en v3.48 para el vistazo: 3,5 s bastaba para
        // intros; +0,5 s de margen por los widgets perezosos.
        waitFor: 4000,
      }),
      signal: AbortSignal.timeout(40_000),
      cache: "no-store",
    });
    if (!r.ok) {
      console.warn(`[render] firecrawl HTTP ${r.status}`);
      return null;
    }
    const j = await r.json();
    const raw = j?.data?.rawHtml;
    if (typeof raw !== "string" || raw.length < 200) return null;
    const html = raw.slice(0, 900_000);
    const tec = extraeTecnica(html);
    const texto = html
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim().length;
    return {
      ms: Date.now() - t0,
      texto,
      tec,
      tel: /href=["']tel:/i.test(html),
      wa: /wa\.me|api\.whatsapp\.com|whatsapp:\/\//i.test(html),
      mail: /href=["']mailto:/i.test(html),
    };
  } catch (e) {
    console.warn("[render] fallo:", e instanceof Error ? e.message.slice(0, 140) : e);
    return null;
  }
}
