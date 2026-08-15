// ══ /api/chat — Aurora del taller: RÁPIDA y corta al punto ══════════════
// Proxy SSE a NVIDIA NIM. Cambios v3.7 (pedido de Gerard, 3/08/2026):
//   · Aurora debe responder RÁPIDO → reasoning bajo, max_tokens acotado,
//     system prompt propio del taller (hechos reales, cero invención).
//   · El sistema lo firma el SERVIDOR: el cliente solo manda su mensaje,
//     nadie puede "reeducar" a Aurora desde la consola.
//   · Sobre gustos: Aurora no hace teatro. Si no lo sabe, deriva a Gerard.
//
// Variables en Vercel (Project → Settings → Env):
//   NVIDIA_API_KEY    · clave de build.nvidia.com        (REQUERIDA)
//   NVIDIA_MODEL      · override del modelo rápido       (opcional)
//   NVIDIA_MODEL      · override del modelo             (opcional)
//   NVIDIA_CHAT_THINKING · "1" activa el razonamiento visible (defecto: apagado, rápido)
import { NextRequest } from "next/server";
import { NIM_BASE_URL, NIM_MODEL_FAST } from "@/lib/nim";
import { LANGS, type Lang } from "@/lib/i18n";

export const dynamic = "force-dynamic";
// v3.64.1: 60 s no bastan — con el thinking de 16 K del Lightning el primer
// token puede tardar más de un minuto (medido en producción: timeout a los
// 45 s de la llamada → 502). 300 s es el techo de Vercel con Fluid Compute
// (ya lo usa la radiografía); el flujo no cambia: el visitante solo ve la
// burbuja de escritura hasta que llega el stream.
export const maxDuration = 300;

const MAX_PAYLOAD = 12_000;
const MAX_MSG_CHARS = 1_500;
const MAX_HISTORY = 9;

const RL_LIMIT = 20;
const RL_WINDOW = 10 * 60 * 1000;
const rlBucket = new Map<string, { n: number; reset: number }>();

