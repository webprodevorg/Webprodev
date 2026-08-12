// ══ /api/audit — La radiografía: exhaustiva, con tool calling ═══════════
// Flujo (stream SSE para que el cliente vea el trabajo en directo):
//   1. Batería determinista (lib/audit.ts): medición real, paso a paso.
//   2. Aurora-analista (NIM ultra): recibe la evidencia y puede PEDIR más
//      datos con herramientas (leer subpáginas, probar rutas del dominio) —
//      tool calling real, máx. 2 rondas — y redacta el informe en idioma
//      de negocio. Si no hay clave o el modelo falla, el relato
//      determinista (igual de honesto) toma el relevo.
// Lo que no se puede medir se declara "no verificable". Nunca se inventa.
import { NextRequest } from "next/server";
import {
  ejecutarBateria, normalizaUrl, relatoDeterminista,
  type ContextoTest, type Informe, type Paso,
} from "@/lib/audit";
import { analizaCaptura } from "@/lib/vision";
import { NIM_MODEL_ULTRA, nimChat, nimKey, type NimTool } from "@/lib/nim";
import { LANGS, tr, type Lang } from "@/lib/i18n";

/* v3.22: la radiografía habla el idioma del visitante. Los textos del
   informe (resumen, secciones, plan, conjunto) y los pasos en vivo viajan
   en su idioma; las CLAVES del JSON y los valores de "cat" no se traducen. */
const REDACTA_EN: Record<Lang, string> = {
  es: "Escribe TODOS los textos del JSON en castellano.",
  ca: "Escriu TOTS els textos del JSON en català natural (sense calcs del castellà).",
  en: "Write ALL JSON text fields in natural English (no word-for-word calques from Spanish).",
  it: "Scrivi TUTTI i testi del JSON in italiano naturale (senza calchi dallo spagnolo).",
  de: "Schreibe ALLE Textfelder des JSON in natürlichem Deutsch (keine wörtlichen Übertragungen aus dem Spanischen).",
  fr: "Écris TOUS les textes du JSON en français naturel (sans calques littéraux de l'espagnol).",
};

export const dynamic = "force-dynamic";
// v3.37: 300 s. La síntesis con Nemotron Ultra (thinking 16K, salida 16K,
// a petición explícita de Gerard) se medió real el 7-ago-2026: ~55 s con
// evidencia mínima → con evidencia completa y herramientas puede superar los
// 60 s con holgura. 300 s es el techo de Vercel con Fluid Compute (plan
// Hobby incluido; Gerard: Fluid viene activo por defecto en proyectos
// actuales — si el deploy protesta por maxDuration, actívalo en Settings).
// Si aun así no llega, el relato determinista cubre la bajada.
export const maxDuration = 300;

const RL_LIMIT = 4;
const RL_WINDOW = 10 * 60 * 1000;
const rlBucket = new Map<string, { n: number; reset: number }>();

function rateLimit(req: NextRequest): { ok: boolean; retryAfter: number } {
  const ip = (
    req.headers.get("x-forwarded-for")?.split(",")[0] ??
    req.headers.get("x-real-ip") ?? "anon"
  ).trim();
  const now = Date.now();
  const e = rlBucket.get(ip);
  if (rlBucket.size > 10_000) rlBucket.clear();
  if (e && now < e.reset) {
    if (e.n >= RL_LIMIT) return { ok: false, retryAfter: Math.ceil((e.reset - now) / 1000) };
    e.n += 1;
    return { ok: true, retryAfter: 0 };
  }
  rlBucket.set(ip, { n: 1, reset: now + RL_WINDOW });
  return { ok: true, retryAfter: 0 };
}

/* ── Herramientas del analista (tool calling) ──
   leer_pagina / probar_ruta: dentro del dominio auditado.
   buscar_web: OSINT público vía DuckDuckGo Lite (sin clave): la IA puede
   contrastar UNA sospecha concreta (directorios, CMS/CVE públicos, presencia
   de la marca). Lo que se afirme debe seguir saliendo de las mediciones. */
const TOOLS: NimTool[] = [
  {
    type: "function",
    function: {
      name: "buscar_web",
      description:
        "Busca en la web pública (DuckDuckGo) y devuelve hasta 5 resultados (título, URL, fragmento). Úsala COMO MUCHO una vez, solo para una sospecha concreta: p.ej. presencia del negocio en directorios/mapas, versión de CMS con CVE públicos conocidos, o cómo se presenta la marca fuera de su web.",
      parameters: {
        type: "object",
        properties: {
          consulta: { type: "string", description: "Búsqueda concreta, p.ej. \"midominio.com\" reseñas, o \"WordPress 6.4\" CVE" },
        },
        required: ["consulta"],
        additionalProperties: false,
      },
    },
  },
  {
    type: "function",
    function: {
      name: "leer_pagina",
      description:
        "Lee una página del MISMO dominio auditado (p.ej. /contacto, /servicios) y devuelve su título y su texto visible resumido. Úsala para comprobar sospechas: si el contacto está en otra página, si hay horarios, qué servicios declara…",
      parameters: {
        type: "object",
        properties: {
          ruta: { type: "string", description: "Ruta dentro del dominio, p.ej. \"/contacto\"" },
        },
        required: ["ruta"],
        additionalProperties: false,
      },
    },
  },
  {
    type: "function",
    function: {
      name: "probar_ruta",
      description:
        "Comprueba el estado HTTP de una ruta concreta del dominio auditado (útil para comprobaciones puntuales: /blog, /reservas, /aviso-legal…).",
      parameters: {
        type: "object",
        properties: { ruta: { type: "string", description: "Ruta, p.ej. \"/blog\"" } },
        required: ["ruta"],
        additionalProperties: false,
      },
    },
  },
];

