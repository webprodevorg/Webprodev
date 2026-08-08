// ══ La batería de la radiografía ═════════════════════════════════════════
// Análisis determinista y exhaustivo de una web pública:
//   descarga → cabeceras → DNS/correo → TLS → SEO/GEO markup → sondas
//   pasivas → PÁGINAS INTERNAS (sitemap + enlaces, v3.48) → Google
//   PageSpeed MÓVIL + ORDENADOR (v3.48) → puntuación por categorías.
// La captura con visión por IA (v3.48) vive en lib/vision.ts y la ruta.
// Todo lo que aquí se afirma viene MEDIDO; lo que no se puede medir, se
// declara "no verificable". Cero humo también en el diagnóstico.
import { promises as dnsPromises } from "dns";
import tls from "tls";
import { tr, type Lang } from "./i18n";
import { txtHallazgo } from "./audit-i18n";

export type Sev = "ok" | "aviso" | "fallo";
export type CatKey =
  | "velocidad"
  | "visibilidad"
  | "presenciaIA"
  | "conversion"
  | "seguridad"
  | "correo";

export const CAT_LABEL: Record<CatKey, string> = {
  velocidad: "Velocidad",
  visibilidad: "Cómo te ve Google",
  presenciaIA: "Cómo te ven las IA",
  conversion: "Fugas de clientes",
  seguridad: "Seguridad y confianza",
  correo: "Correo y spam",
};

export type Hallazgo = {
  cat: CatKey;
  sev: Sev;
  titulo: string;
  detalle: string;
  /** Traducción a idioma de negocio: qué significa para el cliente */
  queSignifica: string;
};

export type Paso = {
  id: string;
  label: string;
  estado: "run" | "ok" | "aviso" | "fallo";
  detalle?: string;
};

export type PsiRes = {
  perf: number; seo: number; a11y: number; bp: number;
  fcp?: string; lcp?: string; tbt?: string; cls?: string; si?: string;
  captura?: string; // dataURL del screenshot final de Lighthouse
  /** v3.54: datos de CAMPO de Chrome (CrUX) — usuarios reales, no
      laboratorio. El INP (tiempo hasta que la web reacciona al tocarla)
      SOLO existe aquí. null = Chrome aún no tiene suficientes visitas
      medidas (lo normal en pymes: se declara, no es un fallo). */
  crux?: Crux;
};

/** Métrica de campo: percentil 75 de visitas reales (28 días). */
export type CruxMet = { p75: number; cat: "FAST" | "AVERAGE" | "SLOW" | string };
export type Crux = {
  /** pagina = visitas de ESTA url · origen = de todo el dominio (fallback) */
  alcance: "pagina" | "origen";
  lcp?: CruxMet;
  inp?: CruxMet;
  cls?: CruxMet;
} | null;

/** v3.48 (Gerard): lo que la visión por IA vio en la CAPTURA real — no en
    el código. Caso pedido: el titular que se ve enorme pero no está
    declarado como H1. Es APOYO visual: puede equivocarse, y así se declara
    en el prompt. Se rellena en la ruta (captura Firecrawl + NIM visión). */
export type Vision = {
  titularGrande: boolean;
  titularTexto: string | null;
  formularioVisible: boolean;
  chatVisible: boolean;
  negocio: string | null;
};

export type Informe = {
  url: string;
  finalUrl: string;
  dominio: string;
  fecha: string;
  durMs: number;
  scores: Record<CatKey | "global", number>;
  hallazgos: Hallazgo[];
  psi: PsiRes | null;
  /** v3.48 (Gerard): Google mide las DOS caras — la misma web no se porta
      igual en móvil que en ordenador, y el informe solo contaba una. */
  psiDesktop: PsiRes | null;
  /** v3.48: segunda mirada visual sobre la captura real (apoyo, no prueba). */
  vision?: Vision | null;
  /** v3.58 (caso real Gerard: el https de la raíz muerto y www viva): si la
      dirección tal como se escribió no abría y la web se encontró en una
      variante (www / http / https), aquí queda constancia del rescate —
      declarado en el paso y con su propio hallazgo medido. */
  rescate?: { desde: string; hasta: string; motivo: string } | null;
  /** v3.60 (Gerard): capa OSINT pasiva — subdominios de Certificate
      Transparency, archivo público Wayback, DNS completo (IPv6/CAA/NS) y
      DKIM. Todo público, todo pasivo; si falta, declarado. */
  osint?: OsintHuella | null;
  /** v3.48 (Gerard): el informe cerraba sin decir qué podemos hacer por
      ESA web en concreto. Lista determinista: lo medido hoy → cómo se te
      soluciona (sin precios; los números se piden en la calculadora). */
  servicios: { de: string; a: string }[];
  metricas: {
    ttfbMs: number;
    /** v3.54: mediana de 3 mediciones — las muestras quedan visibles. */
    ttfbMuestras?: number[];
    pesoKb: number;
    recursosAprox: number;
    palabras: number;
    generator?: string;
  };
  tls: { emisor: string; caduca: string; dias: number } | null;
  /** v3.46: cómo está construida la web (stack, JS, formularios, canales) —
      medido del HTML, nunca supuesto. */
  tecnica?: Tecnica;
  /** v3.36: quién es el dominio, según el registro público (RDAP/WHOIS).
      Solo se publica si el registro responde; si no, null y se declara. */
  registroDominio: {
    registrado?: string;
    caduca?: string;
    diasParaCaducidad?: number;
    edadMeses?: number;
    registrador?: string;
  } | null;
  correo: { mx: string[]; spf: boolean; dmarc: boolean };
  captura: string | null;
  ia: {
    resumen: string;
    secciones: { cat: CatKey; texto: string }[];
    plan: string[];
    /** Párrafo que une test + radiografía (solo si llega contexto del test) */
    conjunto?: string;
    /** v3.41 (Gerard): WhatsApp escrito por la IA según el diagnóstico —
        de parte del visitante hacia Gerard. Si no viene, plantillas fijas. */
    whatsapp?: string;
  } | null;
};

/** Contexto del test para el resumen conjunto (lo manda el diagnóstico). */
export type ContextoTest = {
  nombre: string;
  notaTest: number;
  perfil: string; // id del perfil
  plata: string; // «mi web tiene fugas»
  marcas: string[];
  lang: Lang; // v3.22: idioma de la redacción (pasos, relato, IA)
  /** v3.59: respuestas libres del test, en palabras del propio cliente.
      Son CONFESIÓN, no medición — van al contexto de la IA como cita. */
  propiasPalabras?: string[];
};

/* ─────────────────────────── utilidades base ─────────────────────────── */