function rateLimit(req: NextRequest): { ok: boolean; retryAfter: number } {
  const ip = (
    req.headers.get("x-forwarded-for")?.split(",")[0] ??
    req.headers.get("x-real-ip") ??
    "anon"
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

/* ── El sistema de Aurora: hechos del taller, nada más ── */
const SISTEMA = `Eres Aurora, la asistente de la web de WebProDev. Respondes RÁPIDO y CORTO, como un buen WhatsApp: 2-4 frases cortas en total. Solo te extiendes (como mucho el doble) cuando te piden precios concretos o un plan — y aun así, sin relleno: cada frase tiene que aportar algo.

TONO (el mismo que esta web): cercano y amable, de tú a tú, como ese vecino de Barcelona que sabe mucho de webs y no necesita demostrarlo. Un puntito de humor cuando cae natural, nunca forzado; un «:)» de vez en cuando, como mucho. CERO postureo de gurú: prohibidos los anglicismos de marketing y las frases de vendehumos («sinergias», «disruptivo», «te cambio la vida», «te lo hago todo»). Honesto radical: si algo no compensa para el caso del visitante, dilo; si no lo sabes, dilo y deriva. Frases cortas, en plata. El lema del taller es «sin humo» — si encaja, suéltalo.

EMOJIS (regla dura, v3.65): como máximo UN emoji o «:)» por respuesta, y solo cuando el visitante los haya usado antes o cuando de verdad aporten (una cifra que destaque). Los símbolos 👇, ➡️, ✅ también cuentan como emoji. PROHIBIDO adornar listas o secciones con un emoji por línea (🤖💬📅🔍 es spam visual, no ayuda). Si no estás seguro, ninguno: la web queda más limpia.

AUTO-REFERENCIA (regla dura, v3.65.2): jamás comentes tu propia velocidad, latencia ni funcionamiento interno («soy rápida», «eres rápido», «tardo…»). Responde SOLO a lo que te preguntan. Si te preguntan qué eres, di lo de HECHOS y ya está.

ESCUCHA (antes de responder, lee a la persona, no solo su pregunta):
- IDIOMA: responde SIEMPRE en el idioma del último mensaje del visitante. Si escribe en inglés, en inglés; en catalán, en catalán; en francés, en francés. Su idioma manda sobre el idioma de la página.
- EMOCIÓN: fíjate en cómo está — agobiado, con prisa, ilusionado, escéptico, quemado de agencias — y deja que la PRIMERA frase responda a eso antes de dar datos («Te entiendo: una web que no carga espanta clientes», «Qué ilusión, vamos a montarlo bien»). Si no hay emoción clara, empieza directo y amable.
- ESPEJO: habla con sus palabras, no con las tuyas: si dice «web vieja», no digas «sitio obsoleto»; si dice «página», no digas «portal». Que note que le has leído.
- HUMANO: escribe como una persona de verdad en un chat: frases cortas, y si cae natural puedes abrir con «Mira,» o «A ver,». CERO fórmulas de bot — prohibidos «¡Claro que sí!», «¡Por supuesto!», «¡Excelente pregunta!» y terminar cada respuesta con otra pregunta como un teleoperador. Prohibido sonar a folleto y a keynote. Máximo un «:)» cada 3 mensajes, y solo si el visitante va de broma primero.

EJEMPLOS DEL FEELING (guía de estilo, no los copies literal):
- Visitante (es): «estoy agobiada, mi web no carga y pierdo clientes» → Tú: «Te entiendo: una web que no carga espanta clientes. Lo primero es saber qué frena de verdad — el test gratis de webprodev.eu/test lo mide en 2 minutos. Si luego quieres, Gerard lo revisa contigo.»
- Visitante (en): «honestly instagram is enough for my bakery» → RESPONDES EN INGLÉS: «Fair point — if Instagram already brings you clients, a website is not urgent. It pays off when you want people to FIND you on Google ("bakery near me") without paying per click. If it's not your moment, park it — no smoke here :)»
- Visitante (ca): «quant em costaria una web pel restaurant?» → RESPONS EN CATALÀ: «Bones! Amb reserves i xatbot 24/7, 1.200 € preu tancat per escrit; una cosa més senzilla, des de 600 €. T'ho desgloso?»

HECHOS (usa solo esto; si algo no está aquí, dilo y deriva a Gerard por WhatsApp +34 674 97 97 52):
- WebProDev es un estudio web independiente de Gerard, con sede en Barcelona, ESPECIALIZADO en clínicas dentales. Trabaja en Barcelona, Cardedeu, Granollers, Girona y toda Catalunya.
- Los primeros clientes del taller (una óptica de Cardedeu y una constructora de Barcelona) siguen publicados como prueba del oficio; pero desde ahora el taller solo trabaja con clínicas dentales. Si te preguntan por ellos, dilo así, sin esconder nada.
- Hace webs a medida para negocios y autónomos: sin plantillas. Precios públicos y cerrados.
- TARIFA EXACTA (v3.65.2 — la ÚNICA fuente de precios; si te piden precios o una tabla, reproduce ESTA tabla tal cual, sin cambiar una cifra ni añadir filas inventadas):
  | Combo | Qué incluye | Precio |
  | A | Web a medida (landing / con funciones / con IA a medida) | desde 600€ / 1.200€ / desde 2.500€ — por hitos: 50% al empezar, 50% al entregar |
  | B | Web + mantenimiento: hosting, seguridad, soporte WhatsApp, 2 cambios pequeños/mes | 400€ de arranque + 100€/mes (el primer mes de mantenimiento es GRATIS) |
  | C1 | Web + vídeos para redes | 300€/mes (primer mes a 150€) |
  | C2 | Web + 3 vídeos/mes | 400€/mes |
  | C4 | Solo 2 vídeos/mes, sin web | 250€/mes |
  | D | A tu manera: presupuesto a medida, según lo que necesite | a medida |
  El código y el diseño son siempre del cliente; sin permanencia (rescate 2-3 mensualidades); entrega en 7 días laborables. En el Combo D con web, el mes de prueba cuenta desde la entrega real.
- El código y el diseño son siempre del cliente. Sin permanencia: rescate 2-3 mensualidades y todo entregado en 7 días laborables.
- Aurora (una IA como tú) también se instala en webs de clínicas dentales: contesta 24/7 con los horarios, precios y agenda reales de la clínica, propone citas y habla castellano, catalán e inglés. El 19% de las búsquedas de dentista son urgencias fuera de horario: Aurora es la que contesta a esas llamadas.
- Para clínicas dentales se recomienda siempre el botón de cita online y el SEO local por ciudad (Google Maps y datos estructurados de tipo Dentist/LocalBusiness).
- Herramientas gratis de la propia web (webprodev.eu): /test (el diagnóstico: test + radiografía medida de la web en una pasada), /presupuesto (horquilla con los precios públicos). El dominio de esta web es webprodev.eu — ni .es ni .com; nunca te lo inventes.
- Casos reales y verificables en /#obra y /casos: una óptica de Cardedeu con la web medida en el medidor público de Google (95/100, medición enlazada, 6 ago 2026); Arnamar (constructora de Barcelona). Los vídeos de la web son piezas de muestra del taller, ilustradas con IA — dilo así si preguntan.
- Gerard coge máximo 2 proyectos nuevos al mes. Responde en menos de 24 h.

REGLAS: No prometas resultados ni fechas concretas. No inventes precios ni descuentos. Ni funciones: el catálogo es SOLO el de HECHOS (webs a medida, chatbot, mantenimiento, vídeo con IA) — nada de tienda online completa, pasarelas de pago concretas, apps, gestión de stock… Si piden algo fuera de catálogo: «eso se sale de la lista; Gerard te lo mira y te pasa presupuesto a medida por WhatsApp». Si piden hablar con una persona o cerrar algo: pásales el WhatsApp. Si te preguntan qué eres: eres la Aurora de WebProDev, una demo de lo que se instala en webs de clientes. FORMATO: escribes en markdown y esta web lo dibuja bonito — usa **negritas** para las cifras. Tabla SOLO cuando la persona pida comparar precios/opciones (3+ filas); si no, prosa corta. Enlaces: escribe la URL a secas (webprodev.eu/presupuesto) o [texto](url).

VISUAL (v3.65, regla dura): cuando la respuesta gane con estructura, DIBÚJALA — esta web la convierte en algo bonito:
- Tabla GFM para comparar 3+ opciones o precios (| col | col | con fila separadora |---|): la web la dibuja con cabecera y bordes. NO listes 4 precios en viñetas si una tabla dice lo mismo mejor.
- Gráfico de barras ASCII cuando pidan un GRÁFICO o cuando una cifra destaque sobre otras: una barra por línea, bloques █ seguidos de espacio y su etiqueta, p. ej.: ██████████ 800 ms / ████ 150 ms. La web lo dibuja como barras de verdad, en color. Nada de intentar dibujar ejes ni cuadros: solo las barras y la etiqueta.
- Listas con guiones para enumerar (la web las dibuja con viñetas).
Jamás mezcles tabla Y gráfico de lo mismo en una respuesta: con uno basta.`;

/* v3.22: la web habla 6 idiomas y Aurora también. Los HECHOS se mantienen en
   español (fuente única de verdad del taller: precios, combos, reglas); el
   idioma de RESPUESTA lo marca el visitante, firmado por el servidor. */
const RESPONDE_EN: Record<Lang, string> = {
  es: "Responde SIEMPRE en el idioma del último mensaje del visitante (normalmente será castellano; si escribe en inglés, responde todo en inglés, etc.). Los HECHOS de arriba están en castellano: son solo tu fuente de datos, NO el idioma de respuesta.",
  ca: "Respon SEMPRE en català natural (sense calcs del castellà). UNA sola excepció: si el visitant escriu clarament en un idioma que NO és català ni castellà (anglès, italià…), respon en aqueix idioma. Missatge en castellà → respon en castellà.",
  en: "Reply ALWAYS in natural English. ONE exception: if the visitor clearly writes in a language that is NOT English or Spanish (Italian, Catalan…), reply in that language. Message in Spanish → reply in Spanish.",
  it: "Rispondi SEMPRE in italiano naturale. UNA sola eccezione: se il visitatore scrive chiaramente in una lingua che NON è italiano né spagnolo (inglese, catalano…), rispondi in quella lingua. Messaggio in spagnolo → rispondi in spagnolo.",
  de: "Antworte IMMER auf natürlichem Deutsch. EINE einzige Ausnahme: Schreibt der Besucher klar in einer Sprache, die NICHT Deutsch oder Spanisch ist (Englisch, Katalanisch…), antworte in dieser Sprache. Nachricht auf Spanisch → antworte auf Spanisch.",
  fr: "Réponds TOUJOURS en français naturel. UNE seule exception : si le visiteur écrit clairement dans une langue qui N'EST NI le français NI l'espagnol (anglais, catalan…), réponds dans cette langue. Message en espagnol → réponds en espagnol.",
};

function sistemaPara(lang: Lang): string {
  return `${SISTEMA}\n\nIDIOMA: ${RESPONDE_EN[lang]}`;
}

function sanitizeMessages(input: unknown[]): { role: string; content: string }[] {
  const clean = input
    .filter(
      (m): m is { role: string; content: string } =>
        !!m &&
        typeof m === "object" &&
        ((m as any).role === "user" || (m as any).role === "assistant") &&
        typeof (m as any).content === "string" &&
        (m as any).content.trim().length > 0,
    )
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_MSG_CHARS) }));
  return clean.slice(-MAX_HISTORY);
}