/** OSINT público sin clave: DuckDuckGo Lite (HTML estático). */
async function buscarWeb(consulta: string): Promise<string> {
  const q = consulta.slice(0, 120);
  try {
    const r = await fetch(`https://lite.duckduckgo.com/lite/?q=${encodeURIComponent(q)}`, {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; RadiografiaWebProDev/1.0)" },
      signal: AbortSignal.timeout(9000),
      cache: "no-store",
    });
    if (!r.ok) return `ERROR: buscador no disponible ahora (HTTP ${r.status}). No inventes el dato.`;
    const html = await r.text();
    const out: string[] = [];
    const re = /<a[^>]+class="result-link"[^>]+href="([^"]+)"[^>]*>([\s\S]{0,200}?)<\/a>/gi;
    let m: RegExpExecArray | null;
    while ((m = re.exec(html)) !== null && out.length < 5) {
      const titulo = m[2].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
      const url = m[1].replace(/^\/l\/\?kh=-1&uddg=/, "");
      out.push(`· ${titulo} — ${decodeURIComponent(url).slice(0, 140)}`);
    }
    if (out.length === 0) return "Sin resultados claros para esa búsqueda. Decláralo, no lo inventes.";
    return out.join("\n");
  } catch {
    return "ERROR: búsqueda no disponible (timeout/red). No inventes el dato.";
  }
}

/* ── v3.40 — capa scraper para la lectura del analista (Gerard:
   «incorporar un scraper para tener más info», con su tabla comparativa).
   Jerarquía honesta; todo opcional y con caída limpia al fetch de siempre:
     1) FIRECRAWL_API_KEY → render JS real, markdown limpio (pago tras créditos).
     2) r.jina.ai → GRATIS sin key (cuota pública ~20 rpm por IP; con
        JINA_API_KEY gratuita, mucho más). Devuelve markdown razonable.
     3) fetch directo — el que nunca falla aunque las capas se tuerzan.
   SCRAPER_OFF=1 apaga las capas 1-2. Nada de esto reemplaza la batería:
   la medición real (pesos, headers, TLS, DNS…) sigue saliendo del fetch
   propio; la capa solo alimenta la CURIOSIDAD de la IA con más contexto. ── */
async function leerConScraper(urlAbs: string): Promise<string | null> {
  if (process.env.SCRAPER_OFF === "1") return null;
  const fc = process.env.FIRECRAWL_API_KEY;
  if (fc) {
    try {
      const r = await fetch("https://api.firecrawl.dev/v1/scrape", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${fc}` },
        body: JSON.stringify({ url: urlAbs, formats: ["markdown"], onlyMainContent: true }),
        signal: AbortSignal.timeout(20_000),
        cache: "no-store",
      });
      if (r.ok) {
        const j = await r.json();
        const md = j?.data?.markdown;
        if (typeof md === "string" && md.trim().length > 40) {
          const titulo = String(j?.data?.metadata?.title ?? "(sin título)").slice(0, 120);
          return `[vía Firecrawl — render JS real] «${titulo}»\n${md.slice(0, 2500)}`;
        }
      }
      // falla Firecrawl (red/cuota) → seguimos bajando capas
    } catch { /* cae a Jina/fetch */ }
  }
  try {
    const jinaKey = process.env.JINA_API_KEY;
    const r = await fetch(`https://r.jina.ai/${urlAbs}`, {
      headers: {
        "User-Agent": "RadiografiaWebProDev/1.0 (+https://webprodev.eu/analiza)",
        ...(jinaKey ? { Authorization: `Bearer ${jinaKey}` } : {}),
        Accept: "text/markdown, text/plain, */*",
      },
      signal: AbortSignal.timeout(12_000),
      cache: "no-store",
    });
    if (r.ok) {
      const md = await r.text();
      if (md.trim().length > 40) {
        return `[vía Jina Reader — markdown limpio]\n${md.slice(0, 2500)}`;
      }
    }
    // 429/5xx: la cuota pública compartida va saturada → cae al fetch directo
  } catch { /* cae al fetch directo */ }
  return null;
}

async function ejecutarHerramienta(
  nombre: string, args: { ruta?: string; consulta?: string }, origen: string,
): Promise<string> {
  if (nombre === "buscar_web") return buscarWeb(String(args.consulta ?? ""));
  const ruta = String(args.ruta ?? "");
  if (!ruta.startsWith("/") || ruta.startsWith("//") || ruta.length > 120) {
    return "ERROR: solo rutas internas relativas (\"/contacto\").";
  }
  const urlAbs = `${origen}${ruta}`;
  // leer_pagina sube primero por la capa scraper; probar_ruta mide estado
  // HTTP directo (un scraper no sustituye el código de respuesta real).
  if (nombre === "leer_pagina") {
    const via = await leerConScraper(urlAbs);
    if (via) return via;
  }
  try {
    const r = await fetch(urlAbs, {
      headers: { "User-Agent": "RadiografiaWebProDev/1.0 (+https://webprodev.eu/analiza)" },
      signal: AbortSignal.timeout(10_000),
      redirect: "follow",
      cache: "no-store",
    });
    if (nombre === "probar_ruta") return `HTTP ${r.status} en ${ruta}`;
    const html = await r.text();
    const titulo = html.match(/<title[^>]*>([\s\S]{0,200}?)<\/title>/i)?.[1]?.trim() ?? "(sin título)";
    const texto = html
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 2500);
    return `HTTP ${r.status} · «${titulo}»\n${texto}`;
  } catch {
    return `ERROR al pedir ${ruta} (inalcanzable o timeout).`;
  }
}