export function normalizaUrl(input: string): URL | null {
  let s = input.trim();
  if (!s || s.length > 200) return null;
  if (!/^https?:\/\//i.test(s)) s = `https://${s}`;
  let u: URL;
  try { u = new URL(s); } catch { return null; }
  if (u.protocol !== "http:" && u.protocol !== "https:") return null;
  if (!u.hostname.includes(".") && u.hostname !== "localhost") return null;
  return u;
}

/** SSRF básico: el host debe resolver a IP pública. */
async function esHostPublico(host: string): Promise<boolean> {
  const priv = (ip: string) =>
    /^10\./.test(ip) || /^127\./.test(ip) || /^169\.254\./.test(ip) ||
    /^192\.168\./.test(ip) || /^172\.(1[6-9]|2\d|3[01])\./.test(ip) ||
    ip === "0.0.0.0" || ip === "::1" || /^f[cd]/i.test(ip) || /^fe80/i.test(ip);
  try {
    const v4 = await dnsPromises.lookup(host, { all: true });
    if (v4.length === 0) return false;
    return v4.every((a) => !priv(a.address));
  } catch { return false; }
}

const UA =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1 (compatible; RadiografiaWebProDev/1.0; +https://webprodev.eu/analiza)";

export type Descarga = {
  finalUrl: string;
  status: number;
  headers: Record<string, string>;
  html: string;
  ttfbMs: number;
  /** v3.54: las hasta-3 muestras reales de TTFB (ttfbMs es su mediana). */
  ttfbMuestras: number[];
  bytes: number;
  redir: string[];
};

/** Descarga siguiendo redirecciones a mano (cada salto vuelve a pasar el filtro SSRF). */
export async function descargar(urlInicial: URL): Promise<Descarga> {
  const t0 = Date.now();
  const redir: string[] = [];
  let actual = urlInicial.toString();
  let res: Response | null = null;

  for (let salto = 0; salto <= 4; salto++) {
    const u = new URL(actual);
    if (!(await esHostPublico(u.hostname))) throw new Error("HOST_PRIVADO");
    res = await fetch(actual, {
      headers: { "User-Agent": UA, Accept: "text/html,application/xhtml+xml" },
      redirect: "manual",
      signal: AbortSignal.timeout(15000),
      cache: "no-store",
    });
    const ttfb = Date.now() - t0;
    if ([301, 302, 303, 307, 308].includes(res.status)) {
      const loc = res.headers.get("location");
      if (!loc) break;
      redir.push(`${res.status} → ${loc}`);
      actual = new URL(loc, actual).toString();
      continue;
    }
    const buf = await res.arrayBuffer();
    const bytes = buf.byteLength;
    const html = new TextDecoder("utf-8").decode(buf.slice(0, 700_000));
    const headers: Record<string, string> = {};
    res.headers.forEach((v, k) => (headers[k.toLowerCase()] = v));
    /* v3.54: una sola medición de TTFB puede mentir (pico de red). Dos
       sondas extra SOLO de cabeceras (se cancela el cuerpo al instante)
       contra la URL final, y el número publicado es la MEDIANA de las
       muestras reales — todas quedan visibles en el informe. */
    const muestras = [ttfb];
    for (let i = 0; i < 2; i++) {
      try {
        const t = Date.now();
        const r2 = await fetch(actual, {
          headers: { "User-Agent": UA, Accept: "text/html,application/xhtml+xml" },
          redirect: "follow",
          signal: AbortSignal.timeout(9000),
          cache: "no-store",
        });
        muestras.push(Date.now() - t);
        await r2.body?.cancel();
      } catch { /* si una sonda falla, la mediana se hace con menos muestras — se declara */ }
    }
    const ordenadas = [...muestras].sort((a, b) => a - b);
    const mediana = ordenadas[Math.floor(ordenadas.length / 2)];
    return { finalUrl: actual, status: res.status, headers, html, ttfbMs: mediana, ttfbMuestras: muestras, bytes, redir };
  }
  throw new Error("DEMASIADAS_REDIRECCIONES");
}

/** v3.58 (caso real: https://eloraculodelcorazon.com no responde y
    https://www.eloraculodelcorazon.com vive en CloudFront): si la URL
    escrita no abre, antes de rendirnos probamos las variantes naturales —
    la gente escribe las direcciones «a ojo» y cada web vive donde vive.
    Máximo 3 candidatas, siempre distintas de la original. */
function variantesRescate(u0: URL): URL[] {
  const host = u0.hostname;
  const base = host.replace(/^www\./i, "");
  const ruta = u0.pathname === "/" ? "/" : u0.pathname + u0.search;
  const candidatas = [
    `https://${host.toLowerCase() === base.toLowerCase() ? `www.${base}` : base}${ruta}`,
    `http://${base}${ruta}`,
    `http://www.${base}${ruta}`,
  ];
  const visto = new Set([u0.toString()]);
  const out: URL[] = [];
  for (const c of candidatas) {
    if (visto.has(c)) continue;
    visto.add(c);
    try { out.push(new URL(c)); } catch { /* candidata imposible: fuera */ }
  }
  return out;
}

/* ─────────────────────────── extracción HTML ─────────────────────────── */

type Seo = ReturnType<typeof extraeSeo>;

function pickMeta(html: string, re: RegExp): string | null {
  const m = html.match(re);
  return m ? (m[1] ?? m[2] ?? "").trim() : null;
}

/** matchAll compatible con target es5 del tsconfig. */
function matchAllGlobal(html: string, re: RegExp): RegExpExecArray[] {
  const flags = re.flags.includes("g") ? re.flags : re.flags + "g";
  const r = new RegExp(re.source, flags);
  const out: RegExpExecArray[] = [];
  let m: RegExpExecArray | null;
  while ((m = r.exec(html)) !== null) {
    out.push(m);
    if (m[0] === "") r.lastIndex++;
  }
  return out;
}

export function extraeSeo(html: string) {
  const title = pickMeta(html, /<title[^>]*>([\s\S]{0,300}?)<\/title>/i);
  const desc = pickMeta(html, /<meta[^>]+name=["']description["'][^>]+content=["']([^"']{0,400})["']/i)
    ?? pickMeta(html, /<meta[^>]+content=["']([^"']{0,400})["'][^>]+name=["']description["']/i);
  const lang = pickMeta(html, /<html[^>]+lang=["']([^"']{1,10})["']/i);
  const viewport = /<meta[^>]+name=["']viewport["']/i.test(html);
  const canonical = pickMeta(html, /<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i)
    ?? pickMeta(html, /<link[^>]+href=["']([^"']+)["'][^>]+rel=["']canonical["']/i);
  const robotsMeta = pickMeta(html, /<meta[^>]+name=["']robots["'][^>]+content=["']([^"']{0,120})["']/i);
  const generator = pickMeta(html, /<meta[^>]+name=["']generator["'][^>]+content=["']([^"']{0,120})["']/i);
  /* v3.48: límite 400→3000 + lectura con cabeza — las animaciones letra a
     letra anidan spans con clases kilométricas (tailwind), y el </h1> real
     quedaba fuera de alcance (casos reales medidos: la óptica ~500 chars,
     la propia webprodev.eu 1.484 chars hasta el cierre). Además, si el H1
     lleva texto accesible (sr-only / visually-hidden), esa es la versión
     canónica oficial — si no, el texto animado sale duplicado («Hola, Hola»). */
  const limpiaH1 = (inner: string): string => {
    const sr: string[] = [];
    for (const m of matchAllGlobal(inner, /<(?:span|p|div|em|strong|b|i)[^>]+class=["'][^"']*(?:sr-only|visually-?hidden)[^"']*["'][^>]*>([\s\S]{0,300}?)<\/(?:span|p|div|em|strong|b|i)>/gi)) {
      const t = m[1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
      if (t) sr.push(t);
    }
    if (sr.length) return sr.join(" ");
    return inner.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  };
  const h1s = matchAllGlobal(html, /<h1[^>]*>([\s\S]{0,3000}?)<\/h1>/gi).map((m) =>
    limpiaH1(m[1]),
  ).filter((t) => t.length > 0);
  /* v3.48 (Gerard, caso óptica): si no hay H1 declarado pero SÍ un titular
     visible (H2/og:title), no es «no hay rótulo» sino «rótulo no marcado». */
  const h2s = matchAllGlobal(html, /<h2[^>]*>([\s\S]{0,300}?)<\/h2>/gi)
    .map((m) => m[1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim())
    .filter((t) => t.length > 2)
    .slice(0, 6);
  const og = (prop: string) =>
    pickMeta(html, new RegExp(`<meta[^>]+property=["']og:${prop}["'][^>]+content=["']([^"']{0,300})["']`, "i"));
  const hreflang = /<link[^>]+hreflang=/i.test(html);
  const iconoLink = /<link[^>]+rel=["'](?:shortcut )?icon/i.test(html);

  // JSON-LD → tipos declarados
  const ldTypes: string[] = [];
  for (const m of matchAllGlobal(html, /<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]{0,20000}?)<\/script>/gi)) {
    try {
      const walk = (o: any) => {
        if (!o || typeof o !== "object") return;
        const t = o["@type"];
        if (t) (Array.isArray(t) ? t : [t]).forEach((x: string) => ldTypes.push(String(x)));
        for (const v of Object.values(o)) {
          if (Array.isArray(v)) v.forEach(walk);
          else if (v && typeof v === "object") walk(v);
        }
      };
      walk(JSON.parse(m[1]));
    } catch { /* json-ld roto también es un hallazgo */ }
  }

  const imgs = (html.match(/<img\b/gi) ?? []).length;
  const imgsAlt = (html.match(/<img\b[^>]*\balt=["'][^"']+["']/gi) ?? []).length;
  const telLink = /href=["']tel:/i.test(html);
  const mailLink = /href=["']mailto:/i.test(html);
  const waLink = /wa\.me|api\.whatsapp\.com/i.test(html);
  const forms = (html.match(/<form\b/gi) ?? []).length;
  const scripts = (html.match(/<script\b/gi) ?? []).length;
  const estilos = (html.match(/<link[^>]+rel=["']stylesheet/gi) ?? []).length;
  const recursos = (html.match(/\b(?:src|href)=["']https?:\/\//gi) ?? []).length;
  const textoVisible = html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ");
  const palabras = textoVisible.split(/\s+/).filter((w) => w.length > 2).length;
  const rePalabras = (re: RegExp) => re.test(html) || re.test(textoVisible);

  return {
    title, desc, lang, viewport, canonical, robotsMeta, generator,
    h1s, h2s, ldTypes: [...new Set(ldTypes)], hreflang, iconoLink,
    og: { title: og("title"), desc: og("description"), image: og("image") },
    imgs, imgsAlt, telLink, mailLink, waLink, forms, scripts, estilos, recursos, palabras,
    menciona: {
      cita: rePalabras(/\b(pide\s+cita|pedir\s+cita|reserva|reserveu|cita\s+previa|demana)\b/i),
      presupuesto: rePalabras(/presupuesto|pressupost|quote|precio cerrado/i),
      contacta: rePalabras(/cont[áa]ct|contacte|llama|truca|escr[íi]b/i),
      horario: rePalabras(/horario|horari|opening|abierto|obert/i),
      resenas: rePalabras(/reseñas|testimonios|opiniones|ressenyes|reviews/i),
      direccion: /\d{5}\s*[,\s]|Calle|Carrer|C\/|Avinguda|Avda\.|Plaça/i.test(html),
      privacidad: rePalabras(/privacidad|privacitat|aviso\s+legal|cookie/i),
    },
  };
}

/* ─────────────────────── radiografía técnica (v3.46) ───────────────────
   Pedido de Gerard: el diagnóstico no entendía CÓMO está construida la
   web — JS, formularios, stack, canales reales. Estas señales se leen del
   HTML medido; nada se supone, todo lo que se afirma sale de aquí.     */
export type Tecnica = {
  stack: string[];      // "Next.js", "WordPress", "Shopify"…
  scripts: number;      // total de <script>
  scriptsExt: number;   // <script src=…>
  forms: number;        // nº de <form>
  campos: string[];     // tipos de <input> únicos (email, tel, date…)
  jsDependiente: boolean; // poco texto SSR + mucho JS: sin JS no hay web
  canales: string[];    // WhatsApp, teléfono, email, Google Maps, reservas…
  comercio: string[];   // WooCommerce, Shopify, Stripe…
  analitica: string[];  // GA/Tag Manager, Meta Pixel…
  /** v3.48 (Gerard): chatbots, asistentes e IA — Intercom, Tidio… o
      «a medida» cuando hay señal pero el motor no se identifica. */
  chatbots: string[];
  /** v3.48 (Gerard): la radiografía ya no mira solo la portada — el
      teléfono, el formulario o el chat suelen vivir en /contacto. */
  sub?: SubCrawl;
  /** v3.53 (Gerard + su amigo «ciber»): render adaptativo — solo cuando la
      estática se quedaba corta (web JS-dependiente o cero canales), la web
      se abrió en un navegador remoto real (Firecrawl ya integrado: NINGUNA
      API nueva) y lo pintado se fusionó con lo del código base.
      rescate: lo que apareció SOLO con el JS ejecutado. */
  render?: { razon: "js" | "canales"; ms: number; texto: number; rescate: string[] };
};

/** Lo encontrado mirando las páginas internas (sitemap + enlaces propios). */
export type SubCrawl = {
  paginas: number;      // páginas internas que respondieron
  forms: number;
  campos: string[];
  tel: boolean;
  wa: boolean;
  mail: boolean;
  chatbots: string[];
  /** rutas con alguna puerta de contacto (form, tel, wa, mail) */
  contactoEn: string[];
  /** v3.54: rutas del PROPIO dominio que respondieron 404/410 («no
      existe»). Solo se declara con el status medido, nunca supuesto. */
  rotas: { path: string; status: number }[];
};

/* Firmas de chat/asistente conocidas. Si ninguna casa pero hay señal de
   asistente en el código, se declara «a medida o motor no identificado» —
   nunca se adivina el fabricante. Caso real de Gerard: Arnamar lleva una
   IA a medida y la radiografía no la veía. */
const CHAT_FIRMAS: [RegExp, string][] = [
  [/\bintercom\b|widget\.intercom/i, "Intercom"],
  [/tawk\.to/i, "Tawk.to"],
  [/crisp\.chat/i, "Crisp"],
  [/\btidio/i, "Tidio"],
  [/zopim|zendesk|zdassets/i, "Zendesk"],
  [/conversations-visitor|hubspot.*messages|messages\.hubspot/i, "HubSpot"],
  [/livechatinc/i, "LiveChat"],
  [/drift\.com|driftt/i, "Drift"],
  [/landbot/i, "Landbot"],
  [/botpress/i, "Botpress"],
  [/voiceflow/i, "Voiceflow"],
  [/jivosite|jivochat/i, "JivoChat"],
  [/smartsupp/i, "Smartsupp"],
  [/\bolark\b/i, "Olark"],
  [/chatwoot/i, "Chatwoot"],
  [/manychat/i, "ManyChat"],
  [/userlike/i, "Userlike"],
  [/freshchat|freshworks.*messaging/i, "Freshchat"],
  [/kommunicate/i, "Kommunicate"],
  [/\bchatra\b/i, "Chatra"],
  [/chatbase/i, "Chatbase"],
  [/cal\.com|calendly\.com/i, "agenda con chat (Cal.com/Calendly)"],
];
const CHAT_GENERICO =
  /\/api\/(chat|assistant|asistente|ia)\b|data-chatbot|asistente\s+(virtual|inteligente)|chat\s+con\s+(ia|inteligencia)|whatsapp[-_]widget|chat[-_]widget/i;

export function detectaChatbots(html: string): string[] {
  const out: string[] = [];
  for (const [re, nombre] of CHAT_FIRMAS) if (re.test(html)) out.push(nombre);
  if (out.length === 0 && CHAT_GENERICO.test(html)) {
    out.push("asistente/IA (a medida o motor no identificado)");
  }
  return out;
}

export function extraeTecnica(html: string): Tecnica {
  const stack: string[] = [];
  if (/__NEXT_DATA__|\/_next\//i.test(html)) stack.push("Next.js");
  if (/wp-content|wp-includes/i.test(html) || /<meta[^>]+name=["']generator["'][^>]+content=["'][^"']*WordPress/i.test(html)) stack.push("WordPress");
  if (/cdn\.shopify\.com|Shopify\.theme/i.test(html)) stack.push("Shopify");
  if (/woocommerce|add-to-cart/i.test(html)) stack.push("WooCommerce");
  if (/static\.wixstatic\.com/i.test(html) || /data-wix-|X-Wix-Request-Id/i.test(html)) stack.push("Wix");
  if (/static1\.squarespace\.com|data-sqs-type|squarespace/i.test(html) && /squarespace/i.test(html)) stack.push("Squarespace");
  if (/data-wf-|webflow\.js/i.test(html)) stack.push("Webflow");
  if (/framerusercontent\.com|data-framer/i.test(html)) stack.push("Framer");
  if (/content=["'][^"']*PrestaShop|var prestashop/i.test(html)) stack.push("PrestaShop");
  if (/id=["']__nuxt|__NUXT__/i.test(html)) stack.push("Nuxt");
  if (/ng-version=/i.test(html)) stack.push("Angular");
  if (/data-sveltekit|__sveltekit/i.test(html)) stack.push("SvelteKit");
  if (/\bdata-reactroot\b/i.test(html)) stack.push("React");

  const scripts = (html.match(/<script\b/gi) ?? []).length;
  const scriptsExt = (html.match(/<script[^>]+src=/gi) ?? []).length;
  const forms = (html.match(/<form\b/gi) ?? []).length;
  const campos = [...new Set(
    [...html.matchAll(/<input[^>]+type=["']?([a-z]+)/gi)].map((m) => m[1].toLowerCase()),
  )].sort().slice(0, 8);

  const canales: string[] = [];
  if (/wa\.me|api\.whatsapp\.com|whatsapp:\/\//i.test(html)) canales.push("WhatsApp");
  if (/href=["']tel:/i.test(html)) canales.push("teléfono");
  if (/href=["']mailto:/i.test(html)) canales.push("email");
  if (/google\.com\/maps|maps\.google|google\.com\/maps\/embed|maps\.app\.goo/i.test(html)) canales.push("Google Maps");
  if (/calendly\.com/i.test(html)) canales.push("Calendly");
  if (/booksy/i.test(html)) canales.push("Booksy");
  if (/simplybook|fresha\.com|treatwell/i.test(html)) canales.push("reservas online");
  if (/instagram\.com/i.test(html)) canales.push("Instagram");
  if (/facebook\.com|fb\.com/i.test(html)) canales.push("Facebook");
  if (/tiktok\.com/i.test(html)) canales.push("TikTok");
  if (/youtube\.com|youtu\.be/i.test(html)) canales.push("YouTube");

  const comercio: string[] = [];
  if (/woocommerce|add-to-cart/i.test(html)) comercio.push("carrito (WooCommerce)");
  if (/cdn\.shopify\.com/i.test(html) && /\/cart\b/i.test(html)) comercio.push("carrito (Shopify)");
  if (/js\.stripe\.com|stripe\.com\/v3/i.test(html)) comercio.push("Stripe");
  if (/paypal\.com|paypalobjects/i.test(html)) comercio.push("PayPal");
  if (/redsys|paycomet|bizum/i.test(html)) comercio.push("pago (Redsys/Paycomet/Bizum)");

  const analitica: string[] = [];
  if (/googletagmanager\.com|gtag\(|dataLayer/i.test(html)) analitica.push("Google Analytics / Tag Manager");
  if (/connect\.facebook\.net|fbq\(/i.test(html)) analitica.push("Meta Pixel");
  if (/hotjar|clarity\.ms/i.test(html)) analitica.push("mapas de calor (Hotjar/Clarity)");
  if (/plausible\.io|umami/i.test(html)) analitica.push("analítica privada (Plausible/Umami)");

  const textoVisible = html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const jsDependiente =
    textoVisible.length < 500 &&
    (scriptsExt >= 2 || /__NEXT_DATA__|__NUXT__|data-reactroot|ng-version|data-sveltekit/i.test(html));

  return { stack, scripts, scriptsExt, forms, campos, jsDependiente, canales, comercio, analitica, chatbots: detectaChatbots(html) };
}

/* ─────────────────────────── sondas pasivas ──────────────────────────── */

async function sonda(url: string, esperaMs = 8000): Promise<{ status: number; cuerpo: string } | null> {
  try {
    const r = await fetch(url, {
      headers: { "User-Agent": UA },
      signal: AbortSignal.timeout(esperaMs),
      redirect: "follow",
    });
    const t = await r.text();
    return { status: r.status, cuerpo: t.slice(0, 20_000) };
  } catch { return null; }
}

/* ── más allá de la portada (v3.48, Gerard) ────────────────────────────
   «El teléfono no se puede tocar» resultó ser falso en webs que lo tienen
   en /contacto; «no hay formulario» era falso en webs con formulario en
   una subpágina. La radiografía ahora mira las páginas internas reales
   (sitemap + enlaces propios) antes de AFIRMAR nada sobre contacto. */

/** Candidatas internas: sitemap.xml (cuerpo ya descargado) + enlaces del
    HTML de portada, priorizando rutas de contacto/reserva/servicios. */
function urlsInternas(html: string, sitemapXml: string | null, origen: string, tope = 8): string[] {
  let host: string;
  try { host = new URL(origen).hostname.replace(/^www\./, ""); } catch { return []; }
  const visto = new Set<string>();
  const bolsa: { u: string; p: number }[] = [];
  const empuja = (crudo: string) => {
    let u: URL;
    try { u = new URL(crudo.trim(), origen); } catch { return; }
    if (u.protocol !== "http:" && u.protocol !== "https:") return;
    if (u.hostname.replace(/^www\./, "") !== host) return;
    const path = u.pathname.replace(/\/+$/, "") || "/";
    if (path === "/") return;
    if (/\.(pdf|jpe?g|png|webp|avif|gif|svg|css|js|mjs|xml|txt|ico|zip|mp4|webm|woff2?|json)$/i.test(path)) return;
    if (/wp-content|\/feed\b|\/tag\/|\/author\/|\/page\/\d|\/cdn-cgi\//i.test(path)) return;
    const clave = `${u.origin}${path}`;
    if (visto.has(clave)) return;
    visto.add(clave);
    const peso =
      /contact|contacte|kontakt|contatti|contato|pristup/i.test(path) ? 4 :
      /reserva|booking|cita|citaprevia|pedir|agenda|book|appoint|quote|budget|presupuest|pressupost|devis|preventiv/i.test(path) ? 3 :
      /servic|serveis|servizi|leistungen|prestation|product|tienda|shop|botiga|catalog|tarif|preis|price/i.test(path) ? 2 :
      /about|quien|qui-som|nosotros|nosaltres|uber-uns|chi-siamo|a-propos|equipo|equip|team|legal|privac|avis/i.test(path) ? 1 : 0;
    bolsa.push({ u: `${u.origin}${path}`, p: peso });
  };
  if (sitemapXml) {
    for (const m of matchAllGlobal(sitemapXml, /<loc>([^<]{4,220})<\/loc>/gi)) empuja(m[1]);
  }
  for (const m of matchAllGlobal(html, /href=["']([^"'#<>]{1,200})["']/gi)) empuja(m[1]);
  return bolsa
    .sort((a, b) => b.p - a.p || a.u.length - b.u.length)
    .slice(0, tope)
    .map((x) => x.u);
}

/** Descarga y resume las páginas internas: formularios, tel/wa/mail, chatbots. */
async function rastrearInternas(d: Descarga, sitemapBody: string | null): Promise<SubCrawl> {
  const origen = new URL(d.finalUrl).origin;
  const urls = urlsInternas(d.html, sitemapBody, origen, 8);
  const vacia: SubCrawl = { paginas: 0, forms: 0, campos: [], tel: false, wa: false, mail: false, chatbots: [], contactoEn: [], rotas: [] };
  if (urls.length === 0) return vacia;

  const res = await Promise.allSettled(
    urls.map(async (u) => {
      const r = await fetch(u, {
        headers: { "User-Agent": UA, Accept: "text/html,application/xhtml+xml" },
        signal: AbortSignal.timeout(9_000),
        redirect: "follow",
        cache: "no-store",
      });
      /* v3.54: un 404/410 del PROPIO dominio ya no es ruido — es un
         hallazgo medido («este botón lleva al vacío»). 500/403/red no
         cuentan: pueden ser transitorios y no se acusa sin certeza. */
      if (!r.ok) return { u, status: r.status, html: null as string | null };
      const html = (await r.text()).slice(0, 450_000);
      return { u, status: r.status, html };
    }),
  );

  const out = { ...vacia, chatbots: [] as string[], campos: [] as string[], contactoEn: [] as string[], rotas: [] as { path: string; status: number }[] };
  for (const r of res) {
    if (r.status !== "fulfilled") continue;
    const { u, status, html } = r.value;
    if (html === null) {
      if (status === 404 || status === 410) {
        try { out.rotas.push({ path: new URL(u).pathname.replace(/\/+$/, "") || "/", status }); } catch { /* raro */ }
      }
      continue;
    }
    const tt = extraeTecnica(html);
    out.paginas += 1;
    out.forms += tt.forms;
    out.campos = [...new Set([...out.campos, ...tt.campos])].sort().slice(0, 8);
    const tel = /href=["']tel:/i.test(html);
    const wa = /wa\.me|api\.whatsapp\.com|whatsapp:\/\//i.test(html);
    const mail = /href=["']mailto:/i.test(html);
    out.tel ||= tel; out.wa ||= wa; out.mail ||= mail;
    out.chatbots = [...new Set([...out.chatbots, ...tt.chatbots])].slice(0, 6);
    if (tel || wa || mail || tt.forms > 0) {
      try { out.contactoEn.push(new URL(u).pathname.replace(/\/+$/, "") || "/"); } catch { /* raro */ }
    }
  }
  out.contactoEn = [...new Set(out.contactoEn)].slice(0, 4);
  out.rotas = out.rotas.slice(0, 5);
  return out;
}

/* ── Las cuatro caras del dominio (v3.54, Gerard) ────────────────────────
   http/https × www/no-www: si varias variantes responden 2xx en direcciones
   FINALES distintas (sin redirigir a una sola oficial), para Google el
   negocio son varias webs repartiéndose el mérito. Solo se afirma con
   respuestas 2xx medidas; una variante caída no prueba nada. */
/* v3.54: iconos sociales que no llevan a ningún perfil. Solo se afirma
   lo medido: el enlace apunta a la PORTADA de la red (sin cuenta), cosa
   clásica de plantilla. NUNCA se acusa un perfil de «roto» por sondeo:
   las redes bloquean bots y sería acusar sin certeza. */
const RED_SOC: [RegExp, string][] = [
  [/(^|\.)instagram\.com$/i, "Instagram"],
  [/(^|\.)facebook\.com$|(^|\.)fb\.com$/i, "Facebook"],
  [/(^|\.)linkedin\.com$/i, "LinkedIn"],
  [/(^|\.)tiktok\.com$/i, "TikTok"],
  [/(^|\.)twitter\.com$|(^|\.)x\.com$/i, "X (Twitter)"],
  [/(^|\.)youtube\.com$|(^|\.)youtu\.be$/i, "YouTube"],
  [/(^|\.)pinterest\.[a-z.]+$/i, "Pinterest"],
];

/** Redes detectadas en el HTML: cuáles apuntan a portada genérica y
    cuántas a un perfil concreto. Exportada para test directo. */
export function detectaSociales(html: string): { genericos: string[]; conPerfil: number } {
  const genericos: string[] = [];
  let conPerfil = 0;
  for (const m of matchAllGlobal(html, /href=["']([^"']{4,300})["']/gi)) {
    const h = m[1];
    if (!/^https?:\/\//i.test(h)) continue;
    let u: URL;
    try { u = new URL(h); } catch { continue; }
    const red = RED_SOC.find(([re]) => re.test(u.hostname));
    if (!red) continue;
    const path = u.pathname.replace(/\/+$/, "");
    if (path === "" || /^\/(sharer|share|intent|home\.php)/i.test(path)) {
      if (!genericos.includes(red[1])) genericos.push(red[1]);
    } else conPerfil++;
  }
  return { genericos, conPerfil };
}

/** v3.59 (Gerard): espejo de salidas — las redes CON perfil propio y todos
    los enlaces que salen de la portada hacia otros dominios. Las utilidades
    de compartir (api.whatsapp.com, wa.me, fuentes) no son destinos: fuera.
    Lo genérico (icono → portada de la red) ya lo mide detectaSociales. */
const HOST_UTILIDAD = /(^|\.)(api\.whatsapp\.com|web\.whatsapp\.com|wa\.me|fonts\.googleapis\.com|fonts\.gstatic\.com)$/i;

export function extraeSalidas(html: string, dominioPropio: string): { perfiles: { red: string; url: string }[]; externos: string[] } {
  const base = dominioPropio.toLowerCase();
  const perfiles: { red: string; url: string }[] = [];
  const vistosP = new Set<string>();
  const externos: string[] = [];
  const vistosE = new Set<string>();
  for (const m of matchAllGlobal(html, /href=["']([^"']{4,300})["']/gi)) {
    const h = m[1];
    if (!/^https?:\/\//i.test(h)) continue;
    let u: URL;
    try { u = new URL(h); } catch { continue; }
    const host = u.hostname.toLowerCase();
    if (host === base || host.endsWith("." + base)) continue; // propio (y subdominios)
    if (HOST_UTILIDAD.test(host)) continue;
    const red = RED_SOC.find(([re]) => re.test(host));
    if (red) {
      const path = u.pathname.replace(/\/+$/, "");
      if (path === "" || /^\/(sharer|share|intent|home\.php)/i.test(path)) continue; // genérico: ya medido
      const primer = "/" + (path.split("/").filter(Boolean)[0] ?? "");
      const clave = `${red[1]}|${host}${primer}`;
      if (!vistosP.has(clave)) { vistosP.add(clave); perfiles.push({ red: red[1], url: `${host}${primer}` }); }
      continue;
    }
    const clave = `${host}${u.pathname}`;
    if (vistosE.has(clave)) continue;
    vistosE.add(clave);
    externos.push(u.toString());
  }
  return { perfiles: perfiles.slice(0, 6), externos: externos.slice(0, 10) };
}

/** Sondeo de las salidas externas (NO sociales: las redes bloquean bots y
    acusarlas sería juzgar sin certeza — doctrina v3.54). Roto = HTTP
    404/410/451, o fallo de red CONFIRMADO con un reintento. Y 401/403/429/
    999 = «protegido»: la web existe pero no se deja medir — se declara en
    número, no cuenta ni bien ni mal. */
async function sondeaExternos(urls: string[]): Promise<{ ok: number; protegidos: number; rotos: string[] }> {
  const res = { ok: 0, protegidos: 0, rotos: [] as string[] };
  await Promise.all(urls.map(async (url) => {
    const intento = async (): Promise<"ok" | "roto" | "protegido" | "red"> => {
      const u = new URL(url);
      if (!(await esHostPublico(u.hostname))) return "protegido";
      try {
        const r = await fetch(url, {
          headers: { "User-Agent": UA, Accept: "text/html,application/xhtml+xml" },
          redirect: "follow", cache: "no-store", signal: AbortSignal.timeout(7_000),
        });
        await r.body?.cancel();
        if (r.status === 404 || r.status === 410 || r.status === 451) return "roto";
        if ([401, 402, 403, 405, 406, 409, 429, 999].includes(r.status)) return "protegido";
        return r.status < 600 ? "ok" : "protegido";
      } catch { return "red"; }
    };
    let r1 = await intento();
    if (r1 === "red") { await new Promise((s) => setTimeout(s, 600)); r1 = await intento(); } // la red se confirma dos veces
    if (r1 === "ok") res.ok++;
    else if (r1 === "protegido") res.protegidos++;
    else res.rotos.push(url);
  }));
  return res;
}

async function sondeaVariantes(dominio: string): Promise<string[]> {
  const abren = new Set<string>();
  const variantes = [
    `https://${dominio}`, `https://www.${dominio}`,
    `http://${dominio}`, `http://www.${dominio}`,
  ];
  await Promise.allSettled(
    variantes.map(async (v) => {
      const u = new URL(v);
      if (!(await esHostPublico(u.hostname))) return;
      const r = await fetch(v, {
        headers: { "User-Agent": UA, Accept: "text/html,application/xhtml+xml" },
        redirect: "follow",
        cache: "no-store",
        signal: AbortSignal.timeout(7_000),
      });
      const finalOrigin = new URL(r.url).origin;
      if (r.status >= 200 && r.status < 300) abren.add(finalOrigin);
      await r.body?.cancel();
    }),
  );
  return [...abren];
}

/* ── Render adaptativo (v3.53, Gerard + su amigo «ciber», corregido) ────
   El consejo traía razón técnica: la lectura ESTÁTICA no ve lo que el
   navegador pinta tras el JS (formularios inyectados, teléfonos tardíos).
   Su plan pedía una «browser rendering API» nueva; corrección del taller:
   NINGUNA — Firecrawl ya está integrada y devuelve el DOM renderizado.
   REGLA DE ORO: el render SOLO salta cuando la estática se queda corta
   (web JS-dependiente, o cero canales de contacto tras portada + internas).
   Máximo UNA renderización por auditoría: cuota y latencia a raya. Si el
   render tampoco encuentra nada, se DECLARA doble-confirmado, no se supone. */

type RazonRender = "js" | "canales";

/** ¿Hace falta abrir la página en un navegador remoto de verdad? */
function decideRender(tecHome: Tecnica, sub: SubCrawl): RazonRender | null {
  if (tecHome.jsDependiente) return "js";
  const sinCanalesPortada =
    tecHome.forms === 0 &&
    !tecHome.canales.some((c) => c === "WhatsApp" || c === "teléfono" || c === "email");
  const sinCanalesInternas =
    sub.paginas === 0 || (sub.forms === 0 && !sub.tel && !sub.wa && !sub.mail);
  if (sinCanalesPortada && sinCanalesInternas) return "canales";
  return null;
}

type RenderInfo = { ms: number; texto: number; tec: Tecnica; tel: boolean; wa: boolean; mail: boolean };

/** Abre la URL en el navegador remoto de Firecrawl y extrae lo pintado.
    Falla limpio a null: la radiografía NUNCA depende del render. */
async function renderAdaptativo(finalUrl: string): Promise<RenderInfo | null> {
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
        // 4 s: hidratación + widgets de contacto perezosos. (En v3.48, 3,5 s
        // bastaba para las intros; +0,5 s de margen para los widgets.)
        waitFor: 4000,
      }),
      signal: AbortSignal.timeout(40_000),
      cache: "no-store",
    });
    if (!r.ok) { console.warn(`[render] firecrawl HTTP ${r.status}`); return null; }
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

/* ─────────────────────────── TLS y DNS ────────────────────────────────── */

function infoTls(host: string): Promise<{ emisor: string; caduca: string; dias: number } | null> {
  return new Promise((resolve) => {
    try {
      const sock = tls.connect(
        { host, port: 443, servername: host, rejectUnauthorized: false, timeout: 8000 },
        () => {
          const cert = sock.getPeerCertificate();
          sock.end();
          if (!cert || !cert.valid_to) return resolve(null);
          const dias = Math.floor((Date.parse(cert.valid_to) - Date.now()) / 86400000);
          resolve({
            emisor: String(cert.issuer?.O ?? cert.issuer?.CN ?? "desconocido"),
            caduca: new Date(cert.valid_to).toLocaleDateString("es-ES"),
            dias,
          });
        },
      );
      sock.on("error", () => resolve(null));
      sock.on("timeout", () => { sock.destroy(); resolve(null); });
    } catch { resolve(null); }
  });
}

async function infoCorreo(host: string): Promise<{ mx: string[]; spf: boolean; dmarc: boolean }> {
  const out = { mx: [] as string[], spf: false, dmarc: false };
  try {
    const mx = await dnsPromises.resolveMx(host);
    out.mx = mx.sort((a, b) => a.priority - b.priority).slice(0, 3).map((r) => r.exchange);
  } catch { /* sin MX */ }
  try {
    const txt = await dnsPromises.resolveTxt(host);
    out.spf = txt.some((r) => r.join("").toLowerCase().startsWith("v=spf1"));
  } catch { /* sin TXT */ }
  try {
    const txt = await dnsPromises.resolveTxt(`_dmarc.${host}`);
    out.dmarc = txt.some((r) => r.join("").toUpperCase().startsWith("V=DMARC1"));
  } catch { /* sin DMARC */ }
  return out;
}

/* ─────────────────── capa OSINT pasiva (v3.60, Gerard) ───────────────────
   «El escaneo, nivel OSINT»: todo lo que YA es público por ahí fuera —
   registros abiertos de certificados (Certificate Transparency), el archivo
   público de la web (Wayback Machine) y el DNS completo (IPv6, CAA, NS,
   DKIM). Pasivo total, cero intrusión: si algo impresiona, es porque
   siempre ha estado a la vista de cualquiera con internet. */

/** Nombres únicos del JSON de crt.sh (registros públicos de certificados). */
export function extraeNombresCrt(json: unknown, dominio: string): string[] {
  const base = dominio.toLowerCase();
  const out = new Set<string>();
  if (!Array.isArray(json)) return [];
  for (const r of json) {
    const nv = (r as { name_value?: string })?.name_value;
    if (typeof nv !== "string") continue;
    for (const n of nv.split("\n")) {
      const limpio = n.trim().toLowerCase().replace(/^\*\./, "");
      if (!limpio.endsWith(base) || limpio.length > 80) continue;
      if (limpio === base) continue; // el dominio raíz no es «subdominio»
      out.add(limpio);
    }
  }
  return [...out].sort().slice(0, 40);
}

/** Subdominios que no deberían estar a la vista si todo está ordenado
    (zonas de pruebas, paneles, copias antiguas…). Solo estos se sondan. */
const ES_SUB_INTERESANTE = /^(dev|test|tst|stg|stage|staging|beta|pre|demo|labs?|admin|panel|cpanel|plesk|pma|phpmyadmin|old|viejo|backup|bak|intranet|jenkins|grafana|monitor|sql|db|git|svn|webmail)\./i;

/** Sonda SOLO los subdominios «interesantes» (máx 3). abierto = responde
    con web viva (2xx/3xx) — eso ya es un fallo medido; vivoDenegado =
    contesta 401/403 (existe, pero pide llave: se cuenta en evidencia). */
export async function sondeaSubInteresantes(subs: string[]): Promise<{ abiertos: string[]; vivosDenegados: string[] }> {
  const abiertos: string[] = [];
  const vivosDenegados: string[] = [];
  await Promise.allSettled(subs.slice(0, 3).map(async (sub) => {
    if (!(await esHostPublico(sub))) return;
    const res = await fetch(`https://${sub}/`, {
      headers: { "User-Agent": UA, Accept: "text/html" },
      redirect: "manual", cache: "no-store", signal: AbortSignal.timeout(7_000),
    });
    await res.body?.cancel();
    if (res.status >= 200 && res.status < 400) abiertos.push(sub);
    else if (res.status === 401 || res.status === 403) vivosDenegados.push(sub);
  }));
  return { abiertos, vivosDenegados };
}

export type OsintHuella = {
  /** Subdominios vistos en Certificate Transparency (públicos por ley). */
  subdominios: string[];
  /** De esos, los «interesantes» (pruebas/paneles) que RESPONDEN por HTTP.
      abiertos = 2xx/3xx medidos; vivosDenegados = contestan 401/403. */
  abiertos: string[];
  vivosDenegados: string[];
  /** Archivo público de la web (Wayback Machine): debut y última foto
      encontrada. Cada cual puede no salir hoy; si pasa, se declara. */
  wayback: { primera: string | null; ultima: string | null } | null;
  aaaa: boolean;
  caa: string[];
  ns: string[];
  /** DKIM hallada en selectores habituales (puede vivir en otros — se declara). */
  dkimEncontrados: string[];
  dkimProbados: number;
};

async function huellaOsint(dominio: string): Promise<OsintHuella> {
  const out: OsintHuella = {
    subdominios: [], abiertos: [], vivosDenegados: [], wayback: null,
    aaaa: false, caa: [], ns: [], dkimEncontrados: [], dkimProbados: 0,
  };
  const fmtFecha = (ts: string) =>
    ts.length >= 8 ? `${ts.slice(0, 4)}-${ts.slice(4, 6)}-${ts.slice(6, 8)}` : ts;

  // 1) Certificate Transparency + 2) Wayback + 3) DNS — todo en paralelo
  await Promise.allSettled([
    // crt.sh: qué subdominios firmó alguna vez una autoridad (registro público).
    // Medido: crt.sh es dado a 502 bajo carga — un reintento SOLO si responde
    // mal (si cuelga en silencio, no esperamos dos veces: fuera).
    (async () => {
      const pedir = () => fetch(`https://crt.sh/?q=%25.${encodeURIComponent(dominio)}&output=json`, {
        headers: { "User-Agent": UA, Accept: "application/json" },
        signal: AbortSignal.timeout(10_000), cache: "no-store",
      });
      let r = await pedir();
      if (!r.ok) {
        await new Promise((s) => setTimeout(s, 1_200));
        try { r = await pedir(); } catch { return; }
      }
      if (!r.ok) return;
      out.subdominios = extraeNombresCrt(await r.json(), dominio);
      const interesantes = out.subdominios.filter((s) => ES_SUB_INTERESANTE.test(s));
      const sond = await sondeaSubInteresantes(interesantes);
      out.abiertos = sond.abiertos;
      out.vivosDenegados = sond.vivosDenegados;
    })(),
    // Wayback por DOS caminos (medido 08-08 noche): el CDX da el debut
    // histórico pero va lento y caprichoso (~13 s, a veces 503), y el API
    // ligera «available» da la foto más cercana a hoy en <1 s. Cada camino
    // declara lo suyo: si uno no sale, el otro sigue apareciendo.
    (async () => {
      const [rDebut, rUlt] = await Promise.allSettled([
        fetch(`https://web.archive.org/cdx/search/cdx?url=${encodeURIComponent(dominio)}&output=json&fl=timestamp&filter=statuscode:200&limit=1`, {
          headers: { "User-Agent": UA }, signal: AbortSignal.timeout(16_000), cache: "no-store",
        }),
        fetch(`https://archive.org/wayback/available?url=${encodeURIComponent(dominio)}`, {
          headers: { "User-Agent": UA }, signal: AbortSignal.timeout(8_000), cache: "no-store",
        }),
      ]);
      let primera: string | null = null;
      let ultima: string | null = null;
      if (rDebut.status === "fulfilled" && rDebut.value.ok) {
        const j = await rDebut.value.json().catch(() => null);
        if (Array.isArray(j) && j[1]?.[0]) primera = fmtFecha(String(j[1][0]));
      }
      if (rUlt.status === "fulfilled" && rUlt.value.ok) {
        const j = await rUlt.value.json().catch(() => null);
        const ts = j?.archived_snapshots?.closest?.timestamp;
        if (ts) ultima = fmtFecha(String(ts));
      }
      if (primera || ultima) out.wayback = { primera, ultima };
    })(),
    // DNS completo: IPv6, CAA, NS
    (async () => {
      try { out.aaaa = (await dnsPromises.resolve6(dominio)).length > 0; } catch { /* sin AAAA */ }
      try {
        const caa = await dnsPromises.resolveCaa(dominio);
        out.caa = caa.map((r) => (r as { issue?: string }).issue ?? "").filter(Boolean).slice(0, 4);
      } catch { /* sin CAA */ }
      try { out.ns = (await dnsPromises.resolveNs(dominio)).slice(0, 4); } catch { /* sin NS vista */ }
    })(),
    // DKIM en los selectores más habituales (puede vivir en otros: se declara)
    (async () => {
      const selectores = ["google", "default", "k1", "selector1", "selector2", "mail", "s1", "s2", "dkim", "smtp"];
      out.dkimProbados = selectores.length;
      await Promise.allSettled(selectores.map(async (sel) => {
        try {
          const txt = await dnsPromises.resolveTxt(`${sel}._domainkey.${dominio}`);
          if (txt.some((r) => /v=dkim1|^[kpt]=|p=/i.test(r.join("")))) out.dkimEncontrados.push(sel);
        } catch { /* ese selector no existe */ }
      }));
    })(),
  ]);
  return out;
}

/* ─────────────────────────── RDAP / WHOIS público ────────────────────── */

/* WHOIS moderno vía RDAP (HTTP+JSON público, sin clave). El agregador cómodo
   (rdap.org) falla con bastantes TLDs —p.ej. da 404 con .eu—, así que se usa
   el bootstrap OFICIAL de la IANA: mapa TLD → servidores RDAP del registro.
   Si nada responde, null y el informe lo declara sin inventar. */

let rdapBoot: { ts: number; mapa: Map<string, string[]> } | null = null;

async function servidoresRdap(tld: string): Promise<string[]> {
  const DIA = 24 * 3600_000;
  if (!rdapBoot || Date.now() - rdapBoot.ts > DIA) {
    const r = await fetch("https://data.iana.org/rdap/dns.json", {
      headers: { Accept: "application/json", "User-Agent": "RadiografiaWebProDev/1.0 (+https://webprodev.eu/analiza)" },
      signal: AbortSignal.timeout(7_000),
      cache: "no-store",
    });
    if (!r.ok) return rdapBoot?.mapa.get(tld) ?? [];
    const j = await r.json();
    const mapa = new Map<string, string[]>();
    for (const [tlds, urls] of (j?.services ?? []) as [string[], string[]][]) {
      const https = (urls ?? []).filter((u) => typeof u === "string" && u.startsWith("https://"));
      for (const t of tlds ?? []) mapa.set(String(t).toLowerCase(), https);
    }
    rdapBoot = { ts: Date.now(), mapa };
  }
  return rdapBoot.mapa.get(tld) ?? [];
}

async function infoDominio(host: string): Promise<Informe["registroDominio"]> {
  try {
    const tld = host.split(".").pop()!.toLowerCase();
    const bases = await servidoresRdap(tld);
    for (const base of bases.slice(0, 2)) {
      try {
        const r = await fetch(`${base.replace(/\/$/, "")}/domain/${encodeURIComponent(host)}`, {
          headers: { Accept: "application/rdap+json, application/json", "User-Agent": "RadiografiaWebProDev/1.0 (+https://webprodev.eu/analiza)" },
          signal: AbortSignal.timeout(9_000),
          redirect: "follow",
          cache: "no-store",
        });
        if (!r.ok) continue;
        const j = await r.json();
        const out: NonNullable<Informe["registroDominio"]> = {};
        const ev = (accion: string): string | undefined => {
          const e = (j?.events as any[])?.find((x) => x?.eventAction === accion)?.eventDate;
          if (!e) return undefined;
          const f = new Date(e);
          return isNaN(f.getTime()) ? undefined : f.toISOString().slice(0, 10);
        };
        const registrado = ev("registration");
        const caduca = ev("expiration");
        if (registrado) {
          out.registrado = registrado;
          out.edadMeses = Math.max(0, Math.round((Date.now() - new Date(registrado).getTime()) / (30.44 * 86_400_000)));
        }
        if (caduca) {
          out.caduca = caduca;
          out.diasParaCaducidad = Math.round((new Date(caduca).getTime() - Date.now()) / 86_400_000);
        }
        const registrador = (j?.entities as any[])
          ?.find((e) => (e?.roles ?? []).includes("registrar"))
          ?.vcardArray?.[1]?.find((f: any[]) => f?.[0] === "fn")?.[3];
        if (typeof registrador === "string" && registrador.trim()) out.registrador = registrador.trim().slice(0, 80);
        if (out.registrado || out.caduca) return out;
      } catch { /* siguiente servidor del bootstrap */ }
    }
    return null;
  } catch { return null; }
}

/* ─────────────────────────── Google PageSpeed ─────────────────────────── */

/* v3.40 — la "cuota pública agotada" explicada de verdad:
   sin clave, PSI comparte UNA cuota entre TODO EL MUNDO que llama desde la
   misma IP saliente (Vercel = IPs de datacenter compartidas por miles de
   proyectos). Que pase sin que nadie la use no es raro: es lo esperable.
   Solución gratis: GOOGLE_PSI_API_KEY propia (25.000 req/día de cuota
   privada, sin tarjeta — console.cloud.google.com → PageSpeed Insights API).
   Además, caché 6 h por URL: repetir la medición de la misma página no
   vuelve a gastar cuota mientras la instancia viva. */
const PSI_CACHE = new Map<string, { t: number; r: PsiRes | null }>();
const PSI_TTL = 6 * 3600_000;

/* v3.46.1 (caso real de Gerard): key propia metida en Vercel pero Google la
   rechazaba — «cuota agotada» decía el paso y parecía que la env no se leía.
   Verdad: la clave estaba restringida a «Sitios web» en Google Cloud y las
   llamadas de servidor NO llevan referer. Desde ahora el paso distingue el
   motivo real (cuota / clave rechazada / red) y confirma cuando va con clave.
   Nunca se expone la clave en sí. */
export type PsiFallo = "cuota" | "clave_rechazada" | "red" | null;
let psiUltimoFallo: PsiFallo = null;
let psiConClave = false;

/* v3.48 (Gerard): las DOS estrategias —móvil y ordenador— porque la misma
   web no se porta igual en cada una y el informe solo contaba la del móvil.
   Y un reintento corto ante 429: con clave propia algunos 429 son ráfagas
   del límite por minuto, no la cuota del día. La estrategia viaja en la
   clave de caché para no mezclar mediciones. */
async function medirPsi(url: string, estrategia: "mobile" | "desktop"): Promise<PsiRes | null> {
  const claveCache = `${estrategia}:${url}`;
  const hit = PSI_CACHE.get(claveCache);
  if (hit && Date.now() - hit.t < PSI_TTL) return hit.r;
  try {
    const psiKey = process.env.GOOGLE_PSI_API_KEY ?? "";
    psiConClave = !!psiKey;
    const api =
      `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${encodeURIComponent(url)}` +
      `&strategy=${estrategia}&category=PERFORMANCE&category=ACCESSIBILITY&category=BEST_PRACTICES&category=SEO` +
      (psiKey ? `&key=${encodeURIComponent(psiKey)}` : "");
    let r: Response | null = null;
    for (let intento = 1; intento <= 2; intento++) {
      r = await fetch(api, { signal: AbortSignal.timeout(28_000) });
      // 429 → un solo reintento a los 2,5 s (ráfaga por minuto, no cuota diaria)
      if (r.status !== 429 || intento === 2) break;
      console.info(`[psi] HTTP 429 (${estrategia}) — reintento a los 2,5 s por si es ráfaga del minuto`);
      await new Promise((res) => setTimeout(res, 2500));
    }
    if (!r!.ok) {
      /* Motivo real del fallo (v3.46.1):
         - 400/403 CON clave  → Google la rechaza (restricciones de la clave)
         - 429                → cuota (pública o propia, minuto o día)
         - cualquier otro     → problema de red/servicio de Google.
         El "no" solo se recuerda 2 min (v3.46): si acabas de tocar la clave
         en Google Cloud o Vercel, el cambio se nota casi al instante. */
      let motivo: PsiFallo = "cuota";
      try {
        const cuerpo = await r!.text();
        if (psiKey && (r!.status === 400 || r!.status === 403)) motivo = "clave_rechazada";
        else if (r!.status !== 429) motivo = "red";
        console.info(`[psi] HTTP ${r!.status} (${estrategia}) ${psiKey ? "con clave propia" : "sin clave"} → ${motivo} · ${cuerpo.slice(0, 140)}`);
      } catch { /* motivo por defecto */ }
      psiUltimoFallo = motivo;
      if (PSI_CACHE.size > 200) PSI_CACHE.clear();
      PSI_CACHE.set(claveCache, { t: Date.now() - PSI_TTL + 120_000, r: null });
      return null;
    }
    psiUltimoFallo = null;
    const j = await r!.json();
    const lr = j?.lighthouseResult;
    if (!lr) return null;
    const cat = (k: string) => Math.round((lr.categories?.[k]?.score ?? 0) * 100);
    const aud = (k: string) => lr.audits?.[k]?.displayValue as string | undefined;
    let captura: string | undefined;
    try { captura = lr.audits?.["final-screenshot"]?.details?.data; } catch { /* sin captura */ }
    /* v3.54: datos de CAMPO (CrUX) — visitas reales de Chrome, 28 días,
       percentil 75. El INP (tiempo hasta que la web reacciona al tocarla)
       SOLO se puede medir así; en laboratorio no existe. Preferimos las
       visitas de ESTA página; si no hay, las de todo el dominio; si no
       hay, null y se declara (normal en pymes, no es un fallo). */
    const cruxParse = (exp: any, alcance: "pagina" | "origen"): Crux => {
      const m = exp?.metrics;
      if (!m) return null;
      const pick = (k: string, escala = 1): CruxMet | undefined => {
        const x = m[k];
        if (!x || typeof x.percentile !== "number" || !x.category) return undefined;
        return { p75: Math.round(x.percentile * escala), cat: String(x.category) };
      };
      const lcp = pick("LARGEST_CONTENTFUL_PAINT_MS");
      const inp = pick("INTERACTION_TO_NEXT_PAINT");
      const cls = pick("CUMULATIVE_LAYOUT_SHIFT_SCORE", 0.01); // el percentil viene ×100
      if (!lcp && !inp && !cls) return null;
      return { alcance, lcp, inp, cls };
    };
    const crux = cruxParse(j?.loadingExperience, "pagina") ?? cruxParse(j?.originLoadingExperience, "origen");
    const res: PsiRes = {
      perf: cat("performance"), seo: cat("seo"), a11y: cat("accessibility"), bp: cat("best-practices"),
      fcp: aud("first-contentful-paint"), lcp: aud("largest-contentful-paint"),
      tbt: aud("total-blocking-time"), cls: aud("cumulative-layout-shift"), si: aud("speed-index"),
      captura,
      crux,
    };
    cacheaPsi(claveCache, res);
    return res;
  } catch { return null; }
}

function cacheaPsi(claveCache: string, r: PsiRes | null): void {
  if (PSI_CACHE.size > 200) PSI_CACHE.clear();
  PSI_CACHE.set(claveCache, { t: Date.now(), r });
}

/* ─────────────────────────── puntuación ──────────────────────────────── */

const PESO: Record<Sev, number> = { fallo: 26, aviso: 9, ok: 0 };

function puntua(h: Hallazgo[]): Record<CatKey | "global", number> {
  const porCat = (c: CatKey) =>
    Math.max(0, 100 - h.filter((x) => x.cat === c).reduce((s, x) => s + PESO[x.sev], 0));
  const parciales: Record<CatKey, number> = {
    velocidad: puntuaCat(porCat, "velocidad"),
    visibilidad: puntuaCat(porCat, "visibilidad"),
    presenciaIA: puntuaCat(porCat, "presenciaIA"),
    conversion: puntuaCat(porCat, "conversion"),
    seguridad: puntuaCat(porCat, "seguridad"),
    correo: puntuaCat(porCat, "correo"),
  };
  function puntuaCat(f: (c: CatKey) => number, c: CatKey) { return f(c); }
  const global = Math.round(
    parciales.velocidad * 0.25 + parciales.visibilidad * 0.2 + parciales.presenciaIA * 0.15 +
    parciales.conversion * 0.2 + parciales.seguridad * 0.12 + parciales.correo * 0.08,
  );
  return { ...parciales, global };
}

/* ─────────────────────────── la batería completa ─────────────────────── */

type OnPaso = (p: Paso) => void | Promise<void>;

export async function ejecutarBateria(u0: URL, onPaso: OnPaso, lang: Lang = "es"): Promise<Informe> {
  const t0 = Date.now();
  const hallazgos: Hallazgo[] = [];
  const dominio = u0.hostname.replace(/^www\./, "");
  // v3.22: los pasos en vivo en el idioma del visitante.
  // v3.23 (Gerard: «traduce TODA la web»): los ~64 hallazgos también — cada
  // tarjeta lleva clave k y, si hace falta, datos v; el texto traducido sale
  // de audit-i18n.*. El ES inline sigue siendo la fuente y el fallback.
  const T6 = (es: string, ca: string, en: string, it: string, de: string, fr: string) =>
    tr(lang, es, ca, en, it, de, fr);
  type HallazgoIn = Hallazgo & { k?: string; v?: Record<string, string | number> };
  /* v3.48: las claves usadas se recuerdan — la lista «qué podemos hacer por
     esta web» se construye de forma determinista a partir de ellas. */
  const clavesUsadas = new Set<string>();
  const H = (h: HallazgoIn) => {
    const { k, v, ...base } = h;
    if (k) clavesUsadas.add(k);
    if (k && lang !== "es") {
      const t = txtHallazgo(k, lang as Exclude<Lang, "es">);
      if (t) {
        const fmt = (x: string) => x.replace(/\{(\w+)\}/g, (_, g: string) => String(v?.[g] ?? `{${g}}`));
        hallazgos.push({
          ...base,
          titulo: fmt(t.titulo),
          detalle: t.detalle !== undefined ? fmt(t.detalle) : base.detalle,
          queSignifica: t.queSignifica !== undefined ? fmt(t.queSignifica) : base.queSignifica,
        });
        return;
      }
    }
    hallazgos.push(base);
  };

  // ── 1. Descarga ──
  await onPaso({ id: "descarga", label: T6(
    "Descargando tu web como lo haría un cliente",
    "Descarregant el teu web com ho faria un client",
    "Downloading your website the way a customer would",
    "Scarico il tuo sito come farebbe un cliente",
    "Lade deine Website so herunter, wie es ein Kunde täte",
    "Téléchargement de ton site comme le ferait un client"), estado: "run" });

  /* v3.58: si la dirección tal como se escribió no abre, probamos las
     variantes naturales antes de rendirnos (caso real medido: el https de
     la raíz muerto y www viva). El rescate NO es invisible: se declara en
     el paso y genera su propio hallazgo — esa puerta cerrada le está
     costando visitas a la web auditada. */
  let d: Descarga;
  let rescate: { desde: string; hasta: string; motivo: string } | null = null;
  try {
    d = await descargar(u0);
  } catch (e0) {
    if (e0 instanceof Error && e0.message === "HOST_PRIVADO") throw e0;
    const motivo = e0 instanceof Error ? e0.message : "error de red";
    let ultimo: unknown = e0;
    d = null as unknown as Descarga;
    for (const c of variantesRescate(u0)) {
      try {
        d = await descargar(c);
        rescate = { desde: u0.toString(), hasta: c.toString(), motivo: motivo.slice(0, 140) };
        break;
      } catch (e1) { ultimo = e1; }
    }
    if (!rescate) throw (ultimo instanceof Error ? ultimo : e0);
  }

  if (rescate) {
    const origenHumano = rescate.desde.replace(/^https?:\/\//i, "").replace(/\/$/, "");
    const destinoHumano = new URL(rescate.hasta).hostname;
    H({ k: "rescate_variante", v: { origen: origenHumano, destino: destinoHumano }, cat: "conversion", sev: "fallo",
      titulo: `Tu web no abre cuando la escriben ${origenHumano}`,
      detalle: `Medido ahora mismo: ${origenHumano} no responde — el navegador espera y acaba en error. La web existe y sí carga bien desde ${destinoHumano}; desde esa dirección se ha hecho toda esta radiografía.`,
      queSignifica: "Quien teclee la forma corta — o siga un enlace antiguo guardado así — creerá que tu web está cerrada y se marchará sin avisar. Se arregla en el servidor y el dominio: todas las variantes (con y sin www, por http y por https) deben acabar siempre en tu dirección oficial." });
  }
  const notaRescate = rescate ? T6(
    ` · hallada en ${new URL(rescate.hasta).hostname}`,
    ` · trobat a ${new URL(rescate.hasta).hostname}`,
    ` · found at ${new URL(rescate.hasta).hostname}`,
    ` · trovato su ${new URL(rescate.hasta).hostname}`,
    ` · gefunden unter ${new URL(rescate.hasta).hostname}`,
    ` · trouvé sur ${new URL(rescate.hasta).hostname}`) : "";

  // ── 2. Salud de la descarga / velocidad base ──
  const LBL_DESCARGA = T6("Descargando tu web", "Descarregant el teu web", "Downloading your website", "Scarico il tuo sito", "Deine Website wird geladen", "Téléchargement de ton site");
  if (d.status >= 400) {
    H({ k: "desc_error", v: { status: d.status, extra: d.redir.length ? T6(
        ` tras ${d.redir.length} redirecciones`, ` després de ${d.redir.length} redireccions`,
        ` after ${d.redir.length} redirects`, ` dopo ${d.redir.length} reindirizzamenti`,
        ` nach ${d.redir.length} Weiterleitungen`, ` après ${d.redir.length} redirections`) : "" }, cat: "velocidad", sev: "fallo", titulo: `Tu web responde con error ${d.status}`,
      detalle: `La dirección dada acaba en un HTTP ${d.status}${d.redir.length ? ` tras ${d.redir.length} redirecciones` : ""}.`,
      queSignifica: "Para un cliente, tu web está cerrada. No apesta: está cerrada. Esto cuesta clientes cada día." });
    await onPaso({ id: "descarga", label: LBL_DESCARGA, estado: "fallo", detalle: `HTTP ${d.status}${notaRescate}` });
  } else {
    await onPaso({ id: "descarga", label: LBL_DESCARGA, estado: "ok", detalle: `${Math.round(d.bytes / 1024)} KB · ${d.ttfbMs} ms${notaRescate}` });
  }
  if (d.redir.length > 1) {
    H({ k: "desc_saltos", v: { n: d.redir.length }, cat: "velocidad", sev: "aviso", titulo: `Tu dirección da ${d.redir.length} saltos antes de cargar`,
      detalle: d.redir.join(" · "),
      queSignifica: "Cada salto son décimas regaladas y desconcierto para el cliente. Tu web debería responder directamente." });
  }
  if (d.ttfbMs > 1000) {
    H({ k: "ttfb_fallo", v: { ms: d.ttfbMs, n: d.ttfbMuestras.length, muestras: d.ttfbMuestras.join(" · ") }, cat: "velocidad", sev: "fallo", titulo: `El servidor tarda ${d.ttfbMs} ms solo en empezar a responder`,
      detalle: `Mediana de ${d.ttfbMuestras.length} mediciones desde Barcelona (${d.ttfbMuestras.join(" · ")} ms), móvil. Lo sano es menos de 600 ms.`,
      queSignifica: "Antes de enseñar nada, tu web ya hace esperar. La gente que espera, se va — sobre todo con datos móviles." });
  } else if (d.ttfbMs > 600) {
    H({ k: "ttfb_aviso", v: { ms: d.ttfbMs, n: d.ttfbMuestras.length, muestras: d.ttfbMuestras.join(" · ") }, cat: "velocidad", sev: "aviso", titulo: `Tu servidor tarda ${d.ttfbMs} ms en responder`,
      detalle: `Mediana de ${d.ttfbMuestras.length} mediciones desde Barcelona (${d.ttfbMuestras.join(" · ")} ms). Aceptable, pero mejorable: menos de 600 ms es lo recomendable.`,
      queSignifica: "No espanta a nadie, pero tampoco ayuda: cada décima cuenta cuando el cliente está comparando." });
  } else {
    H({ k: "ttfb_ok", v: { ms: d.ttfbMs, n: d.ttfbMuestras.length, muestras: d.ttfbMuestras.join(" · ") }, cat: "velocidad", sev: "ok", titulo: `Respuesta del servidor rápida (${d.ttfbMs} ms de mediana)`, detalle: `Mediana de ${d.ttfbMuestras.length} mediciones desde Barcelona: ${d.ttfbMuestras.join(" · ")} ms.`, queSignifica: "El servidor responde antes de que el cliente parpadee. Bien." });
  }

  /* ── 2c. Entrega del servidor: compresión y caché (v3.54, Gerard) ──
     Las cabeceras YA están medidas en la descarga — cero peticiones
     extra. Compresión pedida br/gzip (lo que hace cualquier móvil). */
  const encEntrega = d.headers["content-encoding"] ?? "";
  if (/br|gzip|deflate|zstd/i.test(encEntrega)) {
    H({ k: "entrega_ok", v: { via: encEntrega }, cat: "velocidad", sev: "ok",
      titulo: `El servidor entrega la web comprimida (${encEntrega})`, detalle: "",
      queSignifica: "La web viaja plegada como debe: mismos contenidos, muchos menos megas que descargar. Bien." });
  } else if (d.bytes > 20_000) {
    H({ k: "sin_compresion", v: { kb: Math.round(d.bytes / 1024) }, cat: "velocidad", sev: "aviso",
      titulo: `La web viaja sin comprimir (${Math.round(d.bytes / 1024)} KB en crudo)`,
      detalle: "Pedimos la versión comprimida (br/gzip, como hace cualquier móvil) y el servidor respondió en crudo.",
      queSignifica: "La misma web podría ocupar varias veces menos al viajar. Es un ajuste del servidor — no de diseño — que suele ser gratis y se nota con datos móviles." });
  }
  if (!d.headers["cache-control"]) {
    H({ k: "cache_cero", cat: "velocidad", sev: "aviso",
      titulo: "Sin política de caché declarada",
      detalle: "El servidor no envía ninguna cabecera Cache-Control en la portada.",
      queSignifica: "Nada le dice al móvil qué puede reutilizar de la visita anterior: cada visita descarga todo como si fuera la primera vez. Arreglo de servidor, una línea bien puesta." });
  }

  // ── 2b. Registro público del dominio (WHOIS/RDAP) — v3.36 ──
  await onPaso({ id: "dominio", label: T6(
    "Consultando el registro público del dominio (WHOIS)…",
    "Consultant el registre públic del domini (WHOIS)…",
    "Checking the domain's public record (WHOIS)…",
    "Controllo il registro pubblico del dominio (WHOIS)…",
    "Prüfe den öffentlichen Domain-Eintrag (WHOIS)…",
    "Consultation du registre public du domaine (WHOIS)…"), estado: "run" });
  const huellaP = huellaOsint(dominio).catch(() => null); // v3.60: capa OSINT en paralelo con el RDAP
  const dominioInfo = await infoDominio(dominio);
  if (dominioInfo) {
    await onPaso({ id: "dominio", label: T6(
      "Registro público del dominio", "Registre públic del domini", "Domain public record",
      "Registro pubblico del dominio", "Öffentlicher Domain-Eintrag", "Registre public du domaine"),
      estado: dominioInfo.diasParaCaducidad !== undefined && dominioInfo.diasParaCaducidad <= 30 ? "fallo"
        : dominioInfo.diasParaCaducidad !== undefined && dominioInfo.diasParaCaducidad <= 90 ? "aviso" : "ok",
      detalle: [
        dominioInfo.registrado ? T6(`alta ${dominioInfo.registrado}`, `alta ${dominioInfo.registrado}`, `registered ${dominioInfo.registrado}`, `registrato ${dominioInfo.registrado}`, `registriert ${dominioInfo.registrado}`, `enregistré ${dominioInfo.registrado}`) : "",
        dominioInfo.caduca ? T6(`caduca ${dominioInfo.caduca}`, `caduca ${dominioInfo.caduca}`, `expires ${dominioInfo.caduca}`, `scade ${dominioInfo.caduca}`, `läuft ab ${dominioInfo.caduca}`, `expire ${dominioInfo.caduca}`) : "",
      ].filter(Boolean).join(" · ") });
    if (dominioInfo.diasParaCaducidad !== undefined && dominioInfo.diasParaCaducidad <= 30) {
      H({ k: "dom_caduca_roja", v: { fecha: dominioInfo.caduca!, dias: dominioInfo.diasParaCaducidad }, cat: "seguridad", sev: "fallo",
        titulo: `Tu dominio caduca en ${dominioInfo.diasParaCaducidad} días`,
        detalle: `Según el registro público, ${dominio} deja de ser tuyo el ${dominioInfo.caduca} si no se renueva.`,
        queSignifica: "Es la avería que no avisa: si el dominio caduca, la web y el correo se apagan de un día para otro. Se renueva en cinco minutos — pero hay que saberlo." });
    } else if (dominioInfo.diasParaCaducidad !== undefined && dominioInfo.diasParaCaducidad <= 90) {
      H({ k: "dom_caduca_aviso", v: { fecha: dominioInfo.caduca!, dias: dominioInfo.diasParaCaducidad }, cat: "seguridad", sev: "aviso",
        titulo: `Tu dominio caduca pronto: el ${dominioInfo.caduca}`,
        detalle: "",
        queSignifica: "Toca renovarlo en los próximos meses — que no lo pille un despiste. Un dominio caducado deja web y correo fuera de juego de golpe." });
    }
    if (dominioInfo.edadMeses !== undefined && dominioInfo.edadMeses < 6) {
      H({ k: "dom_joven", v: { meses: dominioInfo.edadMeses, fecha: dominioInfo.registrado! }, cat: "visibilidad", sev: "aviso",
        titulo: `Dominio muy joven: ${dominioInfo.edadMeses} meses de vida`,
        detalle: `Registrado el ${dominioInfo.registrado}, según el registro público.`,
        queSignifica: "No es un fallo, es juventud: Google coge confianza con los meses. Mientras tanto, la ficha de Google Business y las reseñas pesan el doble." });
    } else if (dominioInfo.registrado) {
      H({ k: "dom_ok", v: {
          fecha: dominioInfo.registrado,
          registrador: dominioInfo.registrador ?? T6("registrador no público", "registrador no públic", "registrar not public", "registrar non pubblico", "Registrar nicht öffentlich", "bureau d'enregistrement non public"),
          caducidad: dominioInfo.caduca ?? "—" }, cat: "visibilidad", sev: "ok",
        titulo: `Dominio con historial: registrado desde ${dominioInfo.registrado}`,
        detalle: `Vía ${dominioInfo.registrador ?? "registro público"} · caduca ${dominioInfo.caduca ?? "—"}.`,
        queSignifica: "Un dominio con años suma confianza silenciosa — con Google y con quien mira la barra de direcciones." });
    }
  } else {
    await onPaso({ id: "dominio", label: T6(
      "Registro público del dominio", "Registre públic del domini", "Domain public record",
      "Registro pubblico del dominio", "Öffentlicher Domain-Eintrag", "Registre public du domaine"),
      estado: "aviso", detalle: T6(
        "registro RDAP no disponible hoy — declarado, no inventado",
        "registre RDAP no disponible avui — declarat, no inventat",
        "RDAP record unavailable today — declared, not invented",
        "registro RDAP non disponibile oggi — dichiarato, non inventato",
        "RDAP-Eintrag heute nicht verfügbar — deklariert, nicht erfunden",
        "registre RDAP indisponible aujourd'hui — déclaré, pas inventé") });
  }

  /* ── 2d. Las cuatro caras del dominio (v3.54, Gerard) ──
     Si http/https × www/no-www responden 2xx en direcciones FINALES
     distintas, el negocio se parte en varias webs a ojos de Google. */
  const abiertas = await sondeaVariantes(dominio).catch(() => [] as string[]);
  if (abiertas.length > 1) {
    H({ k: "variantes_fallo", v: { n: abiertas.length, lista: abiertas.join(" + ") }, cat: "visibilidad", sev: "aviso",
      titulo: `Tu web abre en ${abiertas.length} direcciones distintas`,
      detalle: `Responden sin redirigir a una sola oficial: ${abiertas.join(" + ")}.`,
      queSignifica: "Para Google eres varias webs repartiéndose el mérito, y para el cliente, reflejos del mismo negocio. Una web bien puesta responde en UNA dirección y las demás le señalan a ella." });
  } else if (abiertas.length === 1) {
    H({ k: "variantes_ok", v: { final: abiertas[0] }, cat: "visibilidad", sev: "ok",
      titulo: "Una sola dirección oficial",
      detalle: `Con y sin www, en http y en https: todo aterriza en ${abiertas[0]}.`,
      queSignifica: "Toda la fuerza se concentra en una sola dirección. Correcto." });
  }

  /* ── 2e. Capa OSINT pasiva (v3.60, Gerard) ──
     Lo que del dominio YA es público por ahí fuera: registros abiertos de
     certificados, el archivo público de la web y el DNS completo. Nada se
     «descubre» tocando nada: es el currículum público del dominio — el que
     ya ven hoy clientes, competidores y Google. */
  const huella = await huellaP;
  if (huella) {
    if (huella.abiertos.length > 0) {
      H({ k: "osint_zona_abierta", v: { n: huella.abiertos.length, lista: huella.abiertos.join(", "), primero: huella.abiertos[0] }, cat: "seguridad", sev: "fallo",
        titulo: `${huella.abiertos.length === 1 ? "Una zona no hecha para público está ABIERTA" : `${huella.abiertos.length} zonas no hechas para público están ABIERTAS`}: ${huella.abiertos[0]}`,
        detalle: `Aparece en los registros públicos de certificados y, al llamar, responde con web viva (medido): ${huella.abiertos.join(", ")}.`,
        queSignifica: "Las zonas de pruebas y paneles olvidados suelen traer errores sin pulir, datos de mentira que no eran tan de mentira o copias antiguas del negocio. Se cierran con contraseña o se apagan: cinco minutos." });
    } else if (huella.subdominios.length > 0) {
      H({ k: "osint_subdominios", v: { n: huella.subdominios.length, lista: huella.subdominios.slice(0, 4).join(" · ") }, cat: "seguridad", sev: "ok",
        titulo: `${huella.subdominios.length} subdominios tuyos visibles en registros públicos`,
        detalle: `Vistos en Certificate Transparency (registro abierto de certificados): ${huella.subdominios.slice(0, 4).join(" · ")}${huella.subdominios.length > 4 ? "…" : ""}. Ninguno parece una zona de pruebas expuesta.`,
        queSignifica: "Esto lo ve cualquiera sin avisarte: es el mapa público de tu web. Está sano mientras todo lo que haya ahí sea deliberado — por eso ahora lo revisamos contigo." });
    }
    if (huella.wayback) {
      const primeraTxt = huella.wayback.primera ?? T6(
        "fecha de inicio no consultable hoy (el archivo va lento) — declarado", "data d'inici no consultable avui (l'arxiu va lent) — declarat",
        "start photo unavailable today (the archive is slow) — declared", "foto iniziale non consultabile oggi (l'archivio è lento) — dichiarato",
        "Startfoto heute nicht abrufbar (das Archiv ist langsam) — deklariert", "photo de début non consultable aujourd'hui (l'archive est lente) — déclaré");
      const ultimaTxt = huella.wayback.ultima ?? T6(
        "fecha no consultable hoy (el archivo va lento) — declarado", "data no consultable avui (l'arxiu va lent) — declarat",
        "date unavailable today (the archive is slow) — declared", "data non consultabile oggi (l'archivio è lento) — dichiarato",
        "Datum heute nicht abrufbar (das Archiv ist langsam) — deklariert", "date non consultable aujourd'hui (l'archive est lente) — déclaré");
      const anyo = (huella.wayback.primera ?? huella.wayback.ultima ?? "").slice(0, 4);
      H({ k: "osint_wayback", v: { anyo, primeraTxt, ultimaTxt }, cat: "visibilidad", sev: "ok",
        titulo: huella.wayback.primera
          ? `Historia pública desde ${anyo}: internet guarda fotos de tu web`
          : "Historia pública: internet guarda fotos de tu web",
        detalle: `El archivo público (Wayback Machine) guarda fotos de tu web: primera vista el ${primeraTxt} · última encontrada el ${ultimaTxt}.`,
        queSignifica: "Cualquiera —un cliente, un competidor— puede ver cómo era tu web cada año. Un historial largo y vivo suma confianza silenciosa; y a ti te sirve para recuperar textos o páginas perdidos." });
    }
    if (!huella.aaaa) {
      H({ k: "sin_aaaa", cat: "visibilidad", sev: "aviso", titulo: "Tu web no tiene dirección IPv6",
        detalle: "El DNS solo responde con direcciones IPv4.",
        queSignifica: "Hoy casi nadie se queda fuera por esto —los navegadores traducen—, pero buena parte del tráfico móvil ya viaja por IPv6, y tu hosting casi seguro la activa con un clic." });
    }
    if (huella.caa.length === 0) {
      H({ k: "sin_caa", cat: "seguridad", sev: "aviso", titulo: "Sin registro CAA: cualquier autoridad podría emitir certificados de tu dominio",
        detalle: "El DNS no declara qué emisores pueden firmar tu candado.",
        queSignifica: "Hay alrededor de un centenar de autoridades en el mundo capaces de crear un candado válido con tu nombre si alguien las engaña. Una línea en el DNS lo limita a las 2-3 que usas de verdad. De los ajustes de seguridad más baratos que existen." });
    }
  }

  await onPaso({ id: "markup", label: T6(
    "Leyendo lo que ve Google: títulos, textos y estructura",
    "Llegint el que veu Google: títols, textos i estructura",
    "Reading what Google sees: titles, copy and structure",
    "Leggo ciò che vede Google: titoli, testi e struttura",
    "Ich lese, was Google sieht: Titel, Texte und Struktur",
    "Lecture de ce que Google voit : titres, textes et structure"), estado: "run" });
  const s = extraeSeo(d.html);
  /* v3.46: radiografía técnica de la misma página ya descargada */
  const tec = extraeTecnica(d.html);

  // ── 3. SEO esencial ──
  if (s.robotsMeta && /noindex/i.test(s.robotsMeta)) {
    H({ k: "noindex", v: { robots: s.robotsMeta }, cat: "visibilidad", sev: "fallo", titulo: "Tu web le dice a Google que NO la enseñe",
      detalle: `La etiqueta robots dice «${s.robotsMeta}» — casi siempre es un olvido de cuando se construyó.`,
      queSignifica: "Es el fallo más grave que puede tener una web: tú existes, pero has pedido no salir en el buscador. Revisión urgente." });
  }
  if (!s.title) {
    H({ k: "sin_title", cat: "visibilidad", sev: "fallo", titulo: "Tu página no tiene título", detalle: "",
      queSignifica: "El título es tu letrero en Google. Sin él, Google improvisa — y improvisa mal." });
  } else if (s.title.length < 15 || s.title.length > 65) {
    H({ k: s.title.length > 65 ? "title_largo" : "title_corto", v: { n: s.title.length }, cat: "visibilidad", sev: "aviso", titulo: `El título tiene ${s.title.length} caracteres (ideal: 15–65)`,
      detalle: `«${s.title.slice(0, 80)}»`,
      queSignifica: s.title.length > 65 ? "Google lo cortará por la mitad y tu mensaje queda cojo." : "Desaprovechas espacio para decir qué haces y dónde estás." });
  } else {
    H({ k: "title_ok", cat: "visibilidad", sev: "ok", titulo: "Título correcto", detalle: `«${s.title.slice(0, 80)}»`, queSignifica: "Tu letrero en Google está bien puesto." });
  }
  if (!s.desc) {
    H({ k: "sin_desc", cat: "visibilidad", sev: "fallo", titulo: "Sin descripción para Google", detalle: "",
      queSignifica: "Es el texto gris bajo tu nombre en el buscador. Sin ella, Google rellena con cualquier cosa — a veces con lo peor de la página." });
  } else if (s.desc.length < 70 || s.desc.length > 170) {
    H({ k: "desc_len", v: { n: s.desc.length }, cat: "visibilidad", sev: "aviso", titulo: `La descripción mide ${s.desc.length} caracteres (ideal: 70–170)`, detalle: `«${s.desc.slice(0, 120)}…»`,
      queSignifica: "Es tu escaparate en Google: conviene usarlo entero y que venda." });
  } else {
    H({ k: "desc_ok", cat: "visibilidad", sev: "ok", titulo: "Descripción correcta", detalle: "", queSignifica: "El texto que te presenta en Google está trabajado." });
  }
  if (s.h1s.length === 0) {
    /* v3.48 (Gerard, caso real de la óptica): a veces el titular ESTÁ a la
       vista pero no DECLARADO como H1. «No hay rótulo» y «el rótulo no está
       marcado» no es lo mismo — el segundo es revisar, no fallo. El candidato
       sale de lo medido: primer H2, og:title o el <title>. */
    const cand = (s.h2s[0] || s.og.title || (s.title ?? "").split(/[|·—–-]/)[0]).trim();
    if (cand.length > 2) {
      H({ k: "h1_suave", v: { cand: cand.slice(0, 80) }, cat: "visibilidad", sev: "aviso",
        titulo: "El titular de la portada no está declarado como H1",
        detalle: `No hay etiqueta H1 en el código; el titular visible parece «${cand.slice(0, 80)}».`,
        queSignifica: "A la vista hay rótulo, pero para Google y los lectores de pantalla no existe: lo ven los ojos, no las máquinas. Se arregla marcándolo de verdad — es cosa de minutos." });
    } else {
      H({ k: "sin_h1", cat: "visibilidad", sev: "fallo", titulo: "La página no tiene titular principal (ni declarado ni un candidato claro)", detalle: "",
        queSignifica: "Ni Google ni el cliente que entra saben de qué va la página a primera vista. Es como un escaparate sin rótulo." });
    }
  } else if (s.h1s.length > 1) {
    H({ k: "multi_h1", v: { n: s.h1s.length }, cat: "visibilidad", sev: "aviso", titulo: `Hay ${s.h1s.length} titulares H1 y debería haber uno`,
      detalle: s.h1s.slice(0, 3).map((h) => `«${h.slice(0, 60)}»`).join(" · "),
      queSignifica: "Con varios rótulos a la vez, Google no sabe cuál es el importante y diluye tu mensaje." });
  } else {
    H({ k: "h1_ok", cat: "visibilidad", sev: "ok", titulo: "Un titular principal claro", detalle: `«${s.h1s[0].slice(0, 80)}»`, queSignifica: "Se entiende de qué va la página en un vistazo. Así sí." });
  }
  if (s.lang) H({ k: "lang_ok", v: { lang: s.lang }, cat: "visibilidad", sev: "ok", titulo: `Idioma declarado (${s.lang})`, detalle: "", queSignifica: "Google sabe en qué idioma hablas y a quién enseñarte." });
  else H({ k: "lang_no", cat: "visibilidad", sev: "aviso", titulo: "Idioma de la página no declarado", detalle: "", queSignifica: "Google puede enseñar tu web a quien busca en otro idioma. Pequeño, pero fácil de arreglar." });
  if (!s.viewport) H({ k: "sin_viewport", cat: "visibilidad", sev: "fallo", titulo: "La página no está preparada para móvil (sin viewport)", detalle: "",
    queSignifica: "La mayoría de tus clientes te verá desde el móvil y la página saldrá diminuta. Fallo de los que cierran la puerta." });
  if (s.imgs >= 6 && s.imgsAlt / s.imgs < 0.7) {
    H({ k: "imgs_alt", v: { alt: s.imgsAlt, n: s.imgs }, cat: "visibilidad", sev: "aviso", titulo: `Solo ${s.imgsAlt} de ${s.imgs} imágenes tienen texto alternativo`,
      detalle: "", queSignifica: "Las fotos de tu trabajo no te ayudan a ser encontrado si nadie le dice a Google qué enseñan. Y personas con lector de pantalla se quedan fuera." });
  }
  if (s.palabras < 150) {
    H({ k: "pocas_palabras", v: { n: s.palabras }, cat: "visibilidad", sev: "aviso", titulo: `Muy poco texto en la portada (~${s.palabras} palabras útiles)`,
      detalle: "", queSignifica: "Con tan poco que leer, Google no tiene material para saber cuándo recomendarte. Menos fotos bonitas, más decir lo que haces." });
  }

  await onPaso({ id: "markup", label: T6("Lo que ve Google", "El que veu Google", "What Google sees", "Ciò che vede Google", "Was Google sieht", "Ce que Google voit"), estado: "ok", detalle:
    `${s.ldTypes.length} ${T6("tipos de datos estructurados", "tipus de dades estructurades", "structured data types", "tipi di dati strutturati", "strukturierte Datentypen", "types de données structurées")} · ${s.palabras} ${T6("palabras", "paraules", "words", "parole", "Wörter", "mots")}` +
    (tec.stack.length ? ` · ${tec.stack.slice(0, 2).join(" + ")}` : "") +
    (tec.jsDependiente ? ` · ${T6("depende de JS", "depèn de JS", "JS-dependent", "dipende da JS", "JS-abhängig", "dépend du JS")}` : "") +
    (tec.forms ? ` · ${tec.forms} ${T6("formulario(s)", "formulari(s)", "form(s)", "modulo/i", "Formular(e)", "formulaire(s)")}` : "") });

  // ── 4. Sondas públicas ──
  await onPaso({ id: "sondas", label: T6(
    "Comprobando los archivos públicos: robots, sitemap, llms.txt…",
    "Comprovant els fitxers públics: robots, sitemap, llms.txt…",
    "Checking the public files: robots, sitemap, llms.txt…",
    "Controllo i file pubblici: robots, sitemap, llms.txt…",
    "Prüfe die öffentlichen Dateien: robots, sitemap, llms.txt…",
    "Vérification des fichiers publics : robots, sitemap, llms.txt…"), estado: "run" });
  const origen = new URL(d.finalUrl).origin;
  const [robots, sitemap, llms, favicon, git, wpjson] = await Promise.all([
    sonda(`${origen}/robots.txt`), sonda(`${origen}/sitemap.xml`), sonda(`${origen}/llms.txt`),
    sonda(`${origen}/favicon.ico`), sonda(`${origen}/.git/HEAD`),
    s.generator && /wordpress/i.test(s.generator) ? sonda(`${origen}/wp-json/`) : Promise.resolve(null),
  ]);

  if (robots?.status === 200 && /user-agent/i.test(robots.cuerpo)) {
    H({ k: "robots_ok", cat: "visibilidad", sev: "ok", titulo: "robots.txt presente", detalle: "", queSignifica: "Los buscadores tienen instrucciones claras para leerte." });
    if (/disallow:\s*\/\s*$/im.test(robots.cuerpo)) {
      H({ k: "robots_bloquea", cat: "visibilidad", sev: "fallo", titulo: "Tu robots.txt bloquea TODA la web a buscadores", detalle: "Disallow: /",
        queSignifica: "Mismo fallo grave que el noindex: tu web le prohíbe a Google leerla. Revisión urgente." });
    }
  } else {
    H({ k: "sin_robots", cat: "visibilidad", sev: "aviso", titulo: "No hay robots.txt", detalle: "", queSignifica: "Los buscadores entran igualmente, pero sin mapa de la casa. Fácil de arreglar y queda profesional." });
  }
  if (sitemap?.status === 200 && /<(urlset|sitemapindex)/i.test(sitemap.cuerpo)) {
    H({ k: "sitemap_ok", cat: "visibilidad", sev: "ok", titulo: "sitemap.xml presente", detalle: "", queSignifica: "Google conoce todas tus páginas y no se deja ninguna." });
  } else {
    H({ k: "sin_sitemap", cat: "visibilidad", sev: "aviso", titulo: "No hay sitemap.xml", detalle: "", queSignifica: "Google acaba encontrándote igual, pero tardando más y pudiendo dejarse páginas. Diez minutos de arreglo." });
  }
  if ((!favicon || favicon.status !== 200) && !s.iconoLink) {
    H({ k: "sin_favicon", cat: "seguridad", sev: "aviso", titulo: "Sin icono (favicon)", detalle: "Ni /favicon.ico ni <link rel=\"icon\"> en el código.", queSignifica: "En la pestaña del navegador y en los resultados de Google sales sin tu marca. Detalle que transmite descuido." });
  }
  if (git?.status === 200 && /^ref:/i.test(git.cuerpo.trim())) {
    H({ k: "git_exp", v: { url: `${origen}/.git/HEAD` }, cat: "seguridad", sev: "fallo", titulo: "El código interno de tu web es público (.git expuesto)", detalle: `${origen}/.git/HEAD responde abierto`,
      queSignifica: "Cualquiera puede descargarse el código completo de tu web — con contraseñas incluidas si alguien las dejó dentro. Es un fallo real de seguridad, no un susto." });
  }
  if (wpjson?.status === 200 && /"namespaces"/.test(wpjson.cuerpo)) {
    H({ k: "wpjson", cat: "seguridad", sev: "aviso", titulo: "WordPress expone su API pública (/wp-json/)", detalle: "",
      queSignifica: "Es el comportamiento estándar de WordPress, no un hack — pero regala información (usuarios, contenido) que facilita ataques dirigidos. Se puede limitar." });
  }

  // ── 5. GEO / legible para IA ──
  const tiposBajo = s.ldTypes.map((t) => t.toLowerCase());
  // LocalBusiness y sus subtipos habituales en pyme (Optician, Florist, Restaurant…)
  const tieneNegocio = tiposBajo.some((t) =>
    /localbusiness|organization|corporation|brand|store$|shop$|restaurant|foodestablishment|^bakery$|barorpub|cafeorcoffeeshop|dentist|physician|pharmacy|medicalbusiness|veterinarycare|optician|florist|electrician|plumber|locksmith|hvacbusiness|roofcontractor|generalcontractor|housepainter|movingcompany|legalservice|financialservice|accountingservice|realestateagent|insuranceagency|travelagency|employmentagency|daycare|petservice|exercisegym|healthclub|sportsactivitylocation|hairsalon|beautysalon|barbershop|dayspa|nailsalon|tattooparlor|autorepair|cardealer|lodgingbusiness|^hotel$|professionalservice|service$/.test(t),
  );
  if (tieneNegocio) {
    H({ k: "negocio_ok", v: { tipos: s.ldTypes.slice(0, 4).join(", ") }, cat: "presenciaIA", sev: "ok", titulo: `Datos estructurados de negocio (${s.ldTypes.slice(0, 4).join(", ")})`, detalle: "",
      queSignifica: "Google y las IA saben qué eres, dónde estás y qué haces, sin interpretar a ojo. Esto es lo que hace que una IA te pueda recomendar." });
  } else if (s.ldTypes.length > 0) {
    H({ k: "negocio_aviso", v: { tipos: s.ldTypes.slice(0, 3).join(", ") }, cat: "presenciaIA", sev: "aviso", titulo: `Tienes datos estructurados, pero no de negocio (${s.ldTypes.slice(0, 3).join(", ")})`, detalle: "",
      queSignifica: "Le dices a las máquinas cosas de tu web, pero no lo esencial: qué eres, dónde estás, cuándo abres. Eso es lo que una IA necesita para recomendarte." });
  } else {
    H({ k: "negocio_cero", cat: "presenciaIA", sev: "fallo", titulo: "Cero datos estructurados: las máquinas tienen que adivinarte", detalle: "",
      queSignifica: "Ni Google ni ChatGPT saben a ciencia cierta qué eres ni dónde estás. Cada día más gente pregunta a una IA dónde comprar — y a ti no puede nombrarte con seguridad." });
  }
  if (llms?.status === 200 && llms.cuerpo.trim().length > 50) {
    H({ k: "llms_ok", cat: "presenciaIA", sev: "ok", titulo: "Tienes llms.txt (el «léeme» para las IA)", detalle: "", queSignifica: "Vas por delante del 95% de las webs: los asistentes con IA tienen instrucciones directas para entenderte." });
  } else {
    H({ k: "sin_llms", cat: "presenciaIA", sev: "aviso", titulo: "Sin llms.txt", detalle: "", queSignifica: "Los asistentes con IA no tienen tu «léeme»: es un estándar nuevo y gratuito que les dice quién eres y qué es importante de tu web. Pocos lo tienen aún; es ventaja fácil." });
  }
  if (tiposBajo.includes("faqpage")) {
    H({ k: "faq_ok", cat: "presenciaIA", sev: "ok", titulo: "Preguntas frecuentes marcadas para buscadores e IA", detalle: "", queSignifica: "Tus respuestas pueden salir citadas directamente en Google y en respuestas de IA." });
  }
  if (s.hreflang) H({ k: "hreflang_ok", cat: "presenciaIA", sev: "ok", titulo: "Idiomas bien etiquetados (hreflang)", detalle: "", queSignifica: "Google sabe qué versión de tu web enseñar a cada cliente. El catalán, el castellano y el inglés no se pisan entre ellos." });

  await onPaso({ id: "sondas", label: T6("Archivos públicos y presencia IA", "Fitxers públics i presència IA", "Public files and AI presence", "File pubblici e presenza IA", "Öffentliche Dateien und KI-Präsenz", "Fichiers publics et présence IA"), estado: "ok", detalle: llms?.status === 200 ? "llms.txt ✓" : T6("sin llms.txt", "sense llms.txt", "no llms.txt", "senza llms.txt", "ohne llms.txt", "sans llms.txt") });

  // ── 5b. Más allá de la portada (v3.48, Gerard) ──
  // «El teléfono no se puede tocar» era injusto con webs que lo tienen en
  // /contacto, y «no hay formulario» injusto con las que lo llevan en una
  // subpágina. Ahora se miran las páginas internas reales antes de afirmar.
  await onPaso({ id: "paginas", label: T6(
    "Mirando más allá de la portada: contacto en las subpáginas",
    "Mirant més enllà de la portada: contacte a les subpàgines",
    "Looking beyond the homepage: contact on inner pages",
    "Guardando oltre la home: contatti nelle sottopagine",
    "Blick über die Startseite: Kontakt auf Unterseiten",
    "Regard au-delà de l'accueil : contact sur les sous-pages"), estado: "run" });
  const sub = await rastrearInternas(d, sitemap?.status === 200 ? sitemap.cuerpo : null);
  tec.sub = sub;
  tec.chatbots = [...new Set([...tec.chatbots, ...sub.chatbots])].slice(0, 6);
  await onPaso({ id: "paginas", label: T6(
    "Páginas internas", "Pàgines internes", "Inner pages",
    "Pagine interne", "Unterseiten", "Sous-pages"), estado: "ok", detalle:
    sub.paginas > 0
      ? `${sub.paginas} ${T6("miradas", "mirades", "checked", "controllate", "geprüft", "vérifiées")}` +
        (sub.forms ? ` · ${sub.forms} ${T6("formulario(s)", "formulari(s)", "form(s)", "modulo/i", "Formular(e)", "formulaire(s)")}` : "") +
        (sub.contactoEn.length ? ` · ${T6("contacto en", "contacte a", "contact at", "contatti in", "Kontakt auf", "contact sur")} ${sub.contactoEn.slice(0, 3).join(" ")}` : "")
      : T6("ninguna alcanzable — solo se pudo medir la portada",
           "cap assolible — només s'ha pogut mesurar la portada",
           "none reachable — only the homepage could be measured",
           "nessuna raggiungibile — misurata solo la home",
           "keine erreichbar — nur die Startseite messbar",
           "aucune accessible — seul l'accueil a pu être mesuré") });

  // ── 5c. Render adaptativo (v3.53, Gerard) ──
  // La estática no ve lo que el navegador pinta con JS. El render salta
  // SOLO cuando hace falta (web JS-dependiente o cero canales tras mirar
  // portada + internas): máximo una renderización por auditoría.
  const razonRender = decideRender(tec, sub);
  let rescateJs = false;
  let effTel = s.telLink, effWa = s.waLink, effMail = s.mailLink, effForms = s.forms;
  let rescateLista: string[] = [];
  if (razonRender) {
    await onPaso({ id: "render", label: T6(
      "La lectura estática no basta: abriendo la web en un navegador remoto de verdad…",
      "La lectura estàtica no n'hi ha prou: obrint el web en un navegador remot de veritat…",
      "Static reading isn't enough: opening the site in a real remote browser…",
      "La lettura statica non basta: apro il sito in un vero browser remoto…",
      "Statisches Lesen reicht nicht: Website wird in echtem Remote-Browser geöffnet…",
      "La lecture statique ne suffit pas : ouverture du site dans un vrai navigateur distant…"), estado: "run" });
    const info = await renderAdaptativo(d.finalUrl);
    if (info) {
      rescateJs = (!s.telLink && info.tel) || (!s.waLink && info.wa) || (!s.mailLink && info.mail) || (s.forms === 0 && info.tec.forms > 0);
      if (!s.telLink && info.tel) rescateLista.push(T6("teléfono clicable", "telèfon clicable", "clickable phone", "telefono cliccabile", "klickbares Telefon", "téléphone cliquable"));
      if (!s.waLink && info.wa) rescateLista.push("WhatsApp");
      if (!s.mailLink && info.mail) rescateLista.push(T6("email", "correu", "email", "email", "E-Mail", "e-mail"));
      if (s.forms === 0 && info.tec.forms > 0) rescateLista.push(T6("formulario", "formulari", "form", "modulo", "Formular", "formulaire"));
      effTel ||= info.tel; effWa ||= info.wa; effMail ||= info.mail;
      effForms = Math.max(s.forms, info.tec.forms);
      tec.forms = Math.max(tec.forms, info.tec.forms);
      tec.campos = [...new Set([...tec.campos, ...info.tec.campos])].slice(0, 8);
      tec.stack = [...new Set([...tec.stack, ...info.tec.stack])];
      tec.canales = [...new Set([...tec.canales, ...info.tec.canales])];
      tec.chatbots = [...new Set([...tec.chatbots, ...info.tec.chatbots])].slice(0, 6);
      tec.comercio = [...new Set([...tec.comercio, ...info.tec.comercio])];
      tec.analitica = [...new Set([...tec.analitica, ...info.tec.analitica])];
      tec.render = { razon: razonRender, ms: info.ms, texto: info.texto, rescate: rescateLista };
    }
    await onPaso({ id: "render", label: T6(
      "Navegador remoto (render JS real)", "Navegador remot (render JS real)",
      "Remote browser (real JS render)", "Browser remoto (render JS reale)",
      "Remote-Browser (echtes JS-Rendering)", "Navigateur distant (rendu JS réel)"),
      estado: info ? "ok" : "aviso",
      detalle: info
        ? (rescateLista.length > 0
            ? T6(`apareció solo con JS: ${rescateLista.join(" · ")}`, `ha aparegut només amb JS: ${rescateLista.join(" · ")}`,
                 `appeared only with JS: ${rescateLista.join(" · ")}`, `apparso solo con JS: ${rescateLista.join(" · ")}`,
                 `nur mit JS erschienen: ${rescateLista.join(" · ")}`, `apparu seulement avec le JS : ${rescateLista.join(" · ")}`)
            : T6("render hecho: ni así aparecen canales — ausencia confirmada por dos vías",
                 "render fet: ni així apareixen canals — absència confirmada per dues vies",
                 "render done: still no channels — absence confirmed two ways",
                 "render fatto: non appaiono canali comunque — assenza confermata in due modi",
                 "Render fertig: auch so keine Kanäle — Fehlen doppelt bestätigt",
                 "rendu fait : pas de canaux quand même — absence confirmée de deux façons"))
        : T6("el navegador remoto no respondió hoy — queda lo medido en estático, declarado",
             "el navegador remot no ha respost avui — queda el mesurat en estàtic, declarat",
             "the remote browser didn't answer today — the static measurements stand, declared",
             "il browser remoto non ha risposto oggi — resta il misurato statico, dichiarato",
             "der Remote-Browser antwortete heute nicht — die statischen Messungen gelten, deklariert",
             "le navigateur distant n'a pas répondu aujourd'hui — le mesuré statique reste, déclaré") });
  } else {
    await onPaso({ id: "render", label: T6(
      "Navegador remoto (render JS real)", "Navegador remot (render JS real)",
      "Remote browser (real JS render)", "Browser remoto (render JS reale)",
      "Remote-Browser (echtes JS-Rendering)", "Navigateur distant (rendu JS réel)"),
      estado: "ok", detalle: T6(
        "no hizo falta: la lectura estática ya mostraba contenido y canales",
        "no ha calgut: la lectura estàtica ja mostrava contingut i canals",
        "not needed: the static reading already showed content and channels",
        "non necessario: la lettura statica mostrava già contenuti e canali",
        "nicht nötig: die statische Lesung zeigte bereits Inhalt und Kanäle",
        "pas nécessaire : la lecture statique montrait déjà contenu et canaux") });
  }

  // ── 6. Fugas de clientes (conversión) ──
  await onPaso({ id: "fugas", label: T6(
    "Buscando fugas de clientes: contacto, llamadas, formularios",
    "Cercant fugues de clients: contacte, trucades, formularis",
    "Looking for customer leaks: contact, calls, forms",
    "Cerco fughe di clienti: contatti, chiamate, moduli",
    "Suche nach Kundenlecks: Kontakt, Anrufe, Formulare",
    "Recherche de fuites de clients : contact, appels, formulaires"), estado: "run" });
  if (s.telLink) H({ k: "tel_ok", cat: "conversion", sev: "ok", titulo: "Teléfono clicable", detalle: "", queSignifica: "Un cliente con el móvil te llama con un toque. Así se hace." });
  else if (effTel) {
    /* v3.53: el teléfono EXISTE, pero solo tras ejecutar el JavaScript
       (lo confirmó el navegador remoto). El cliente lo verá… tarde. */
    H({ k: "tel_js", cat: "conversion", sev: "aviso",
      titulo: "El teléfono clicable solo aparece cuando el navegador ejecuta el JavaScript",
      detalle: "En la lectura del código base no estaba; al abrir la página en un navegador remoto real (la misma vista que tu cliente), sí está.",
      queSignifica: "El cliente lo verá, pero solo cuando su móvil acabe de ejecutar todo el código. Con móviles lentos o mala cobertura, eso es esperar — y quien espera, llama a otro. Los canales deberían llegar ya puestos en el HTML." });
  }
  else if (sub.tel) {
    // v3.48: el teléfono clicable EXISTE, pero no en la portada — honesto
    // reconocerlo, y honesto también decir que esconderlo cuesta llamadas.
    H({ k: "tel_sub", v: { paginas: sub.contactoEn.join(" ") || T6("una subpágina", "una subpàgina", "an inner page", "una sottopagina", "einer Unterseite", "une sous-page") }, cat: "conversion", sev: "aviso",
      titulo: "El teléfono clicable existe, pero no en la portada",
      detalle: `Está en: ${sub.contactoEn.join(" ")}. En la portada no se puede tocar para llamar.`,
      queSignifica: "Mejor escondido que inexistente — pero el cliente que entra a la home y quiere llamar tiene que ir a buscarlo. Cada salto de página se cobra llamadas; el teléfono debería estar clicable en todas." });
  } else H({ k: "tel_no", v: { n: sub.paginas }, cat: "conversion", sev: "fallo", titulo: "El teléfono no se puede tocar para llamar",
    detalle: `Mirado en la portada y en ${sub.paginas} páginas internas; no aparece en ninguna.`,
    queSignifica: "Desde el móvil, el cliente debe memorizar tu número y teclearlo. En ese gesto se cae una parte de las llamadas. Arreglo de cinco minutos que no cuesta nada." });
  if (!effForms && !effWa && !effMail) {
    if (sub.forms > 0 || sub.wa || sub.mail) {
      H({ k: "vias_sub", v: { paginas: sub.contactoEn.join(" ") }, cat: "conversion", sev: "aviso",
        titulo: "Para escribirte hay que salir de la portada",
        detalle: `En la portada no hay formulario, ni WhatsApp, ni email clicable; sí en: ${sub.contactoEn.join(" ")}.`,
        queSignifica: "La puerta existe, pero hay que conocer el camino. El cliente que aterriza en la home y no quiere llamar tenía que tener una vía a la vista ahí mismo — un enlace a contacto con nombre claro ya suma." });
    } else {
      H({ k: "sin_vias", v: { n: sub.paginas }, cat: "conversion", sev: "fallo", titulo: "No hay forma de escribirte: ni formulario, ni WhatsApp, ni email clicable",
        detalle: `Mirado en la portada y en ${sub.paginas} páginas internas; ninguna abre puerta.`,
        queSignifica: "El cliente que no quiere llamar no tiene puerta. Cada interesado tímido es un cliente perdido en silencio." });
    }
  } else {
    if (!s.forms && !s.waLink && !s.mailLink) {
      /* v3.53: las vías existen, pero solo tras la hidratación */
      H({ k: "vias_js", cat: "conversion", sev: "aviso",
        titulo: "Para escribirte hay que esperar a que cargue el JavaScript",
        detalle: "Ni formulario, ni WhatsApp ni email en el código base; sí aparecen en la versión renderizada (navegador remoto, la misma vista que tu cliente).",
        queSignifica: "La puerta existe, pero tarda en abrir: cada segundo de ejecución del JS es gente que se va antes de verla. Lo que invita a contactar debería llegar de entrada, no tras la hidratación." });
    }
    H({ k: effWa ? "vias_wa" : "vias_contacto", cat: "conversion", sev: "ok", titulo: `Vías de contacto${effWa ? " (WhatsApp incluido)" : ""}`, detalle: "", queSignifica: "Hay puerta para los que llaman y para los que escriben." });
    if (!effWa) H({ k: "sin_wa", cat: "conversion", sev: "aviso", titulo: "Sin WhatsApp directo", detalle: "",
      queSignifica: "En España el WhatsApp es el canal natural del negocio local: el cliente escribe sin compromiso, y tú respondes cuando puedes. Un enlace no cuesta nada." });
  }
  /* v3.53: si el navegador remoto confirmó la ausencia, se declara doble-
     confirmada — nadie podrá decir «igual no lo leíste bien». */
  if (tec.render && !rescateJs) {
    H({ k: "js_vacio", cat: "conversion", sev: "aviso",
      titulo: "Confirmado también con navegador real: no aparece ningún canal de contacto",
      detalle: "La página se abrió renderizada en un navegador remoto (igual que la ve un cliente) y ni así aparecieron teléfono clicable, formulario, WhatsApp ni email.",
      queSignifica: "No es un fallo de lectura: la puerta no está ni en el código base ni en lo que el JS pinta después. Hay que construirla." });
  }
  if (s.menciona.cita || s.menciona.resenas || s.menciona.presupuesto) {
    H({ k: "propone_ok", cat: "conversion", sev: "ok", titulo: "La web propone algo (cita, presupuesto, reseñas…)", detalle: "", queSignifica: "No solo informa: empuja al siguiente paso. Esto es lo que convierte visitas en clientes." });
  } else if (!s.menciona.contacta) {
    H({ k: "no_propone", cat: "conversion", sev: "fallo", titulo: "La web no propone ningún siguiente paso", detalle: "",
      queSignifica: "Informa, pero nunca pide nada: ni cita, ni presupuesto, ni llamada. Una web que no propone nada es como un dependiente que te mira y no te habla." });
  }
  if (s.menciona.direccion) H({ k: "direccion_ok", cat: "conversion", sev: "ok", titulo: "Dirección visible", detalle: "", queSignifica: "El cliente sabe dónde estás — y Google también, que ayuda a salir en el mapa." });
  if (!s.menciona.horario) H({ k: "sin_horario", cat: "conversion", sev: "aviso", titulo: "Sin horario visible en la portada", detalle: "",
    queSignifica: "«¿Estarán abiertos ahora?» es una de las preguntas más buscadas en un negocio local. Si no está a la vista, el cliente se lo pregunta a tu competencia." });
  if (!s.menciona.privacidad) H({ k: "sin_legal", cat: "seguridad", sev: "aviso", titulo: "Sin aviso legal/privacidad visible", detalle: "",
    queSignifica: "Además de obligación legal si recoges datos, es señal de confianza. Su ausencia da mala espina al cliente atento." });

  /* v3.48 (Gerard): chatbots e IA — antes la radiografía no veía ni los de
     terceros (Intercom, Tidio…) ni los sistemas A MEDIDA (caso real: la IA
     propia de Arnamar). Cuando hay señal sin motor conocido, se dice así. */
  if (tec.chatbots.length > 0) {
    H({ k: "chat_si", v: { motores: tec.chatbots.join(", ") }, cat: "conversion", sev: "ok",
      titulo: `Atiendes también por chat (${tec.chatbots.join(", ")})`,
      detalle: "",
      queSignifica: "El cliente que entra de noche, con prisa o sin ganas de llamar tiene conversación inmediata. Si además el chat entrega el contacto al dueño, es una vía más que trabaja sola." });
  }

  /* v3.54: la tarjeta al compartir (Open Graph). s.og se extraía desde
     siempre pero NO se evaluaba. Es la tarjeta de visita que viaja por
     WhatsApp cuando un cliente pasa la web a otro. */
  if (!s.og.image) {
    H({ k: "og_sin_foto", cat: "conversion", sev: "aviso",
      titulo: "Al compartir tu web por WhatsApp sale sin foto",
      detalle: "No hay etiqueta og:image: WhatsApp, Telegram y las redes no saben qué imagen enseñar y la dejan vacía.",
      queSignifica: "Cuando un cliente pasa tu web a otro, el mensaje llega como un rectángulo gris sin foto ni presentación. Es tu tarjeta de visita digital — y hoy viaja en blanco." });
  } else if (!s.og.title || !s.og.desc) {
    const ogFaltan = [
      !s.og.title ? T6("og:title (el titular)", "og:title (el titular)", "og:title (the headline)", "og:title (il titolo)", "og:title (die Überschrift)", "og:title (le titre)") : "",
      !s.og.desc ? T6("og:description (la frase de debajo)", "og:description (la frase de sota)", "og:description (the line below)", "og:description (la frase sotto)", "og:description (die Zeile darunter)", "og:description (la phrase en dessous)") : "",
    ].filter(Boolean).join(" + ");
    H({ k: "og_parcial", v: { falta: ogFaltan }, cat: "conversion", sev: "aviso",
      titulo: "Tu tarjeta al compartir va coja: tiene foto pero le falta texto",
      detalle: `Falta ${ogFaltan}: WhatsApp y las redes rellenan como pueden.`,
      queSignifica: "La tarjeta existe pero habla poco. Un titular y una frase puestos a mano convierten cada reenvío en un mini anuncio gratis." });
  } else {
    H({ k: "og_ok", cat: "conversion", sev: "ok",
      titulo: "Tarjeta al compartir completa (foto, titular y frase)", detalle: "",
      queSignifica: "Cuando alguien pasa tu web por WhatsApp, llega con foto y presentación. Cada reenvío es un mini anuncio gratis." });
  }

  /* v3.54: iconos sociales que no llevan a ningún perfil (función pura,
     testeable — ver detectaSociales). El número sale del HTML medido. */
  const { genericos, conPerfil: socialesConPerfil } = detectaSociales(d.html);
  for (const red of genericos.slice(0, 3)) {
    H({ k: "social_generico", v: { red }, cat: "conversion", sev: "aviso",
      titulo: `El icono de ${red} no lleva a ningún perfil tuyo`,
      detalle: `El enlace apunta a la portada de ${red}, no a una cuenta concreta.`,
      queSignifica: `El cliente que toca el icono quiere encontrarte — y aterriza en la puerta de ${red} sin saber por dónde seguir. Es un clásico de las plantillas: el enlace quedó de adorno.` });
  }

  /* v3.59 (Gerard): espejo completo de salidas. Las redes CON perfil quedan
     a la vista (hoy nadie las celebraba en tarjeta propia) y cada enlace
     externo no-social se sondea con certeza — roto solo si el HTTP lo dice
     o la red falla dos veces; los anti-bots se declaran y no cuentan. */
  const salidas = extraeSalidas(d.html, dominio);
  if (salidas.perfiles.length > 0) {
    const redes = salidas.perfiles.map((p) => p.red).slice(0, 3).join(", ");
    const lista = salidas.perfiles.slice(0, 3).map((p) => p.url).join(" · ");
    H({ k: "sociales_lista", v: { n: salidas.perfiles.length, redes, lista }, cat: "conversion", sev: "ok",
      titulo: `Tus iconos sociales llevan a perfiles tuyos (${redes})`,
      detalle: `Vistos en la portada: ${lista}.`,
      queSignifica: "Quien toca el icono aterriza en TU cuenta, no en la puerta de la red. Esa es la mitad del camino; la otra mitad es tener la cuenta viva." });
  }
  if (salidas.externos.length > 0) {
    const sondeo = await sondeaExternos(salidas.externos);
    const notaProtegidos = sondeo.protegidos > 0 ? " " + T6(
      `(anti-bots: ${sondeo.protegidos} sin medir — declarado, no cuenta ni bien ni mal)`,
      `(anti-bots: ${sondeo.protegidos} sense mesurar — declarat, no compta ni bé ni mal)`,
      `(bot-blocks: ${sondeo.protegidos} unmeasured — declared, counts neither way)`,
      `(anti-bot: ${sondeo.protegidos} non misurati — dichiarato, non conta né bene né male)`,
      `(Bot-Sperren: ${sondeo.protegidos} ungemessen — deklariert, zählt weder positiv noch negativ)`,
      `(blocages anti-robots : ${sondeo.protegidos} non mesurés — déclaré, ne compte ni en bien ni en mal)`) : "";
    if (sondeo.rotos.length > 0) {
      const lista = sondeo.rotos.slice(0, 3).map((u) => { try { const x = new URL(u); return (x.hostname + x.pathname).slice(0, 60); } catch { return u.slice(0, 60); } }).join(", ");
      H({ k: "externa_rota", v: { n: sondeo.rotos.length, lista, nota: notaProtegidos }, cat: "conversion", sev: "aviso",
        titulo: `${sondeo.rotos.length === 1 ? "Un enlace" : `${sondeo.rotos.length} enlaces`} de tu web ${sondeo.rotos.length === 1 ? "señala" : "señalan"} a una web que ya no responde`,
        detalle: `Medido desde la portada (HTTP «no existe», o sin respuesta confirmada con reintento): ${lista}.${notaProtegidos}`,
        queSignifica: "El enlace lo pusiste tú y hoy choca con una pared que está en otra web: quien lo toca duda del conjunto. Revisar las salidas una vez al año es mantenimiento barato." });
    } else if (sondeo.ok > 0) {
      H({ k: "externos_ok", v: { n: sondeo.ok }, cat: "conversion", sev: "ok",
        titulo: `${sondeo.ok === 1 ? "El enlace" : `Los ${sondeo.ok} enlaces`} hacia otras webs ${sondeo.ok === 1 ? "responde" : "responden"}`,
        detalle: notaProtegidos.trim(),
        queSignifica: "Cada salida de tu web lleva a una página viva. Parece lo mínimo; no es tan común." });
    }
  }

  /* v3.54: botones que llevan al vacío. Solo se declara con el HTTP 404/410
     medido al seguir el enlace del PROPIO dominio — jamás por sospecha. */
  if (sub.rotas.length > 0) {
    const listaRotas = sub.rotas.slice(0, 3).map((r) => r.path).join(", ");
    H({ k: "interna_404", v: { n: sub.rotas.length, lista: listaRotas }, cat: "conversion", sev: "fallo",
      titulo: `${sub.rotas.length === 1 ? "Un enlace" : `${sub.rotas.length} enlaces`} de tu propia web ${sub.rotas.length === 1 ? "lleva" : "llevan"} a páginas que no existen`,
      detalle: `Al seguirlos, el servidor responde «no existe» (404/410): ${listaRotas}.`,
      queSignifica: "El cliente que toca ese botón choca con una pared — y Google pasa por ahí cada día. En una web cuidada ningún botón lleva al vacío." });
  } else if (sub.paginas >= 2) {
    const extraSoc = socialesConPerfil > 0
      ? T6("Además, los perfiles sociales apuntan a cuentas concretas, no a la portada de la red.",
           "A més, els perfils socials apunten a comptes concrets, no a la portada de la xarxa.",
           "On top, the social profiles point to actual accounts, not the network's front page.",
           "Inoltre, i profili social puntano ad account concreti, non alla pagina principale della rete.",
           "Zudem zeigen die Social-Profile auf konkrete Konten, nicht auf die Startseite des Netzwerks.",
           "En plus, les profils sociaux pointent vers des comptes précis, pas vers la page d'accueil du réseau.")
      : "";
    H({ k: "enlaces_ok", v: { n: sub.paginas, extra: extraSoc }, cat: "conversion", sev: "ok",
      titulo: `Los ${sub.paginas} enlaces internos comprobados responden`,
      detalle: extraSoc,
      queSignifica: "Ningún botón lleva al vacío. Parece lo mínimo; no lo es tanto." });
  }

  await onPaso({ id: "fugas", label: T6("Fugas de clientes", "Fugues de clients", "Customer leaks", "Fughe di clienti", "Kundenlecks", "Fuites de clients"), estado: "ok" });

  // ── 7. Seguridad: HTTPS + cabeceras + TLS ──
  await onPaso({ id: "seguridad", label: T6(
    "Seguridad visible: candado, cabeceras y certificado",
    "Seguretat visible: cadenat, capçaleres i certificat",
    "Visible security: padlock, headers and certificate",
    "Sicurezza visibile: lucchetto, header e certificato",
    "Sichtbare Sicherheit: Schloss, Header und Zertifikat",
    "Sécurité visible : cadenas, en-têtes et certificat"), estado: "run" });
  const esHttps = new URL(d.finalUrl).protocol === "https:";
  if (!esHttps) {
    H({ k: "sin_https", cat: "seguridad", sev: "fallo", titulo: "Tu web no usa HTTPS", detalle: "",
      queSignifica: "El navegador la marca como «no segura» delante de tus clientes, y Google la entierra. Hoy esto no es opcional." });
  }
  const cab = d.headers;
  const faltan: string[] = [];
  if (!cab["strict-transport-security"]) faltan.push("HSTS");
  if (!cab["content-security-policy"]) faltan.push("CSP");
  if (!cab["x-content-type-options"]) faltan.push("X-Content-Type-Options");
  if (!cab["x-frame-options"] && !/frame-ancestors/i.test(cab["content-security-policy"] ?? "")) faltan.push("protección anti-iframe");
  if (!cab["referrer-policy"]) faltan.push("Referrer-Policy");
  if (faltan.length >= 3) {
    H({ k: "cab_fallo", v: { lista: faltan.join(", ") }, cat: "seguridad", sev: "aviso", titulo: `Cabeceras de seguridad incompletas (faltan: ${faltan.join(", ")})`, detalle: "",
      queSignifica: "Tu web funciona, pero viaja sin cinturón: son ajustes de servidor gratis que dificultan ataques habituales. Lo normal en webs sin mantenimiento; lo arregla un técnico en una hora." });
  } else if (faltan.length > 0) {
    H({ k: "cab_menor", v: { lista: faltan.join(", ") }, cat: "seguridad", sev: "aviso", titulo: `Faltan detalles menores de seguridad (${faltan.join(", ")})`, detalle: "", queSignifica: "Nada urgente; son los últimos remates de una web bien protegida." });
  } else {
    H({ k: "cab_ok", cat: "seguridad", sev: "ok", titulo: "Cabeceras de seguridad completas", detalle: "", queSignifica: "El servidor viaja con cinturón y airbag. Ejemplar." });
  }
  if (cab["server"] && /[\d]+\.[\d]+/.test(cab["server"]) || cab["x-powered-by"]) {
    H({ k: "server_anuncia", v: { tec: cab["server"] ?? cab["x-powered-by"] }, cat: "seguridad", sev: "aviso", titulo: `Tu servidor anuncia su tecnología (${cab["server"] ?? cab["x-powered-by"]})`, detalle: "",
      queSignifica: "Es como poner el modelo de la alarma en la puerta: no abre nada por sí solo, pero facilita el trabajo a quien busca grietas." });
  }
  if (s.generator && /[\d]+\.[\d]+/.test(s.generator)) {
    H({ k: "version_anuncia", v: { version: s.generator }, cat: "seguridad", sev: "aviso", titulo: `La web anuncia su versión («${s.generator}»)`, detalle: "",
      queSignifica: "Si esa versión tiene un agujero conocido, acabas de decírselo a todo el mundo. La solución real es mantener el software al día — y no anunciarlo." });
  }

  const cert = esHttps ? await infoTls(dominio) : null;
  if (cert) {
    if (cert.dias < 0) H({ k: "cert_caducado", v: { caduca: cert.caduca, emisor: cert.emisor }, cat: "seguridad", sev: "fallo", titulo: "¡El certificado de seguridad está CADUCADO!", detalle: `Caducó el ${cert.caduca} (${cert.emisor})`,
      queSignifica: "Los navegadores están enseñando una alarma de seguridad gigante a tus clientes AHORA MISMO. Prácticamente nadie entra: es puerta cerrada con cartel de peligro." });
    else if (cert.dias < 21) H({ k: "cert_pronto", v: { dias: cert.dias, caduca: cert.caduca }, cat: "seguridad", sev: "aviso", titulo: `El certificado caduca en ${cert.dias} días (${cert.caduca})`, detalle: "",
      queSignifica: "Si no se renueva, en tres semanas tu web enseñará una alarma de seguridad a todo el que entre. Suena a alarma porque lo es." });
    else H({ k: "cert_ok", v: { caduca: cert.caduca }, cat: "seguridad", sev: "ok", titulo: `Certificado en regla hasta ${cert.caduca}`, detalle: cert.emisor, queSignifica: "El candado del navegador funciona y no toca preocuparse." });
  }
  await onPaso({ id: "seguridad", label: T6("Seguridad visible", "Seguretat visible", "Visible security", "Sicurezza visibile", "Sichtbare Sicherheit", "Sécurité visible"), estado: "ok" });

  // ── 8. Correo ──
  await onPaso({ id: "correo", label: T6(
    "Tu correo: ¿llegan tus emails o acaban en spam?",
    "El teu correu: arriben els teus correus o acaben al spam?",
    "Your email: do your messages arrive or end up in spam?",
    "La tua posta: le tue email arrivano o finiscono nello spam?",
    "Deine E-Mail: kommen deine Mails an oder landen sie im Spam?",
    "Ton e-mail : tes messages arrivent-ils ou finissent-ils en spam ?"), estado: "run" });
  const correo = await infoCorreo(dominio);
  if (correo.mx.length === 0) H({ k: "sin_mx", cat: "correo", sev: "aviso", titulo: "El dominio no declara servidor de correo (MX)", detalle: "",
    queSignifica: "¿Dónde llegan los correos de los formularios? Si usas Gmail/Hotmail para el negocio, asegúrate de que los mensajes de la web no se pierden por el camino." });
  if (correo.mx.length > 0 && !correo.spf) H({ k: "sin_spf", cat: "correo", sev: "aviso", titulo: "Sin registro SPF", detalle: "",
    queSignifica: "Cualquiera puede enviar correos haciéndose pasar por tu dominio, y tus propios correos acaban más fácil en spam. Arreglo de 10 minutos en el DNS." });
  if (correo.mx.length > 0 && !correo.dmarc) H({ k: "sin_dmarc", cat: "correo", sev: "aviso", titulo: "Sin DMARC", detalle: "",
    queSignifica: "Sin DMARC, si alguien suplanta tu correo para estafar a un cliente tuyo, nadie lo frena. Y tus presupuestos caen más en spam. Es la revisión de correo más olvidada de la pyme." });
  if (correo.mx.length > 0 && correo.spf && correo.dmarc) H({ k: "correo_ok", cat: "correo", sev: "ok", titulo: "Correo bien blindado (MX + SPF + DMARC)", detalle: correo.mx[0], queSignifica: "Tus correos llegan y nadie se hace pasar por ti. Enhorabuena, esto es raro de ver." });
  /* v3.60: DKIM solo se sondea si hay correo declarado; y si no sale, se
     declara que puede vivir en un selector propio — nunca acusar a ciegas. */
  if (huella && correo.mx.length > 0) {
    if (huella.dkimEncontrados.length > 0) {
      H({ k: "dkim_ok", v: { sel: huella.dkimEncontrados[0] }, cat: "correo", sev: "ok",
        titulo: `Correos firmados con DKIM (selector ${huella.dkimEncontrados[0]})`, detalle: "",
        queSignifica: "Tus correos viajan con firma auténtica: entran mejor en bandejas serias y se falsifican mucho peor." });
    } else {
      H({ k: "dkim_no", v: { n: huella.dkimProbados }, cat: "correo", sev: "aviso",
        titulo: "Correos sin firma DKIM visible",
        detalle: `Probados los ${huella.dkimProbados} selectores más habituales (google, default, k1…). Si tu proveedor usa uno propio, puedes tenerla igualmente sin que yo la vea — declarado.`,
        queSignifica: "Sin DKIM, tu correo viaja sin firma auténtica: puntúa peor contra el spam y se suplanta más fácil. Con Gmail/Outlook se activa desde su panel con un registro TXT." });
    }
  }
  await onPaso({ id: "correo", label: T6("Correo y spam", "Correu i spam", "Email and spam", "Posta e spam", "E-Mail und Spam", "E-mail et spam"), estado: "ok", detalle: correo.spf && correo.dmarc ? "SPF+DMARC ✓" : T6("con carencias", "amb mancances", "with gaps", "con lacune", "mit Lücken", "avec des lacunes") });

  // ── 9. PageSpeed (Google, sin clave: si la cuota diaria está agotada, se declara) ──
  await onPaso({ id: "psi", label: T6(
    "Midiendo con la herramienta oficial de Google (PageSpeed)…",
    "Mesurant amb l'eina oficial de Google (PageSpeed)…",
    "Measuring with Google's official tool (PageSpeed)…",
    "Misuro con lo strumento ufficiale di Google (PageSpeed)…",
    "Messe mit Googles offiziellem Werkzeug (PageSpeed)…",
    "Mesure avec l'outil officiel de Google (PageSpeed)…"), estado: "run" });
  // v3.48 (Gerard): las DOS estrategias en paralelo — móvil y ordenador.
  const [psi, psiD] = await Promise.all([
    medirPsi(d.finalUrl, "mobile"),
    medirPsi(d.finalUrl, "desktop"),
  ]);
  const captura: string | null = psi?.captura ?? psiD?.captura ?? null;
  const extraDesk = (p: PsiRes | null) =>
    p ? T6(` · ordenador ${p.perf}/100`, ` · ordinador ${p.perf}/100`, ` · desktop ${p.perf}/100`,
      ` · computer ${p.perf}/100`, ` · Computer ${p.perf}/100`, ` · ordinateur ${p.perf}/100`) : "";
  /* v3.54: nota de datos REALES de Chrome (CrUX) en el paso — medidos con
     visitas de verdad durante 28 días, o declarado si aún no hay. */
  const notaCrux = (p: PsiRes | null) => !p ? "" : p.crux
    ? ` · ${T6("datos reales de Chrome ✓", "dades reals de Chrome ✓", "real Chrome user data ✓", "dati reali di Chrome ✓", "echte Chrome-Nutzerdaten ✓", "données réelles Chrome ✓")}`
    : ` · ${T6("aún sin visitas medidas por Chrome — declarado", "encara sense visites mesurades per Chrome — declarat", "no Chrome-measured visits yet — declared", "ancora nessuna visita misurata da Chrome — dichiarato", "noch keine von Chrome gemessenen Besuche — deklariert", "pas encore de visites mesurées par Chrome — déclaré")}`;
  if (psi) {
    await onPaso({ id: "psi", label: T6("Medición de Google (PageSpeed Insights)", "Mesura de Google (PageSpeed Insights)", "Google measurement (PageSpeed Insights)", "Misurazione di Google (PageSpeed Insights)", "Google-Messung (PageSpeed Insights)", "Mesure Google (PageSpeed Insights)"), estado: psi.perf >= 90 ? "ok" : psi.perf >= 50 ? "aviso" : "fallo", detalle:
      `${T6("móvil", "mòbil", "mobile", "mobile", "Mobilgerät", "mobile")} ${psi.perf}/100` +
      extraDesk(psiD) +
      notaCrux(psi) +
      (psiConClave ? ` · ${T6("clave propia", "clau pròpia", "own key", "chiave propria", "eigener Schlüssel", "clé propre")} ✓` : "") });
    if (psi.perf < 50) H({ k: "psi_fallo", v: { perf: psi.perf, extraDesk: extraDesk(psiD), lcp: psi.lcp ?? T6("demasiado", "massa", "too long", "troppo", "zu lange", "trop longtemps") }, cat: "velocidad", sev: "fallo", titulo: `Google mide tu velocidad en ${psi.perf}/100 (móvil)${extraDesk(psiD)}`, detalle: `LCP ${psi.lcp ?? "—"} · TBT ${psi.tbt ?? "—"} · CLS ${psi.cls ?? "—"}`,
      queSignifica: `Para Google, tu web es lenta de verdad: el contenido principal tarda ${psi.lcp ?? "demasiado"} en aparecer. En móvil con datos, mucha gente no espera tanto.` });
    else if (psi.perf < 80) H({ k: "psi_aviso", v: { perf: psi.perf, extraDesk: extraDesk(psiD) }, cat: "velocidad", sev: "aviso", titulo: `Google mide tu velocidad en ${psi.perf}/100 (móvil)${extraDesk(psiD)}`, detalle: `LCP ${psi.lcp ?? "—"} · TBT ${psi.tbt ?? "—"} · CLS ${psi.cls ?? "—"}`,
      queSignifica: "No es un desastre, pero estás dejando puntos (y clientes impacientes) encima de la mesa. Las webs rápidas venden más: es de lo poco medido mil veces en internet." });
    else H({ k: "psi_ok", v: { perf: psi.perf, extraDesk: extraDesk(psiD) }, cat: "velocidad", sev: "ok", titulo: `Velocidad ejemplar: ${psi.perf}/100 según Google${extraDesk(psiD)}`, detalle: `LCP ${psi.lcp ?? "—"} · TBT ${psi.tbt ?? "—"} · CLS ${psi.cls ?? "—"}`,
      queSignifica: "Tu web carga como debe. Es un activo comercial, no un detalle técnico." });
    if (psi.seo < 90) H({ k: "psi_seo", v: { seo: psi.seo }, cat: "visibilidad", sev: "aviso", titulo: `Google puntúa tu SEO técnico en ${psi.seo}/100`, detalle: "",
      queSignifica: "Según la propia herramienta de Google hay deberes técnicos sin hacer. Justo lo que la radiografía detalla arriba." });

    /* v3.54: usuarios REALES de Chrome (CrUX, 28 días, percentil 75).
       La verdad más dura del informe: no es simulación, son visitas de
       verdad. El INP (reacción al tocar la web) solo se puede medir así.
       Si no hay datos: ya está declarado en el paso; no se inventa tarjeta. */
    const crux = psi.crux;
    if (crux) {
      const alcanceTxt = crux.alcance === "pagina"
        ? T6("esta página", "aquesta pàgina", "this page", "questa pagina", "diese Seite", "cette page")
        : T6("todo el dominio", "tot el domini", "the whole domain", "tutto il dominio", "die ganze Domain", "tout le domaine");
      const listaCrux = [
        crux.lcp ? `LCP ${(crux.lcp.p75 / 1000).toLocaleString("es-ES", { maximumFractionDigits: 1 })} s` : "",
        crux.inp ? `INP ${crux.inp.p75} ms` : "",
        crux.cls ? `CLS ${(crux.cls.p75 / 100).toLocaleString("es-ES", { maximumFractionDigits: 2 })}` : "",
      ].filter(Boolean).join(" · ");
      const cats = [crux.lcp?.cat, crux.inp?.cat, crux.cls?.cat];
      const peor = cats.includes("SLOW") ? "SLOW" : cats.includes("AVERAGE") ? "AVERAGE" : "FAST";
      if (peor === "SLOW") {
        H({ k: "crux_lento", v: { lista: listaCrux, alcance: alcanceTxt }, cat: "velocidad", sev: "fallo",
          titulo: `Los usuarios reales sufren tu web: ${listaCrux}`,
          detalle: `Datos de campo de Chrome (CrUX), percentil 75 de ${alcanceTxt}, últimos 28 días. No es simulación: son visitas reales.`,
          queSignifica: "Aquí no hay debate: gente de verdad, con su móvil, espera más de lo sano. El INP — el tiempo hasta que la web reacciona cuando la tocas — solo se puede medir así, con usuarios reales." });
      } else if (peor === "AVERAGE") {
        H({ k: "crux_justo", v: { lista: listaCrux, alcance: alcanceTxt }, cat: "velocidad", sev: "aviso",
          titulo: `Usuarios reales: ${listaCrux} (mejorable)`,
          detalle: `Datos de campo de Chrome (CrUX), percentil 75 de ${alcanceTxt}, últimos 28 días.`,
          queSignifica: "No es dramático, pero hay visitas reales que esperan de más. Con una web hecha a mano estos números suelen quedar en verde." });
      } else {
        H({ k: "crux_ok", v: { lista: listaCrux, alcance: alcanceTxt }, cat: "velocidad", sev: "ok",
          titulo: `Los usuarios reales la pasan bien: ${listaCrux}`,
          detalle: `Datos de campo de Chrome (CrUX), percentil 75 de ${alcanceTxt}, últimos 28 días. Visita real, no laboratorio.`,
          queSignifica: "Chrome lleva 28 días midiendo a tu gente y los números están en verde. Esto no se compra: se construye." });
      }
    }
  } else if (psiD) {
    // Medición parcial: solo respondió la simulación de ordenador. Se dice así.
    await onPaso({ id: "psi", label: T6("Medición de Google (PageSpeed Insights)", "Mesura de Google (PageSpeed Insights)", "Google measurement (PageSpeed Insights)", "Misurazione di Google (PageSpeed Insights)", "Google-Messung (PageSpeed Insights)", "Mesure Google (PageSpeed Insights)"), estado: psiD.perf >= 50 ? "aviso" : "fallo", detalle: T6(
      `solo ordenador ${psiD.perf}/100 · la simulación de móvil no ha llegado hoy`,
      `només ordinador ${psiD.perf}/100 · la simulació de mòbil no ha arribat avui`,
      `desktop only ${psiD.perf}/100 · the mobile simulation didn't arrive today`,
      `solo computer ${psiD.perf}/100 · la simulazione mobile non è arrivata oggi`,
      `nur Computer ${psiD.perf}/100 · die Mobilgerät-Simulation kam heute nicht an`,
      `ordinateur seul ${psiD.perf}/100 · la simulation mobile n'est pas arrivée aujourd'hui`) });
  } else {
    const detallePsi = psiUltimoFallo === "clave_rechazada" ? T6(
      "Google rechaza la clave propia (en Google Cloud quita la restricción «Sitios web»: el servidor no lleva referer) — declarado",
      "Google rebutja la clau pròpia (a Google Cloud treu la restricció «Llocs web»: el servidor no porta referrer) — declarat",
      "Google rejects the own key (in Google Cloud remove the “Websites” restriction: server calls carry no referer) — declared",
      "Google rifiuta la chiave propria (in Google Cloud togli la restrizione «Siti web»: il server non porta referer) — dichiarato",
      "Google lehnt den eigenen Schlüssel ab (in Google Cloud die „Websites“-Beschränkung entfernen: Server-Calls ohne Referer) — deklariert",
      "Google rejette la clé propre (dans Google Cloud retire la restriction « Sites web » : le serveur n'envoie pas de referer) — déclaré")
    : psiUltimoFallo === "red" ? T6(
      "Google no ha respondido (red o servicio) — se declara, no se finge",
      "Google no ha respost (xarxa o servei) — es declara, no s'aparenta",
      "Google did not answer (network or service) — declared, not faked",
      "Google non ha risposto (rete o servizio) — dichiarato, non simulato",
      "Google hat nicht geantwortet (Netz oder Dienst) — deklariert, nicht vorgetäuscht",
      "Google n'a pas répondu (réseau ou service) — déclaré, pas simulé")
    : T6(
      "cuota pública de hoy agotada — se declara, no se finge",
      "quota pública d'avui esgotada — es declara, no s'aparenta",
      "today's public quota exhausted — declared, not faked",
      "quota pubblica di oggi esaurita — dichiarato, non simulato",
      "heutiges öffentliches Kontingent erschöpft — deklariert, nicht vorgetäuscht",
      "quota public du jour épuisé — déclaré, pas simulé");
    await onPaso({ id: "psi", label: T6("Medición de Google (PageSpeed)", "Mesura de Google (PageSpeed)", "Google measurement (PageSpeed)", "Misurazione di Google (PageSpeed)", "Google-Messung (PageSpeed)", "Mesure Google (PageSpeed)"), estado: "aviso", detalle: detallePsi });
    H({ k: "psi_cuota", cat: "velocidad", sev: "aviso", titulo: "Hoy no hemos podido medir con el medidor oficial de Google",
      detalle: psiUltimoFallo === "clave_rechazada"
        ? "Hay una clave propia configurada, pero Google la rechaza (suele ser la restricción «Sitios web» de la clave: las llamadas del servidor no llevan referer). El resto del informe usa mediciones propias."
        : "La cuota diaria gratuita de PageSpeed está agotada en este momento. El resto del informe usa mediciones propias.",
      queSignifica: psiUltimoFallo === "clave_rechazada"
        ? "No es fallo tuyo ni de la web: es un ajuste de la clave en Google Cloud. Se arregla en un minuto quitando la restricción de aplicación y Google tarda unos 5 minutos en aplicarlo."
        : "No es fallo tuyo: es la limitación del servicio gratuito de Google. Vuelve a probar en unas horas y tendrás también su puntuación oficial." });
    // Heurística propia cuando PSI no está disponible
    const kb = d.bytes / 1024;
    if (kb > 500) H({ k: "kb_pesada", v: { kb: Math.round(kb) }, cat: "velocidad", sev: "aviso", titulo: `La portada pesa ${Math.round(kb)} KB solo de código`, detalle: "",
      queSignifica: "Mucho código para una página: suele venir de constructores que cargan todo aunque solo se enseñen dos frases. Se nota en móvil." });
  }

  // ── 10. Puntuación ──
  const scores = puntua(hallazgos);
  // Si PSI puntuó, la categoría velocidad se calibra con la nota de Google (media)
  if (psi) scores.velocidad = Math.round((scores.velocidad + psi.perf) / 2);
  // El global se recalcula tras la calibración de velocidad
  scores.global = Math.round(
    scores.velocidad * 0.25 + scores.visibilidad * 0.2 + scores.presenciaIA * 0.15 +
    scores.conversion * 0.2 + scores.seguridad * 0.12 + scores.correo * 0.08,
  );

  const ordenSev: Record<Sev, number> = { fallo: 0, aviso: 1, ok: 2 };
  hallazgos.sort((a, b) => ordenSev[a.sev] - ordenSev[b.sev]);

  /* ── Qué podemos hacer por ESTA web (v3.48, Gerard) ─────────────────
     El informe acababa en la lista de fallos y Gerard tenía razón: falta
     decir cómo se le soluciona. Lista DETERMINISTA — sale de las claves de
     hallazgos medidos, nada la inventa la IA, nada habla de precios
     (para eso está la calculadora, y para hablar, el WhatsApp). */
  const hubo = (...ks: string[]) => ks.some((k) => clavesUsadas.has(k));
  const servicios: { de: string; a: string }[] = [];
  if (hubo("psi_fallo", "psi_aviso", "kb_pesada", "ttfb_fallo", "ttfb_aviso", "desc_saltos", "sin_compresion", "cache_cero", "crux_lento", "crux_justo")) servicios.push({
    de: T6("la web tarda más de lo que el cliente espera hoy", "el web triga més del que el client espera avui", "the website is slower than visitors expect today", "il sito è più lento di quanto il cliente si aspetti oggi", "die Website ist heute langsamer, als Besucher erwarten", "le site est plus lent que ce que le client attend aujourd'hui"),
    a: T6("una web rápida de verdad, a medida, con la mejora medida delante de ti con la herramienta oficial de Google", "un web ràpid de veritat, a mida, amb la millora mesurada davant teu amb l'eina oficial de Google", "a genuinely fast custom website, with the improvement measured in front of you using Google's official tool", "un sito veloce davvero, su misura, con il miglioramento misurato davanti a te con lo strumento ufficiale di Google", "eine wirklich schnelle, maßgefertigte Website, deren Verbesserung mit Googles offiziellem Werkzeug vor dir gemessen wird", "un site vraiment rapide, sur mesure, avec l'amélioration mesurée devant toi avec l'outil officiel de Google"),
  });
  if (hubo("noindex", "robots_bloquea", "sin_title", "sin_desc", "sin_h1", "h1_suave", "multi_h1", "pocas_palabras", "imgs_alt", "title_largo", "title_corto", "desc_len", "psi_seo", "sin_robots", "sin_sitemap", "lang_no")) servicios.push({
    de: T6("Google no acaba de entender qué haces ni dónde estás", "Google no acaba d'entendre què fas ni on ets", "Google doesn't quite understand what you do or where you are", "Google non capisce bene cosa fai né dove sei", "Google versteht nicht ganz, was du tust und wo du bist", "Google ne comprend pas bien ce que tu fais ni où tu es"),
    a: T6("estructura y textos bien puestos, pensados para que te encuentren en tu zona (SEO local hecho a mano)", "estructura i textos ben posats, pensats perquè et trobin a la teva zona (SEO local fet a mà)", "structure and copy done right, made to get you found in your area (handcrafted local SEO)", "struttura e testi messi bene, pensati per farti trovare nella tua zona (SEO locale fatto a mano)", "Struktur und Texte sauber gemacht, damit man dich in deiner Gegend findet (handgemachtes lokales SEO)", "structure et textes bien faits, pensés pour qu'on te trouve dans ta zone (SEO local fait main)"),
  });
  if (hubo("negocio_cero", "negocio_aviso", "sin_llms")) servicios.push({
    de: T6("las IA no te conocen y no pueden recomendarte con seguridad", "les IA no et coneixen i no et poden recomanar amb seguretat", "AI assistants don't know you and can't recommend you with confidence", "le IA non ti conoscono e non possono consigliarti con sicurezza", "KIs kennen dich nicht und können dich nicht sicher empfehlen", "les IA ne te connaissent pas et ne peuvent pas te recommander en confiance"),
    a: T6("datos de negocio estructurados y cimientos GEO para que ChatGPT y compañía sepan quién eres", "dades de negoci estructurades i fonaments GEO perquè ChatGPT i companyia sàpiguen qui ets", "structured business data and GEO foundations so ChatGPT & co. know who you are", "dati strutturati dell'attività e fondamenta GEO perché ChatGPT e compagnia sappiano chi sei", "strukturierte Unternehmensdaten und GEO-Grundlagen, damit ChatGPT & Co. wissen, wer du bist", "données structurées de l'entreprise et bases GEO pour que ChatGPT et cie sachent qui tu es"),
  });
  if (hubo("og_sin_foto", "og_parcial", "social_generico", "interna_404", "externa_rota", "variantes_fallo", "rescate_variante")) servicios.push({
    de: T6("detalles que deslucen una web por lo demás montada: tarjeta al compartir, enlaces, direcciones",
      "detalls que deslluïxen un web per la resta muntat: targeta en compartir, enllaços, adreces",
      "details that dull an otherwise built site: share card, links, addresses",
      "dettagli che sminuiscono un sito per il resto montato: card di condivisione, link, indirizzi",
      "Details, die eine sonst solide Website trüben: Teilen-Karte, Links, Adressen",
      "des détails qui ternissent un site par ailleurs monté : carte de partage, liens, adresses"),
    a: T6("los remates a mano: tarjeta con foto y frase al compartir, enlaces que llevan donde prometen y una sola dirección oficial",
      "els remats a mà: targeta amb foto i frase en compartir, enllaços que porten on prometen i una sola adreça oficial",
      "the handmade finishing touches: a share card with photo and tagline, links that lead where they promise and one single official address",
      "i ritocchi fatti a mano: card con foto e frase alla condivisione, link che portano dove promettono e un solo indirizzo ufficiale",
      "die handgemachten Feinschliffe: Teilen-Karte mit Foto und Spruch, Links die halten was sie versprechen und eine einzige offizielle Adresse",
      "les finitions à la main : carte de partage avec photo et phrase, liens qui mènent où ils promettent et une seule adresse officielle"),
  });
  if (hubo("tel_no", "tel_sub", "sin_vias", "vias_sub", "sin_wa", "no_propone")) servicios.push({
    de: T6("al cliente que quiere contactar le falta puerta", "al client que vol contactar li falta porta", "the customer who wants to reach you lacks a door", "al cliente che vuole contattarti manca una porta", "dem Kunden, der Kontakt will, fehlt eine Tür", "le client qui veut te contacter n'a pas de porte"),
    a: T6("teléfono que llama de un toque, formulario que llega y WhatsApp directo, a la vista en la portada", "telèfon que truca amb un toc, formulari que arriba i WhatsApp directe, a la vista a la portada", "a phone number that calls in one tap, a form that actually arrives and direct WhatsApp — visible on the homepage", "telefono che chiama con un tocco, modulo che arriva e WhatsApp diretto, ben visibili in home", "Telefon mit Ein-Tipp-Anruf, Formular das ankommt und direktes WhatsApp — sichtbar auf der Startseite", "un téléphone qui appelle d'un geste, un formulaire qui arrive et WhatsApp direct, visibles dès l'accueil"),
  });
  if (tec.chatbots.length === 0) servicios.push({
    de: T6("cuando tú no estás, la web no atiende a nadie", "quan tu no hi ets, el web no atén ningú", "when you're not around, the website serves nobody", "quando non ci sei, il sito non assiste nessuno", "wenn du nicht da bist, bedient die Website niemanden", "quand tu n'es pas là, le site ne sert personne"),
    a: T6("chat o IA a medida (como Aurora, la de esta web): atiende 24/7, informa bien y te entrega el contacto", "xat o IA a mida (com l'Aurora, la d'aquest web): atén 24/7, informa bé i et lliura el contacte", "a custom chat or AI (like Aurora on this very site): serves 24/7, informs properly and hands you the contact", "chat o IA su misura (come Aurora, su questo sito): assiste 24/7, informa bene e ti consegna il contatto", "Chat oder maßgeschneiderte KI (wie Aurora auf dieser Website): hilft 24/7, informiert richtig und liefert dir den Kontakt", "chat ou IA sur mesure (comme Aurora, sur ce site) : sert 24/7, informe bien et te transmet le contact"),
  });
  if (tec.jsDependiente) servicios.push({
    de: T6("la página llega vacía y depende del móvil del cliente para pintarse", "la pàgina arriba buida i depèn del mòbil del client per pintar-se", "the page arrives empty and relies on the visitor's phone to render", "la pagina arriva vuota e dipende dal telefono del cliente per disegnarsi", "die Seite kommt leer an und braucht das Handy des Besuchers zum Rendern", "la page arrive vide et dépend du téléphone du client pour s'afficher"),
    a: T6("una web que llega entera al instante: más rápida, y legible para Google y para el cliente", "un web que arriba sencer a l'instant: més ràpid, i llegible per a Google i per al client", "a website that arrives whole instantly: faster, and readable for Google and the customer alike", "un sito che arriva intero all'istante: più veloce, leggibile per Google e per il cliente", "eine Website, die sofort vollständig ankommt: schneller und lesbar für Google und Kunden", "un site qui arrive entier instantanément : plus rapide, lisible pour Google et pour le client"),
  });
  if (hubo("cab_fallo", "cert_caducado", "cert_pronto", "sin_https", "git_exp", "version_anuncia", "server_anuncia", "wpjson", "sin_caa", "osint_zona_abierta")) servicios.push({
    de: T6("detalles de seguridad que restan confianza (y alguno es un riesgo real)", "detalls de seguretat que resten confiança (i algun és un risc real)", "security details that erode trust (and one or two are a real risk)", "dettagli di sicurezza che tolgono fiducia (e qualcuno è un rischio vero)", "Sicherheitsdetails, die Vertrauen kosten (und manche ein echtes Risiko sind)", "des détails de sécurité qui minent la confiance (et certains sont un vrai risque)"),
    a: T6("el blindaje básico bien hecho: certificado, cabeceras y sin anunciar versiones", "el blindatge bàsic ben fet: certificat, capçaleres i sense anunciar versions", "basic shielding done properly: certificate, headers and no version announcements", "la blindatura di base fatta bene: certificato, header e niente versioni annunciate", "die Basis-Abschirmung richtig gemacht: Zertifikat, Header und keine Versionsansagen", "le blindage de base bien fait : certificat, en-têtes et sans annoncer les versions"),
  });
  if (hubo("sin_spf", "sin_dmarc", "sin_mx", "dkim_no")) servicios.push({
    de: T6("tus correos pueden caer en spam o cualquiera puede suplantar tu nombre", "els teus correus poden caure al spam o qualsevol pot suplantar el teu nom", "your emails can land in spam, or anyone can impersonate your name", "le tue email possono finire nello spam o chiunque può impersonarti", "deine Mails können im Spam landen oder jeder kann deinen Namen vortäuschen", "tes e-mails peuvent finir en spam ou n'importe qui peut usurper ton nom"),
    a: T6("correo ordenado (SPF + DMARC): que llegue y que nadie se haga pasar por ti", "correu ordenat (SPF + DMARC): que arribi i que ningú es faci passar per tu", "email set up properly (SPF + DMARC): so it arrives and nobody impersonates you", "posta sistemata (SPF + DMARC): che arrivi e che nessuno si finga te", "E-Mail sauber eingerichtet (SPF + DMARC): damit sie ankommt und niemand dich vortäuscht", "e-mail bien configuré (SPF + DMARC) : qu'il arrive et que personne ne se fasse passer pour toi"),
  });
  if (servicios.length === 0) servicios.push({
    de: T6("todo lo medido hoy está sano", "tot el mesurat avui està sa", "everything measured today is healthy", "tutto ciò che è stato misurato oggi è sano", "alles heute Gemessene ist gesund", "tout ce qui a été mesuré aujourd'hui est sain"),
    a: T6("mantenerlo así: revisión periódica, copias de seguridad y contenido que traiga clientes", "mantenir-ho així: revisió periòdica, còpies de seguretat i contingut que porti clients", "keeping it that way: periodic reviews, backups and content that brings in customers", "mantenerlo così: revisioni periodiche, backup e contenuti che portano clienti", "so bleiben: regelmäßige Prüfung, Backups und Inhalte, die Kunden bringen", "le garder ainsi : révisions régulières, sauvegardes et contenu qui attire des clients"),
  });

  return {
    url: u0.toString(),
    finalUrl: d.finalUrl,
    dominio,
    fecha: new Date().toISOString(),
    durMs: Date.now() - t0,
    scores,
    hallazgos,
    rescate,
    osint: huella,
    psi,
    psiDesktop: psiD,
    vision: null,
    servicios,
    metricas: {
      ttfbMs: d.ttfbMs,
      ttfbMuestras: d.ttfbMuestras,
      pesoKb: Math.round(d.bytes / 1024),
      recursosAprox: s.recursos,
      palabras: s.palabras,
      generator: s.generator ?? undefined,
    },
    tls: cert,
    tecnica: tec,
    correo,
    registroDominio: dominioInfo,
    captura,
    ia: null,
  };
}

/* ─────────────────────── relato determinista (plan B sin IA) ─────────── */

export function relatoDeterminista(inf: Informe, ctx?: ContextoTest | null, lang: Lang = "es"): NonNullable<Informe["ia"]> {
  const nFallos = inf.hallazgos.filter((h) => h.sev === "fallo").length;
  const nAvisos = inf.hallazgos.filter((h) => h.sev === "aviso").length;
  const nota = inf.scores.global;
  const T6 = (es: string, ca: string, en: string, it: string, de: string, fr: string) =>
    tr(lang, es, ca, en, it, de, fr);
  const tono =
    nota >= 85 ? T6(
      "Tu web está en buena forma: de las que no se ven todos los días.",
      "El teu web està en bona forma: dels que no es veuen cada dia.",
      "Your website is in great shape — the kind you don't see every day.",
      "Il tuo sito è in ottima forma: di quelli che non si vedono tutti i giorni.",
      "Deine Website ist in großartiger Form — so etwas sieht man nicht jeden Tag.",
      "Ton site est en très bonne forme — le genre qu'on ne voit pas tous les jours.")
    : nota >= 65 ? T6(
      "Tu web tiene base, pero se está dejando clientes por detalles concretos.",
      "El teu web té base, però està deixant escapar clients per detalls concrets.",
      "Your website has a foundation, but it's losing customers over specific details.",
      "Il tuo sito ha una base, ma sta perdendo clienti per dettagli concreti.",
      "Deine Website hat Substanz, verliert aber an konkreten Details Kunden.",
      "Ton site a des bases, mais il perd des clients sur des détails précis.")
    : nota >= 40 ? T6(
      "Tu web está frenando al negocio: hay fallos que cuestan clientes cada semana.",
      "El teu web està frenant el negoci: hi ha errors que costen clients cada setmana.",
      "Your website is holding the business back: there are flaws costing you customers every week.",
      "Il tuo sito sta frenando l'attività: ci sono errori che ti costano clienti ogni settimana.",
      "Deine Website bremst den Betrieb: es gibt Fehler, die dich jede Woche Kunden kosten.",
      "Ton site freine ton commerce : des défauts te coûtent des clients chaque semaine.")
    : T6(
      "Tu web necesita atención urgente: a día de hoy está cerrando puertas en vez de abrirlas.",
      "El teu web necessita atenció urgent: avui dia està tancant portes en lloc d'obrir-les.",
      "Your website needs urgent attention: today it is closing doors instead of opening them.",
      "Il tuo sito ha bisogno di attenzione urgente: oggi sta chiudendo porte invece di aprirle.",
      "Deine Website braucht dringend Aufmerksamkeit: heute schließt sie Türen, statt sie zu öffnen.",
      "Ton site a besoin d'une attention urgente : aujourd'hui, il ferme des portes au lieu d'en ouvrir.");

  const resumen = `${tono} ${T6(
    `Hemos medido tu web: fallos importantes → ${nFallos} · puntos a mejorar → ${nAvisos}. Abajo los tienes todos explicados en plata, ordenados por lo que más te conviene arreglar primero.`,
    `Hem mesurat el teu web: errors importants → ${nFallos} · punts a millorar → ${nAvisos}. A sota els tens tots explicats en plata, ordenats pel que més et convé arreglar primer.`,
    `We measured your website: important flaws → ${nFallos} · points to improve → ${nAvisos}. Below you have them all explained in plain language, ordered by what's worth fixing first.`,
    `Abbiamo misurato il tuo sito: errori importanti → ${nFallos} · punti da migliorare → ${nAvisos}. Qui sotto li trovi tutti spiegati in parole semplici, ordinati per ciò che conviene sistemare prima.`,
    `Wir haben deine Website gemessen: wichtige Fehler → ${nFallos} · Verbesserungspunkte → ${nAvisos}. Unten findest du alle in klaren Worten erklärt, geordnet danach, was sich zuerst zu beheben lohnt.`,
    `Nous avons mesuré ton site : défauts importants → ${nFallos} · points à améliorer → ${nAvisos}. Ci-dessous, tout est expliqué en langage clair, dans l'ordre de ce qu'il vaut mieux corriger d'abord.`)}`;

  const secciones = (Object.keys(CAT_LABEL) as CatKey[]).map((cat) => {
    const hs = inf.hallazgos.filter((h) => h.cat === cat);
    const peor = hs.find((h) => h.sev === "fallo") ?? hs.find((h) => h.sev === "aviso");
    const bien = hs.filter((h) => h.sev === "ok").length;
    const pend = hs.filter((h) => h.sev !== "ok").length;
    return {
      cat,
      texto: peor
        ? T6(
          `Pendientes: ${pend}${bien ? ` · bien: ${bien}` : ""}. Lo prioritario: ${peor.titulo}. ${peor.queSignifica}`,
          `Pendents: ${pend}${bien ? ` · bé: ${bien}` : ""}. El prioritari: ${peor.titulo}. ${peor.queSignifica}`,
          `Pending: ${pend}${bien ? ` · doing well: ${bien}` : ""}. The priority: ${peor.titulo}. ${peor.queSignifica}`,
          `In sospeso: ${pend}${bien ? ` · a posto: ${bien}` : ""}. La priorità: ${peor.titulo}. ${peor.queSignifica}`,
          `Offen: ${pend}${bien ? ` · in Ordnung: ${bien}` : ""}. Priorität: ${peor.titulo}. ${peor.queSignifica}`,
          `En attente : ${pend}${bien ? ` · en règle : ${bien}` : ""}. La priorité : ${peor.titulo}. ${peor.queSignifica}`)
        : T6(
          `Todo en orden: las verificaciones de esta parte están superadas y no hay nada que corregir. Esto ya es un activo para el negocio.`,
          `Tot en ordre: les verificacions d'aquesta part estan superades i no hi ha res a corregir. Això ja és un actiu per al negoci.`,
          `All in order: the checks in this area pass and there is nothing to fix. This is already an asset for the business.`,
          `Tutto in ordine: le verifiche di questa parte sono superate e non c'è nulla da correggere. È già un vantaggio per l'attività.`,
          `Alles in Ordnung: die Prüfungen in diesem Bereich sind bestanden und es gibt nichts zu korrigieren. Das ist bereits ein Plus für den Betrieb.`,
          `Tout est en règle : les vérifications de cette partie passent et il n'y a rien à corriger. C'est déjà un atout pour le commerce.`),
    };
  });

  const plan = inf.hallazgos
    .filter((h) => h.sev !== "ok")
    .slice(0, 3)
    .map((h, i) => `${i + 1}. ${h.titulo} — ${h.queSignifica}`);
  if (plan.length === 0) plan.push(T6(
    "No hay nada urgente: mantén la web al día y cuida el contenido. El siguiente nivel es traer más visitas, no arreglar nada.",
    "No hi ha res d'urgent: mantén el web al dia i cuida-ne el contingut. El següent nivell és portar-hi més visites, no arreglar res.",
    "Nothing urgent: keep the site up to date and care for the content. The next level is bringing more visits, not fixing anything.",
    "Niente di urgente: tieni il sito aggiornato e cura i contenuti. Il prossimo livello è portare più visite, non sistemare nulla.",
    "Nichts Dringendes: halte die Website aktuell und pflege die Inhalte. Die nächste Stufe ist, mehr Besucher zu holen — nichts zu reparieren.",
    "Rien d'urgent : garde le site à jour et soigne le contenu. Le niveau suivant, c'est d'attirer plus de visites, pas de réparer quoi que ce soit."));

  let conjunto: string | undefined;
  if (ctx) {
    conjunto =
      T6(
        `${ctx.nombre}, dos miradas sobre lo mismo: en el test has respondido como alguien que «${ctx.plata}» (${ctx.notaTest}/100), y los datos medidos de ${inf.dominio} marcan ${inf.scores.global}/100. `,
        `${ctx.nombre}, dues mirades sobre el mateix: al test has respost com algú que «${ctx.plata}» (${ctx.notaTest}/100), i les dades mesurades de ${inf.dominio} marquen ${inf.scores.global}/100. `,
        `${ctx.nombre}, two views of the same thing: in the test you answered like someone who «${ctx.plata}» (${ctx.notaTest}/100), and the measured data from ${inf.dominio} reads ${inf.scores.global}/100. `,
        `${ctx.nombre}, due sguardi sulla stessa cosa: nel test hai risposto come chi «${ctx.plata}» (${ctx.notaTest}/100), e i dati misurati di ${inf.dominio} segnano ${inf.scores.global}/100. `,
        `${ctx.nombre}, zwei Blicke auf dasselbe: im Test hast du geantwortet wie jemand, der «${ctx.plata}» (${ctx.notaTest}/100), und die gemessenen Daten von ${inf.dominio} zeigen ${inf.scores.global}/100. `,
        `${ctx.nombre}, deux regards sur la même chose : au test, tu as répondu comme quelqu'un qui «${ctx.plata}» (${ctx.notaTest}/100), et les données mesurées de ${inf.dominio} affichent ${inf.scores.global}/100. `) +
      (inf.scores.global < 60 && ctx.notaTest < 60
        ? T6(
          "Test y medición cuentan la misma historia: la web hoy está frenando al negocio. Arreglarlo no es estética: es dejar de perder clientes que ya te estaban buscando.",
          "Test i mesura expliquen la mateixa història: el web avui està frenant el negoci. Arreglar-ho no és estètica: és deixar de perdre clients que ja t'estaven cercant.",
          "Test and measurement tell the same story: the website is holding the business back today. Fixing it isn't about looks — it's about no longer losing customers who were already looking for you.",
          "Test e misurazioni raccontano la stessa storia: il sito oggi frena l'attività. Sistemarlo non è estetica: è smettere di perdere clienti che già ti stavano cercando.",
          "Test und Messung erzählen dieselbe Geschichte: die Website bremst den Betrieb heute. Das zu beheben ist keine Ästhetik — es heißt, keine Kunden mehr zu verlieren, die dich schon gesucht haben.",
          "Test et mesures racontent la même histoire : le site freine le commerce aujourd'hui. Y remédier n'est pas une question d'esthétique : c'est cesser de perdre des clients qui te cherchaient déjà.")
        : inf.scores.global >= 80 && ctx.notaTest >= 70
          ? T6(
            "Las dos cosas se confirman mutuamente: la base está bien y se nota en tus respuestas. Lo que queda es afinar detalles y empezar a jugar la liga de arriba (GEO, sistemas que trabajen solos).",
            "Les dues coses es confirmen mútuament: la base està bé i es nota en les teves respostes. El que queda és afinar detalls i començar a jugar la lliga de dalt (GEO, sistemes que treballin sols).",
            "The two confirm each other: the foundation is solid and it shows in your answers. What's left is fine-tuning details and starting to play in the top league (GEO, systems that work on their own).",
            "Le due cose si confermano a vicenda: la base è buona e si vede dalle tue risposte. Ciò che resta è rifinire i dettagli e iniziare a giocare nella lega superiore (GEO, sistemi che lavorano da soli).",
            "Beides bestätigt sich gegenseitig: die Basis stimmt und man merkt es an deinen Antworten. Was bleibt, ist Feinschliff und der Einstieg in die obere Liga (GEO, Systeme, die allein arbeiten).",
            "Les deux se confirment mutuellement : la base est bonne et ça se voit dans tes réponses. Ce qui reste, c'est d'affiner les détails et de commencer à jouer dans la cour des grands (GEO, systèmes qui travaillent seuls).")
          : T6(
            "Hay una diferencia interesante: lo que sientes y lo que los datos dicen no son lo mismo. Eso es justo lo útil de medir — decide con números, no con la sensación que deja una web vista mil veces.",
            "Hi ha una diferència interessant: el que sents i el que diuen les dades no són el mateix. Això és just el que té d'útil mesurar — decideix amb xifres, no amb la sensació que deixa un web vist mil cops.",
            "There's an interesting gap: what you feel and what the data says are not the same. That's exactly the point of measuring — decide with numbers, not with the impression left by a website seen a thousand times.",
            "C'è una differenza interessante: ciò che senti e ciò che dicono i dati non sono la stessa cosa. È proprio questa l'utilità di misurare — decidi con i numeri, non con la sensazione che lascia un sito visto mille volte.",
            "Da gibt es einen interessanten Unterschied: was du fühlst und was die Daten sagen, ist nicht dasselbe. Genau das ist der Nutzen des Messens — entscheide mit Zahlen, nicht mit dem Eindruck einer tausendmal gesehenen Website.",
            "Il y a un écart intéressant : ce que tu ressens et ce que disent les données ne sont pas la même chose. C'est exactement l'intérêt de mesurer — décide avec des chiffres, pas avec l'impression que laisse un site vu mille fois.")) +
      /* v3.59: sus respuestas libres, citadas literalmente — el plan B de la
         IA también escucha lo que el cliente contó con sus palabras. */
      (ctx.propiasPalabras && ctx.propiasPalabras.length
        ? " " + T6(
          `Y esto lo has escrito tú, con tus palabras: ${ctx.propiasPalabras.slice(0, 2).map((p) => `«${p.slice(0, 110)}»`).join(" · ")}. Cuenta en el plan, claro que cuenta.`,
          `I això ho has escrit tu, amb les teves paraules: ${ctx.propiasPalabras.slice(0, 2).map((p) => `«${p.slice(0, 110)}»`).join(" · ")}. Compta en el pla, és clar que compta.`,
          `And you wrote this down in your own words: ${ctx.propiasPalabras.slice(0, 2).map((p) => `«${p.slice(0, 110)}»`).join(" · ")}. It matters to the plan, of course it matters.`,
          `E questo l'hai scritto tu, con parole tue: ${ctx.propiasPalabras.slice(0, 2).map((p) => `«${p.slice(0, 110)}»`).join(" · ")}. Conta nel piano, eccome se conta.`,
          `Und das hast du mit deinen eigenen Worten geschrieben: ${ctx.propiasPalabras.slice(0, 2).map((p) => `«${p.slice(0, 110)}»`).join(" · ")}. Das zählt im Plan, und wie es zählt.`,
          `Et ça, tu l'as écrit avec tes mots : ${ctx.propiasPalabras.slice(0, 2).map((p) => `«${p.slice(0, 110)}»`).join(" · ")}. Ça compte dans le plan, évidemment que ça compte.`)
        : "");
  }

  return { resumen, secciones, plan, ...(conjunto ? { conjunto } : {}) };
}