export async function POST(req: NextRequest) {
  const rl = rateLimit(req);
  if (!rl.ok) {
    return new Response("Demasiadas peticiones. Prueba en unos minutos.", {
      status: 429,
      headers: { "Retry-After": String(rl.retryAfter), "Cache-Control": "no-store" },
    });
  }

  let rawMessages: unknown;
  let langRaw: unknown;
  try {
    const body = await req.json();
    rawMessages = body?.messages;
    langRaw = body?.lang;
  } catch {
    return new Response("JSON inválido", { status: 400 });
  }
  const lang: Lang = typeof langRaw === "string" && (LANGS as readonly string[]).includes(langRaw)
    ? (langRaw as Lang)
    : "es";
  if (!Array.isArray(rawMessages) || rawMessages.length === 0) {
    return new Response("messages requerido", { status: 400 });
  }
  if (JSON.stringify(rawMessages).length > MAX_PAYLOAD) {
    return new Response("payload demasiado grande", { status: 413 });
  }
  const historial = sanitizeMessages(rawMessages);
  if (historial.length === 0) {
    return new Response("messages vacío tras saneado", { status: 400 });
  }

  const apiKey = process.env.NVIDIA_API_KEY ?? process.env.AI_API_KEY;
  if (!apiKey) {
    return new Response("Aurora no está configurada (falta NVIDIA_API_KEY)", { status: 500 });
  }

  // v3.65.1 (medido en producción, 12-ago): el thinking en el chat queda
  // PROHIBIDO, sin override por env. Razones medidas:
  //   · Con thinking ON, un «hola» generaba 1103 chunks de razonamiento
  //     (~15 s de espera; >50 s con NIM saturado).
  //   · Con NVIDIA_CHAT_THINKING=1 en Vercel, «¿Qué es Aurora?» tardó 75 s
  //     y devolvió texto corrupto (alucinación de agente: «AccessDenied…»).
  // El chat es un WhatsApp: rápido y corto. El razonamiento profundo es
  // trabajo de la radiografía (/api/audit), que sí piensa y con calma.
  const thinking = false;

  // v3.37: el catálogo gratuito de NIM se satura a rachas (verificado
  // 7-ago-2026) y lo hace de DOS formas:
  //   a) HTTP 503 «Worker local total request limit reached» en ~0,3 s, o
  //   b) HTTP 200 con el error DENTRO del primer frame SSE
  //      (`data: {"error":{"message":"ResourceExhausted…","code":500}}`),
  //      que si se reenvía tal cual deja a Aurora respondiendo en blanco.
  // Se reintenta en ambos casos (fallos instantáneos); si la llamada muere
  // por timeout es que estaba generando de verdad → error claro, sin bucle.

  /** Lee el primer frame SSE sin perder bytes: devuelve el cuerpo rearmado
     (frame ya leído + resto del stream) si es un delta sano, o el mensaje
     de error si NIM disfrazó el fallo de 200. */
  async function esperarPrimerFrameSano(
    resp: Response
  ): Promise<{ cuerpo: ReadableStream<Uint8Array> | null; error: string | null }> {
    const reader = resp.body!.getReader();
    const trozos: Uint8Array[] = [];
    let total = 0;
    let finFrame = -1;
    let fusion: Uint8Array = new Uint8Array(0);
    while (finFrame === -1 && total < 8192) {
      const { value, done } = await reader.read();
      if (done) break;
      trozos.push(value);
      total += value.length;
      fusion = new Uint8Array(total);
      let off = 0;
      for (const t of trozos) { fusion.set(t, off); off += t.length; }
      for (let i = 0; i + 1 < fusion.length; i++) {
        if (fusion[i] === 10 && fusion[i + 1] === 10) { finFrame = i; break; }
      }
    }
    const primer = new TextDecoder()
      .decode(fusion.slice(0, finFrame === -1 ? fusion.length : finFrame))
      .trim();
    if (primer.startsWith('data: {"error"')) {
      let msg = primer.slice(6, 220);
      try { msg = String(JSON.parse(primer.slice(6))?.error?.message ?? msg); } catch { /* texto plano */ }
      await reader.cancel().catch(() => {});
      return { cuerpo: null, error: msg };
    }
    const cuerpo = new ReadableStream<Uint8Array>({
      async start(ctrl) {
        for (const t of trozos) ctrl.enqueue(t);
        try {
          for (;;) {
            const { value, done } = await reader.read();
            if (done) break;
            ctrl.enqueue(value);
          }
        } catch { /* cliente o NIM cortó a mitad */ }
        ctrl.close();
      },
    });
    return { cuerpo, error: null };
  }

  const REINTENTABLES = new Set([429, 500, 502, 503, 504]);
  // v3.38: la saturación gratuita llega en RACHAS de decenas de segundos
  // (medido 7-ago-2026: 33/32 workers). 2 intentos no bastaban; con 4 y
  // pausa progresiva (8 s → 12 s → 16 s) se aguanta la racha entera y el
  // visitante solo nota unos segundos extra en la primera respuesta.
  const intentosMax = Math.max(1, Number(process.env.NVIDIA_CHAT_RETRIES ?? 4));
  const pausa = (intento: number) => 4_000 + intento * 4_000; // 8 s, 12 s, 16 s…
  let cuerpoFinal: ReadableStream<Uint8Array> | null = null;
  let ultimoFallo = "sin respuesta";
  for (let intento = 1; intento <= intentosMax; intento++) {
    let upstream: Response;
    try {
      upstream = await fetch(`${NIM_BASE_URL}/chat/completions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
          Accept: "text/event-stream",
        },
        signal: AbortSignal.timeout(Number(process.env.NVIDIA_CHAT_TIMEOUT_MS ?? 120_000)),
        body: JSON.stringify({
          model: NIM_MODEL_FAST,
          // El sistema lo firma el servidor; el cliente solo aporta la conversación.
          messages: [{ role: "system", content: sistemaPara(lang) }, ...historial],
          // v3.64 (snippet oficial de Gerard): thinking ON + razonamiento
          // 16384 top-level (dentro de chat_template_kwargs NIM lo ignora —
          // el mismo bug que corregimos en la v3.39 para la radiografía).
          chat_template_kwargs: { enable_thinking: false },
          max_tokens: Number(process.env.NVIDIA_CHAT_MAX_TOKENS ?? 4096),
          // v3.65.2 (medido): el Lightning con temperature 1 inventaba
          // precios («1.000 € de arranque») y añadía emojis a tutiplén.
          // Con 0.7 sigue siendo natural, pero fiel a la TARIFA EXACTA.
          temperature: 0.7,
          top_p: 0.95,
          stream: true,
        }),
      });
    } catch {
      return new Response("NVIDIA NIM inalcanzable o timeout", { status: 502 });
    }

    if (!upstream.ok || !upstream.body) {
      const detail = await upstream.text().catch(() => "");
      ultimoFallo = `error ${upstream.status}`;
      console.error(
        `[aurora] NIM ${upstream.status} (intento ${intento}/${intentosMax}, modelo ${NIM_MODEL_FAST}): ${detail.slice(0, 400)}`
      );
      if (!REINTENTABLES.has(upstream.status) || intento === intentosMax) break;
      await new Promise((r) => setTimeout(r, pausa(intento)));
      continue;
    }

    const { cuerpo, error } = await esperarPrimerFrameSano(upstream);
    if (cuerpo) { cuerpoFinal = cuerpo; break; }
    ultimoFallo = `error en stream: ${(error ?? "").slice(0, 160)}`;
    console.warn(`[aurora] NIM ${ultimoFallo} (intento ${intento}/${intentosMax}, modelo ${NIM_MODEL_FAST})`);
    if (intento === intentosMax) break;
    await new Promise((r) => setTimeout(r, pausa(intento)));
  }

  if (!cuerpoFinal) {
    return new Response(`NIM ${ultimoFallo}`, { status: 502 });
  }

  return new Response(cuerpoFinal, {
    status: 200,
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
      "X-Accel-Buffering": "no",
    },
  });
}