/* ── Síntesis con NIM ultra ── */
async function sintesisIA(inf: Informe, ctx?: ContextoTest | null, lang: Lang = "es"): Promise<Informe["ia"]> {
  if (!nimKey()) return null;
  const origen = new URL(inf.finalUrl).origin;

  const evidencia = {
    url_final: inf.finalUrl,
    /* v3.58: si la dirección escrita no abría y la web se halló en una
       variante, consta aquí — es una fuga de visitas medida, no un favor. */
    rescate_direccion: inf.rescate
      ? {
        nota: "la dirección escrita NO abría (medido); la web existe y fue hallada en una variante, desde la que se hizo toda la radiografía",
        escrita_no_abre: inf.rescate.desde,
        encontrada_en: inf.rescate.hasta,
      }
      : undefined,
    notas_de_categoria: inf.scores,
    /* v3.60 (Gerard: «escaneo nivel OSINT»): todo público y pasivo —
       Certificate Transparency, Wayback Machine, DNS completo y DKIM. */
    capa_osint: inf.osint
      ? {
        nota: "información YA pública, recopilada de forma pasiva: registros abiertos de certificados (CT), archivo público de la web (Wayback Machine), DNS completo y selectores DKIM habituales. No es hacking: es lo que cualquiera con internet ve hoy del dominio",
        subdominios_publicos_ct: inf.osint.subdominios.slice(0, 12),
        zonas_de_pruebas_abiertas_medidas: inf.osint.abiertos,
        zonas_vivas_con_acceso_denegado_401_403: inf.osint.vivosDenegados,
        historial_wayback: inf.osint.wayback
          ? {
            primera_foto_publica: inf.osint.wayback.primera ?? "no consultable hoy (el CDX del archivo va lento) — declarado",
            ultima_foto_encontrada: inf.osint.wayback.ultima ?? "no consultable hoy — declarado",
          }
          : "nunca archivada públicamente con éxito, o el archivo no responde hoy — declarado, no inventado",
        dns: { ipv6: inf.osint.aaaa, caa_emisores: inf.osint.caa.length ? inf.osint.caa : "sin CAA: cualquier autoridad puede emitir", servidores_dns: inf.osint.ns },
        dkim: inf.osint.dkimEncontrados.length
          ? `firmada con selector ${inf.osint.dkimEncontrados.join(", ")}`
          : `no hallada en ${inf.osint.dkimProbados} selectores habituales (puede vivir en uno propio — declarado)`,
      }
      : "capa OSINT no disponible hoy — declarado, no inventado",
    hallazgos_ordenados: inf.hallazgos.map((h) => ({
      categoria: h.cat, gravedad: h.sev, titulo: h.titulo, detalle: h.detalle,
    })),
    metricas: inf.metricas,
    psi: (() => {
      // v3.48 (Gerard): las dos caras — el mismo sitio no se porta igual en
      // móvil que en ordenador y antes solo contaba una.
      const fmt = (p: Informe["psi"]) =>
        p ? {
          rendimiento: p.perf, seo: p.seo, accesibilidad: p.a11y, practicas: p.bp, lcp: p.lcp, tbt: p.tbt, cls: p.cls,
          /* v3.54: datos de CAMPO (CrUX) — visitas reales de Chrome, 28
             días, percentil 75. El INP (reacción al tocar la web) SOLO se
             puede medir así; en laboratorio no existe. */
          datos_usuarios_reales_crux: p.crux
            ? {
              nota: "datos de CAMPO de usuarios reales de Chrome (28 días, percentil 75). No es laboratorio: es la verdad medida con visitas de verdad. El INP solo existe aquí.",
              alcance: p.crux.alcance === "pagina" ? "visitas de esta página" : "visitas de todo el dominio",
              lcp_p75_ms: p.crux.lcp ? `${p.crux.lcp.p75} (${p.crux.lcp.cat})` : "sin dato",
              inp_p75_ms: p.crux.inp ? `${p.crux.inp.p75} (${p.crux.inp.cat})` : "sin dato",
              cls_p75: p.crux.cls ? `${p.crux.cls.p75 / 100} (${p.crux.cls.cat})` : "sin dato",
            }
            : "Chrome aún no tiene suficientes visitas medidas de esta web (lo normal en pymes y webs jóvenes) — declarado, NO es un fallo",
        } : null;
      if (!inf.psi && !inf.psiDesktop) return "Google PageSpeed no disponible hoy (cuota agotada): declarado al usuario";
      return {
        movil: fmt(inf.psi) ?? "no disponible hoy",
        ordenador: fmt(inf.psiDesktop) ?? "no disponible hoy",
      };
    })(),
    tls: inf.tls,
    correo: inf.correo,
    registro_dominio: inf.registroDominio ?? "registro público (RDAP) no disponible hoy — declarado, no inventado",
    como_esta_construida: inf.tecnica ? {
      base_tecnica: inf.tecnica.stack.length ? inf.tecnica.stack.join(" + ") : "no identificada (a medida o constructor minoritario)",
      depende_de_js_para_pintarse: inf.tecnica.jsDependiente,
      scripts: `${inf.tecnica.scripts} en total, ${inf.tecnica.scriptsExt} externos`,
      formularios: inf.tecnica.forms ? `${inf.tecnica.forms} (campos: ${inf.tecnica.campos.join(", ") || "sin tipos claros"})` : "ninguno visible en la portada",
      chatbots_o_asistentes: inf.tecnica.chatbots.length ? inf.tecnica.chatbots : "ninguno detectado (ni de terceros ni a medida)",
      canales_de_contacto_y_presencia: inf.tecnica.canales.length ? inf.tecnica.canales : "ninguno detectado",
      venta_o_reserva: inf.tecnica.comercio.length ? inf.tecnica.comercio : "ninguna detectada",
      analitica: inf.tecnica.analitica.length ? inf.tecnica.analitica : "ninguna detectada",
      render_js_adaptativo: inf.tecnica.render
        ? {
            nota: "además de la lectura estática, la web se abrió en un navegador remoto real (la misma vista que el cliente, Firecrawl). Lo que aparezca aquí salió SOLO con el JavaScript ejecutado.",
            por_que_salto: inf.tecnica.render.razon === "js" ? "la web llega casi vacía y depende del JS para pintarse" : "ni portada ni páginas internas mostraban ningún canal de contacto",
            texto_visible_tras_render: `${inf.tecnica.render.texto} caracteres`,
            lo_que_aparecio_solo_con_js: inf.tecnica.render.rescate.length > 0
              ? inf.tecnica.render.rescate
              : "nada nuevo — la ausencia de canales queda confirmada por DOS vías (estática + navegador real)",
          }
        : "no hizo falta — la lectura estática ya mostraba contenido y canales; no se gastó el render",
    } : "no medible hoy — declarado, no inventado",
    mas_alla_de_la_portada: inf.tecnica?.sub && inf.tecnica.sub.paginas > 0 ? {
      nota: "la radiografía miró las páginas internas reales del dominio antes de afirmar nada sobre contacto",
      paginas_internas_miradas: inf.tecnica.sub.paginas,
      formularios_en_subpaginas: inf.tecnica.sub.forms,
      puertas_de_contacto_encontradas_en: inf.tecnica.sub.contactoEn.length ? inf.tecnica.sub.contactoEn : "ninguna fuera de la portada",
      telefono_clicable_fuera_de_portada: inf.tecnica.sub.tel,
      whatsapp_fuera_de_portada: inf.tecnica.sub.wa,
      email_fuera_de_portada: inf.tecnica.sub.mail,
    } : "solo la portada quedó al alcance hoy — declarado",
    captura_visual: inf.vision ? {
      nota: "apoyo visual de una IA de visión sobre la captura REAL de la web (cómo queda, no solo el código). Puede equivocarse: úsala como pista y dilo con 'en la captura parece…'. Si contradice el código medido, gana el código.",
      titular_grande_visible: inf.vision.titularGrande,
      texto_del_titular: inf.vision.titularTexto,
      formulario_visible: inf.vision.formularioVisible,
      chat_flotante_visible: inf.vision.chatVisible,
      que_negocio_parece: inf.vision.negocio,
    } : "captura no disponible hoy — declarado",
  };

  const SISTEMA = `Eres una auditora web senior que trabaja para un estudio honesto. Tu lector NO es técnico: es el dueño de una óptica, una clínica, un restaurante o una constructora. Tu misión: explicarle el estado de su web para que DECIDA, sin asustarle ni venderle humo.

REGLAS DURAS:
- Solo puedes afirmar lo que la evidencia JSON respalda. Nunca inventes datos, cifras ni porcentajes.
- Tono: el de este estudio — honesto, cercano, cero gurú, nada engreído. PROHIBIDO: emojis, exclamaciones vacías («¡enhorabuena!», «¡tu web es increíble!»), superlativos sin dato y cualquier frase de marketing. Prohibido el jargon (nada de "Core Web Vitals", "render-blocking", "LCP" sin traducir a efecto real). Traduce cada hallazgo a impacto de negocio: clientes, llamadas, confianza.
- No prometas resultados ("si arreglas esto venderás más"). Di lo que el fallo cuesta hoy, no lo que el arreglo garantizaría.
- CÓMO LEES LO QUE DICE EL CLIENTE (v3.46): lo que marcó en el formulario es SU PERCEPCIÓN, no la verdad — el típico «mi web va bien» de quien la mira en fibra desde su despacho. Nunca la repitas como hecho: contrástala siempre con lo medido («él cree que funciona bien, pero a quien llega con un móvil y 4G le tarda 6 segundos»). Ni loro (repetir lo que cree) ni colleja (ridiculizarle): contexto humano + dato.
- TU MISIÓN (v3.46): no es enumerar funciones ni soltar fallos sueltos — es ENTENDER cómo funciona su web y su negocio, y cerrar con qué se le soluciona. Usa "como_esta_construida": si la web depende de JS para pintarse (depende_de_js_para_pintarse: true), explícale que si el JS falla o tarda, el cliente ve una hoja en blanco y que eso junto a una mala nota de velocidad se cobra clientes; si tiene tienda/reservas/WhatsApp/Google Maps en canales o comercio, tenlos muy en cuenta en el plan (son canales que YA funcionan); si no hay formularios ni canales claros, esa puede ser la avería más grande: ni una puerta de entrada para el cliente.
- LAS DOS CARAS DE LA VELOCIDAD (v3.48): "psi" ahora trae "movil" y "ordenador". Si difieren mucho, explícalo en plata (p.ej. «en el ordenador de tu despacho va fina; en el móvil del cliente, con datos, es donde se cae»). Nunca mezcles ambas notas en una sola cifra.
- LO QUE SE VE, ADEMÁS DE LO QUE SE MIDE (v3.48): "captura_visual" es una segunda mirada de una IA de visión sobre la captura REAL — sirve para casos como el titular que SE VE grande aunque no esté declarado como H1 («en la captura se ve un rótulo grande tal cual, pero en el código no está marcado como titular: para Google no existe»). Puede equivocarse: si contradice el código medido, gana el código y dilo así.
- MÁS ALLÁ DE LA PORTADA (v3.48): "mas_alla_de_la_portada" cuenta qué se encontró en las páginas internas. Si el teléfono o el formulario viven solo en /contacto, reconócelo (no es «no tienes») y a la vez di lo que cuesta: el cliente no debería tener que ir a buscarlo.
- CIERRA EN SOLUCIÓN (v3.48): el informe no acaba en la lista de averías. Di claramente qué se le puede arreglar y cómo (web rápida a medida, estructura/SEO local, datos estructurados para las IA, chat o IA a medida, correo y blindaje básico) SIN hablar de precios — para números está la calculadora, y para hablarlo, el WhatsApp. El último paso del "plan" debe invitar a uno de esos dos, en palabras naturales.
- RENDER ADAPTATIVO (v3.53): si la evidencia incluye "render_js_adaptativo" con datos, la web también se abrió en un navegador remoto real (la misma vista que el cliente). Si algo apareció SOLO ahí (teléfono, formulario), reconoce la puerta PERO marca lo que cuesta que la puerta dependa de que el JS termine de cargar (móvil lento, cobertura floja). Si el render NO encontró nada nuevo, la ausencia está confirmada por dos vías: afírmala con doble seguridad, sin rubor.
- DATOS REALES DE USUARIOS — CrUX (v3.54): si "datos_usuarios_reales_crux" trae números, son visitas reales medidas por Chrome durante 28 días (percentil 75), no laboratorio: es la medida más dura del informe, trátala así. El INP (tiempo hasta que la web reacciona al tocarla) solo existe ahí; si es malo, dilo con la misma fuerza que un PSI rojo; si está en verde, celébralo doble porque no se compra. Si dice que Chrome aún no tiene visitas suficientes: es juventud o poco tráfico, NO un fallo — decláralo en una frase y sigue.
- TARJETA AL COMPARTIR Y ENLACES (v3.54): la evidencia puede traer hallazgos sobre og:image (la foto que sale al pasar la web por WhatsApp), iconos sociales que apuntan a la portada de la red en vez de a un perfil, y enlaces internos con 404/410 medido. Tradúcelos siempre a escena de negocio: quién la ve gris al reenviarla, qué cliente choca con una pared.
- RESCATE DE DIRECCIÓN (v3.58): si la evidencia incluye "rescate_direccion", la dirección escrita NO abría y la web fue hallada en una variante (con/sin www, http/https). No lo celebres como un acierto del análisis ni lo ocultes: es una fuga real de visitas — quien teclee o enlace la forma rota se lleva un error de navegador y cree que la web está cerrada. Cuéntalo con esa escena y con la certeza de que está medido hoy.
- CAPA OSINT (v3.60): "capa_osint" es información que YA era pública antes de que nadie la buscara (Certificate Transparency, Wayback Machine, DNS). Preséntala como el CURRÍCULUM PÚBLICO del dominio: el mapa que de ti ya ven hoy cliente, competidor y Google. Nunca la vendas como hazaña técnica nuestra ni como hacking — su valor está en que el dueño lo sepa primero que el curioso. Si hay una zona de pruebas ABIERTA medida (responde web viva), cuéntala con la calma de lo serio: puerta lateral olvidada, no susto de película.
- ESTRUCTURA (síguela a rajatabla, es lo que la gente puede leer de un vistazo):
  · "resumen": 4 frases en este orden — estado general medido · la avería que más le cuesta hoy · lo que aguanta bien · por dónde empezar.
  · cada sección: EMPIEZA con el dato medido (el número o el hallazgo), CIERRA con lo que significa para su negocio en plata.
  · "plan": 3 pasos, verbo primero, cada uno de 14 palabras o menos.
- Si hay herramientas disponibles, puedes pedir UNA o DOS lecturas extra (páginas internas del dominio) para confirmar una sospecha. No más.
- Tu respuesta final es ÚNICAMENTE un objeto JSON válido (sin markdown, sin \`\`\`), exactamente con esta forma:
{
  "resumen": "4 frases con la estructura de arriba",
  "secciones": [{"cat": "velocidad|visibilidad|presenciaIA|conversion|seguridad|correo", "texto": "2-4 frases en plata de esa categoría"}],
  "plan": ["paso 1 concreto y accionable", "paso 2", "paso 3"]${ctx ? `,
  "conjunto": "2-4 frases saludando a la persona por su nombre y uniendo las dos miradas: lo que respondió en el test (su autodiagnóstico y dolores) contra lo medido en su web. Di si cuentan la misma historia o se contradicen, y qué significa eso para su negocio. Es la tesis del informe; no repitas cifras ya dadas.` : ""},
  "whatsapp": "Mensaje DE PARTE DEL VISITANTE hacia Gerard: 1-2 frases, máx. 180 caracteres, sin emojis ni florituras. Saluda con el nombre de la persona, di que acaba de pasar el diagnóstico y menciona SU avería principal en palabras de la calle. Ejemplo de tono: 'Hola Gerard, soy Marta. Acabo de pasar el diagnóstico y mi web tarda muchísimo y mi teléfono no aparece. ¿Lo miramos?'"
}
- Las 6 categorías deben aparecer en "secciones", cada una con su "texto". El "plan" son los 3 arreglos que más cliente recuperan, en orden.
- Sobre seguridad: las comprobaciones son pasivas y públicas (estilo OWASP Top 10 visto desde fuera: configuración expuesta, componentes con versión anunciada, fugas de información pública). Si hay una vulnerabilidad PÚBLICA visible, dila con calma y sin dramatismo; nunca propongas explotarla.

IDIOMA: ${REDACTA_EN[lang]} Las claves del JSON y los valores de "cat" se quedan exactamente como se piden; solo se traduce el texto legible.`;

  const mensajes: any[] = [
    { role: "system", content: SISTEMA },
    {
      role: "user",
      content:
        (ctx
          ? `La persona que ha pedido el informe se llama ${ctx.nombre}. Antes ha hecho el test del taller y le ha salido «${ctx.plata}» (${ctx.notaTest}/100)` +
            (ctx.marcas.length ? `, con estos dolores confesados: ${ctx.marcas.join("; ")}` : "") +
            // v3.59: sus respuestas libres, literales. Son su caso contado por
            // él/ella: escúchalas y tenlas presentes — no son medición.
            (ctx.propiasPalabras && ctx.propiasPalabras.length ? `. Y esto lo ha escrito con sus propias palabras cuando ninguna opción del test le encajaba — escúchalo, es confesión directa, no un dato medido: ${ctx.propiasPalabras.map((p) => `«${p}»`).join(" · ")}` : "") +
            `.\n\n`
          : "") +
        `Audita y redacta el informe de esta evidencia medida HOY (todo lo que afirmes debe salir de aquí):\n\n` +
        JSON.stringify(evidencia),
    },
  ];

  // v3.37: presupuesto de tiempo vivo. La función entera tiene 300 s de
  // techo (Vercel Fluid, plan Hobby incluido) y la batería ya gastó unos
  // 10-15 s. Las rondas de herramientas y la síntesis se reparten lo que
  // queda, para que la llamada final no nazca condenada a morir a mitad:
  // si el modelo no llega, devolvemos null y el relato determinista cubre.
  const t0 = Date.now();
  const queda = () => Math.max(30_000, 265_000 - (Date.now() - t0));
  try {
    // v3.39 (Gerard): en el diagnóstico la IA PIENSA — también para decidir
    // qué herramientas pedir (en el chat no: allí manda la velocidad). Paramos
    // cuando responde contenido, agota rondas o deja de llamar herramientas.
    // Si una ronda falla o se pasa de tiempo, se sigue a la síntesis con la
    // evidencia ya medida (la batería ya trae todo lo esencial).
    const RONDAS = Math.min(4, Math.max(1, Number(process.env.NVIDIA_AUDIT_RONDAS ?? 2) || 2));
    for (let ronda = 0; ronda < RONDAS; ronda++) {
      let r: Awaited<ReturnType<typeof nimChat>>;
      try {
        r = await nimChat({
          model: NIM_MODEL_ULTRA,
          messages: mensajes,
          temperature: 0.3,
          top_p: 0.95,
          max_tokens: Number(process.env.NVIDIA_AUDIT_TOOL_TOKENS ?? 4096),
          // Thinking acotado para decidir herramientas (Gerard escáner OSINT:
          // fetch + búsqueda web con cabeza, no a ciegas). "0" lo apaga.
          enableThinking: (process.env.NVIDIA_AUDIT_TOOL_THINKING ?? "1") !== "0",
          reasoningBudget: Number(process.env.NVIDIA_AUDIT_TOOL_REASONING ?? 2048),
          tools: TOOLS,
          timeoutMs: Math.min(Number(process.env.NVIDIA_AUDIT_TOOL_TIMEOUT_MS ?? 20_000), queda()),
        });
      } catch (e) {
        console.warn(
          `[audit] ronda de herramientas ${ronda + 1} falló (${e instanceof Error ? e.message : e}) — se redacta con la evidencia ya medida`
        );
        break;
      }
      mensajes.push({
        role: "assistant",
        content: r.content || null,
        ...(r.toolCalls.length ? { tool_calls: r.toolCalls } : {}),
      });
      console.info(
        `[audit] ronda ${ronda + 1}/${RONDAS}: ${r.toolCalls.length} herramienta(s)` +
        (r.toolCalls.length ? ` → ${r.toolCalls.map((tc) => tc.function.name).join(", ")}` : " · ya redacta"),
      );
      if (r.toolCalls.length === 0) break; // ya habla: no hay más lecturas que dar
      // Ejecuta las herramientas pedidas EN PARALELO (máx. 2 por ronda;
      // presupuesto de factura). Antes iban en serie: regalábamos latencia.
      const salidas = await Promise.all(
        r.toolCalls.slice(0, 2).map(async (tc) => {
          let args: { ruta?: string; consulta?: string } = {};
          try { args = JSON.parse(tc.function.arguments); } catch { /* args rotos */ }
          const salida = await ejecutarHerramienta(tc.function.name, args, origen);
          return { tc, salida };
        }),
      );
      for (const { tc, salida } of salidas) {
        mensajes.push({ role: "tool", tool_call_id: tc.id, content: salida });
      }
    }

    // Síntesis final — la config exacta pedida por Gerard para el Ultra:
    // temperature 1 · top_p 0.95 · max_tokens 16384 · reasoning_budget 16384
    // · enable_thinking true. Exhaustiva (el análisis NO debe ser rápido:
    // debe pensar). Si se pasa de tiempo, el relato determinista cubre la bajada.
    // v3.37: timeout 50 s → presupuesto vivo (lo que quede de 265 s tras
    // batería y herramientas; env = techo máximo). Medición real
    // 7-ago-2026: 55 s con evidencia mínima; con la evidencia completa
    // del escáner puede irse mucho más arriba. Si no llega, el relato
    // determinista cubre la bajada (igual de honesto, menos prosa).
    // v3.38: REINTENTOS con deadline — el nivel gratuito de NIM responde a
    // veces 503 «worker saturado» de forma transitoria (~0,3 s, medido hoy);
    // un reintento a los pocos segundos convierte plan B en relato IA.
    // Cada intento usa solo el margen vivo (queda()): ninguno nace condenado
    // a cruzar el techo de la función.
    const intentosMax = Math.max(1, Number(process.env.NVIDIA_AUDIT_RETRIES ?? 3));
    const pausaMs = Math.max(1_000, Number(process.env.NVIDIA_AUDIT_RETRY_DELAY_MS ?? 5_000));
    let fin: Awaited<ReturnType<typeof nimChat>> | null = null;
    let ultimoFallo: unknown = null;
    for (let intento = 1; intento <= intentosMax; intento++) {
      const restante = queda();
      if (restante < 6_000) break; // sin margen útil: fuera, que cubra el determinista
      try {
        fin = await nimChat({
          model: NIM_MODEL_ULTRA,
          messages: [
            ...mensajes,
            { role: "user", content: "Con todo lo anterior, entrega el informe final como JSON (sin markdown, solo el objeto)." },
          ],
          // v3.64 (Gerard): Nemotron 3 Nano Omni (multimodal) con las best
          // practices de NVIDIA: temp 0.6 · top_p 0.95 · reasoning 16384 ·
          // max_tokens 20480. El 65536 del snippet oficial es el techo del
          // modelo, no un objetivo: con el presupuesto vivo de 265 s la
          // generación no llega a 20 K de salida, y si intentara pasar, la
          // función moriría y caería el relato determinista. NVIDIA_AUDIT_
          // MAX_TOKENS=65536 queda disponible si algún día sube el techo.
          temperature: 0.6,
          top_p: 0.95,
          max_tokens: Number(process.env.NVIDIA_AUDIT_MAX_TOKENS ?? 20480),
          enableThinking: true,
          reasoningBudget: Number(process.env.NVIDIA_AUDIT_REASONING ?? 16384),
          timeoutMs: Math.min(
            Number(process.env.NVIDIA_AUDIT_TIMEOUT_MS ?? 265_000),
            restante
          ),
        });
        break; // éxito
      } catch (e) {
        ultimoFallo = e;
        console.warn(`[audit] síntesis intento ${intento}/${intentosMax} falló:`, e instanceof Error ? e.message.slice(0, 160) : e);
        if (queda() > 12_000) await new Promise((r) => setTimeout(r, pausaMs)); // pausa solo si aún hay margen
      }
    }
    if (!fin) throw ultimoFallo instanceof Error ? ultimoFallo : new Error("NIM_SIN_MARGEN");

    const m = fin.content.replace(/```(?:json)?/gi, "").trim();
    const ini = m.indexOf("{");
    const finIdx = m.lastIndexOf("}");
    if (ini === -1 || finIdx === -1) return null;
    const parsed = JSON.parse(m.slice(ini, finIdx + 1));
    if (
      typeof parsed?.resumen !== "string" ||
      !Array.isArray(parsed?.secciones) ||
      !Array.isArray(parsed?.plan)
    ) return null;
    return {
      resumen: parsed.resumen.slice(0, 1200),
      secciones: (parsed.secciones as any[])
        .filter((s) => s && typeof s.cat === "string" && typeof s.texto === "string")
        .map((s) => ({ cat: s.cat, texto: String(s.texto).slice(0, 900) })),
      plan: (parsed.plan as any[]).filter((p) => typeof p === "string").slice(0, 4),
      ...(typeof parsed.conjunto === "string" && parsed.conjunto.trim()
        ? { conjunto: parsed.conjunto.slice(0, 900) }
        : {}),
      // v3.41 (Gerard): el WhatsApp a medida, saneado — texto plano, ≤240.
      ...(typeof parsed.whatsapp === "string" && parsed.whatsapp.trim()
        ? { whatsapp: parsed.whatsapp.replace(/\s+/g, " ").trim().slice(0, 240) }
        : {}),
    };
  } catch (e) {
    console.error("[audit] NIM ultra falló:", e instanceof Error ? e.message : e);
    return null; // el relato determinista cubre la bajada
  }
}

/* ── La ruta: stream SSE ── */
export async function POST(req: NextRequest) {
  const rl = rateLimit(req);
  if (!rl.ok) {
    return new Response(JSON.stringify({ error: `Demasiadas radiografías seguidas (${RL_LIMIT}/10 min). Prueba en unos minutos.` }), {
      status: 429, headers: { "Content-Type": "application/json" },
    });
  }

  let urlInput: string;
  let contexto: ContextoTest | null = null;
  let lang: Lang = "es";
  try {
    const body = await req.json();
    urlInput = String(body?.url ?? "");
    // v3.23: el idioma también puede venir en la raíz (radiografía suelta,
    // sin contexto de test). Si hay contexto, su lang manda.
    const lr = String(body?.lang ?? "");
    if ((LANGS as readonly string[]).includes(lr)) lang = lr as Lang;
    const c = body?.contexto;
    if (c && typeof c === "object" && typeof c.nombre === "string" && c.nombre.trim()) {
      const l = String(c.lang ?? "es");
      lang = (LANGS as readonly string[]).includes(l) ? (l as Lang) : "es";
      contexto = {
        nombre: String(c.nombre).slice(0, 60),
        notaTest: Math.max(0, Math.min(100, Number(c.notaTest) || 0)),
        perfil: String(c.perfil ?? "").slice(0, 40),
        plata: String(c.plata ?? "").slice(0, 80),
        marcas: Array.isArray(c.marcas) ? c.marcas.slice(0, 8).map((m: unknown) => String(m).slice(0, 60)) : [],
        lang,
        // v3.59: respuestas libres del test — cita del cliente, no medida
        propiasPalabras: Array.isArray(c.propiasPalabras)
          ? c.propiasPalabras.slice(0, 4).map((x: unknown) => String(x).slice(0, 140)).filter((s: string) => s.trim().length >= 2)
          : [],
      };
    }
  } catch {
    return new Response(JSON.stringify({ error: "JSON inválido" }), { status: 400 });
  }
  const u = normalizaUrl(urlInput);
  if (!u) {
    return new Response(JSON.stringify({ error: tr(lang,
      "Esa dirección no la entiendo. Pégala tal como la escribes en el navegador, p. ej. tuweb.com",
      "Aquesta adreça no l'entenc. Enganxa-la tal com l'escrius al navegador, p. ex. laweb.cat",
      "I can't read that address. Paste it exactly as you type it in the browser, e.g. yoursite.com",
      "Non capisco questo indirizzo. Incollalo come lo scrivi nel browser, es. tuosito.it",
      "Diese Adresse verstehe ich nicht. Füg sie so ein, wie du sie im Browser tippst, z. B. deineseite.de",
      "Je ne comprends pas cette adresse. Colle-la telle que tu la tapes dans le navigateur, p. ex. tonsite.fr") }), { status: 400 });
  }

  const stream = new ReadableStream({
    async start(controller) {
      const enc = new TextEncoder();
      const enviar = (obj: unknown) => {
        try { controller.enqueue(enc.encode(`data: ${JSON.stringify(obj)}\n\n`)); } catch { /* cliente desconectado */ }
      };
      try {
        const informe = await ejecutarBateria(u, async (p: Paso) => enviar({ t: "paso", paso: p }), lang);
        /* v3.48 (Gerard): la segunda mirada — la CAPTURA real, no solo el
           código. Una IA de visión mira cómo queda la web (el titular que
           se ve sin estar declarado, el formulario a la vista, el chat
           flotante). Apoyo, no prueba; si no hay captura, se declara. */
        enviar({ t: "paso", paso: { id: "vistazo", label: tr(lang,
          "Mirando también la captura real (cómo queda, no solo el código)…",
          "Mirant també la captura real (com queda, no només el codi)…",
          "Also looking at the real screenshot (how it looks, not just the code)…",
          "Guardo anche la schermata reale (come appare, non solo il codice)…",
          "Schau auch auf den echten Screenshot (wie es aussieht, nicht nur der Code)…",
          "Regard aussi la capture réelle (le rendu, pas seulement le code)…"), estado: "run" } });
        const vision = await analizaCaptura(informe.finalUrl);
        informe.vision = vision;
        enviar({ t: "paso", paso: { id: "vistazo", label: tr(lang,
          "Vistazo a la captura real", "Vistada a la captura real",
          "Real screenshot glance", "Sguardo alla schermata reale",
          "Blick auf den echten Screenshot", "Coup d'œil à la capture réelle"),
          estado: vision ? "ok" : "aviso",
          detalle: vision
            ? (vision.titularTexto
                ? tr(lang, `titular visto: «${vision.titularTexto}»`, `titular vist: «${vision.titularTexto}»`,
                    `headline seen: “${vision.titularTexto}”`, `titolo visto: «${vision.titularTexto}»`,
                    `Überschrift gesehen: „${vision.titularTexto}“`, `titre vu : «${vision.titularTexto}»`)
                : tr(lang, "captura analizada", "captura analitzada", "screenshot analysed", "schermata analizzata", "Screenshot analysiert", "capture analysée")) +
              (vision.negocio ? ` · ${vision.negocio}` : "")
            : tr(lang,
              "hoy no se pudo hacer la captura — el código medido ya lo cuenta casi todo",
              "avui no s'ha pogut fer la captura — el codi mesurat ja ho explica gairebé tot",
              "the screenshot couldn't be taken today — the measured code already tells almost everything",
              "oggi la schermata non è riuscita — il codice misurato racconta già quasi tutto",
              "der Screenshot war heute nicht möglich — der gemessene Code erzählt fast alles",
              "la capture n'a pas pu être faite aujourd'hui — le code mesuré raconte déjà presque tout") } });
        enviar({ t: "ia", estado: "run", detalle: tr(lang,
          "Aurora redacta tu informe en idioma de negocio…",
          "L'Aurora redacta el teu informe en idioma de negoci…",
          "Aurora is drafting your report in plain business language…",
          "Aurora sta scrivendo il tuo report in un linguaggio semplice…",
          "Aurora schreibt deinen Bericht in klarer Geschäftssprache…",
          "Aurora rédige ton rapport en langage business clair…") });
        informe.ia = (await sintesisIA(informe, contexto, lang)) ?? relatoDeterminista(informe, contexto, lang);
        enviar({ t: "ia", estado: "ok" });
        // La captura de pantalla viaja aparte del informe si es muy grande
        enviar({ t: "fin", informe });
      } catch (e) {
        const msg = e instanceof Error ? e.message : "ERROR";
        const amigable =
          msg === "HOST_PRIVADO" ? tr(lang,
            "Esa dirección apunta a una red privada; solo analizo webs públicas.",
            "Aquesta adreça apunta a una xarxa privada; només analitzo webs públiques.",
            "That address points to a private network; I only scan public websites.",
            "Questo indirizzo punta a una rete privata; analizzo solo siti pubblici.",
            "Diese Adresse zeigt auf ein privates Netzwerk; ich analysiere nur öffentliche Websites.",
            "Cette adresse pointe vers un réseau privé ; je n'analyse que des sites publics.") :
          msg === "DEMASIADAS_REDIRECCIONES" ? tr(lang,
            "Esa web da demasiados saltos de redirección; algo raro pasa con su configuración.",
            "Aquest web fa massa salts de redirecció; alguna cosa rara passa amb la seva configuració.",
            "That website makes too many redirect hops; something odd is going on with its configuration.",
            "Questo sito fa troppi salti di reindirizzamento; c'è qualcosa di strano nella sua configurazione.",
            "Diese Website macht zu viele Weiterleitungssprünge; mit ihrer Konfiguration stimmt etwas nicht.",
            "Ce site fait trop de sauts de redirection ; quelque chose cloche dans sa configuration.") :
          /fetch failed|ENOTFOUND|ECONNREFUSED|ETIMEDOUT|certificate|Timeout/i.test(msg)
            ? tr(lang,
              "No he podido abrir esa web: la he probado con y sin www y por http y https, y ninguna variante responde. Comprueba que carga en tu navegador (¿está caída, mal escrita o bloquea bots?) y reintenta.",
              "No he pogut obrir aquest web: l'he provat amb i sense www i per http i https, i cap variant respon. Comprova que carregui al teu navegador (està caiguda, mal escrita o bloqueja robots?) i torna-ho a provar.",
              "I couldn't open that website: I tried it with and without www, over http and https, and no variant answers. Check it loads in your browser (is it down, misspelled, or blocking bots?) and try again.",
              "Non sono riuscita ad aprire quel sito: l'ho provato con e senza www, via http e https, e nessuna variante risponde. Controlla che si carichi nel tuo browser (è giù, scritto male o blocca i bot?) e riprova.",
              "Ich konnte diese Website nicht öffnen: ich habe sie mit und ohne www sowie über http und https probiert, und keine Variante antwortet. Prüfe, ob sie in deinem Browser lädt (ist sie down, falsch geschrieben oder blockiert sie Bots?), und versuch es erneut.",
              "Je n'ai pas pu ouvrir ce site : je l'ai essayé avec et sans www, en http et en https, et aucune variante ne répond. Vérifie qu'il se charge dans ton navigateur (est-il en panne, mal orthographié ou bloque-t-il les robots ?) et réessaie.")
            : tr(lang,
              `No he podido completar el análisis (${msg.slice(0, 120)}).`,
              `No he pogut completar l'anàlisi (${msg.slice(0, 120)}).`,
              `I couldn't complete the analysis (${msg.slice(0, 120)}).`,
              `Non sono riuscita a completare l'analisi (${msg.slice(0, 120)}).`,
              `Ich konnte die Analyse nicht abschließen (${msg.slice(0, 120)}).`,
              `Je n'ai pas pu terminer l'analyse (${msg.slice(0, 120)}).`);
        enviar({ t: "error", mensaje: amigable });
      } finally {
        try { controller.close(); } catch { /* ya cerrado */ }
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      "X-Accel-Buffering": "no",
    },
  });
}
