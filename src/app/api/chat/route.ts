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

/* v3.99 (07-09-2026, medido): en el runtime Node de Vercel el SSE NO salía — el
   visitante recibía la respuesta entera al final (prueba: build local de
   producción = 3 oleadas a 0,01 / 3,01 / 6,01 s con el mismo código; Vercel = 1
   oleada a los 20,7 s). En Edge el stream sale chunk a chunk, y la llamada a
   NIM sale de una región europea en vez de iad1, que es donde nacían los 13-30
   s de espera del primer token. */
export const runtime = "edge";
// v3.64.1: 60 s no bastan — con el thinking de 16 K del Lightning el primer
// token puede tardar más de un minuto (medido en producción: timeout a los
// 45 s de la llamada → 502). 300 s es el techo de Vercel con Fluid Compute
// (ya lo usa la radiografía); el flujo no cambia: el visitante solo ve la
// burbuja de escritura hasta que llega el stream.
// maxDuration es solo del runtime Node; en Edge se ignora (y el corte real lo
// ponen NVIDIA_CHAT_TIMEOUT_MS y los dos relojes de abajo).
// export const maxDuration = 300;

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
  | A | La web de la clínica | 1.200€ pago único (citas online, asistente 24/7, SEO local, ficha de Google; 90/100 o no la paga) |
  | B | La clínica cuidada | 400€ de arranque + 100€/mes (todo el A + hosting, seguridad, cambios, informe mensual) |
  | C | La clínica y sus redes | 400€/mes (todo el B + 3 vídeos al mes) |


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

  // v3.37 → v3.98: el catálogo gratuito de NIM se satura a rachas (verificado el
  // 7-ago-2026) y lo hace de TRES formas:
  //   a) HTTP 503 «Worker local total request limit reached» en ~0,3 s;
  //   b) HTTP 200 con el error DENTRO del primer frame SSE
  //      (`data: {"error":{"message":"ResourceExhausted…","code":500}}`), que si
  //      se reenvía tal cual deja a Aurora respondiendo en blanco;
  //   c) SILENCIO (medido 07-09-2026 con Gerard mirando): conexión aceptada, 200
  //      bonito, y el primer token tarda 10,5 s… o 53 s habiendo emitido UN
  //      carácter. Contra (c) el diseño viejo no podía nada: solo miraba si el
  //      PRIMER frame era un error y reenviaba el resto, así que el visitante se
  //      comía la burbuja de escritura 34,9 s (medido en producción). Además el
  //      único reintento que había dormía 8 s → 12 s → 16 s, que es exactamente
  //      lo que sumaba esos 30 segundos.
  // Ahora hay dos relojes (NVIDIA_CHAT_TTFT_MS y NVIDIA_CHAT_STALL_MS) y, si lo
  // que hubo fue silencio, el reintento es INMEDIATO: otro worker del mismo
  // catálogo contesta en ~0,5 s. Y si aun así no hay forma, Aurora lo dice con
  // palabras y deriva a Gerard — no deja a nadie esperando.

  const TTFT_MS = Math.max(600, Number(process.env.NVIDIA_CHAT_TTFT_MS ?? 2200));
  const STALL_MS = Math.max(1500, Number(process.env.NVIDIA_CHAT_STALL_MS ?? 6000));

  type Lectura = { tipo: "dato"; value?: Uint8Array; done: boolean } | { tipo: "vencio" };

  /** Lee el SSE hasta ver un delta CON texto, con reloj. Devuelve:
     · { cuerpo } — sano: lo ya leído + el resto, y a partir de aquí con reloj de
       ESTANCIA (si pasan STALL_MS sin un byte se cierra con [DONE] en vez de
       dejar al visitante colgado de la burbuja);
     · { cuerpo: null, error, silencioso: true } — NIM tardó más de TTFT_MS en
       decir algo o cerró sin texto → el bucle reintenta sin dormir;
     · { cuerpo: null, error, silencioso: false } — NIM disfrazó el fallo de 200
       (error dentro del frame) → reintento con pausa. */
  async function esperarPrimerDelta(
    resp: Response
  ): Promise<{ cuerpo: ReadableStream<Uint8Array> | null; error: string | null; silencioso: boolean }> {
    const reader = resp.body!.getReader();
    const dec = new TextDecoder();
    const enc = new TextEncoder();
    const leidos: Uint8Array[] = [];
    let bytes = 0;
    let cola = "";

    const leer = (ms: number): Promise<Lectura> =>
      new Promise<Lectura>((res) => {
        let id: ReturnType<typeof setTimeout> | undefined;
        reader.read().then(
          (r) => { if (id) clearTimeout(id); res({ tipo: "dato", value: r.value, done: !!r.done }); },
          () => { if (id) clearTimeout(id); res({ tipo: "dato", done: true }); }
        );
        id = setTimeout(() => res({ tipo: "vencio" }), ms);
      });

    const abortar = () => reader.cancel().catch(() => {});

    for (;;) {
      const p = await leer(TTFT_MS);
      if (p.tipo === "vencio") {
        await abortar();
        return { cuerpo: null, error: `sin primer token en ${TTFT_MS} ms`, silencioso: true };
      }
      if (p.value) { leidos.push(p.value); bytes += p.value.length; cola += dec.decode(p.value, { stream: true }); }
      for (;;) {
        const corte = cola.indexOf("\n\n");
        if (corte === -1) break;
        const frame = cola.slice(0, corte).trim();
        cola = cola.slice(corte + 2);
        if (frame.includes('\"error\":')) {
          let msg = frame.slice(0, 220);
          try { msg = String(JSON.parse(frame.slice(6))?.error?.message ?? msg); } catch { /* texto plano */ }
          await abortar();
          return { cuerpo: null, error: msg, silencioso: false };
        }
        if (frame.startsWith("data: [DONE]")) { await abortar(); return { cuerpo: null, error: "[DONE] sin texto", silencioso: true }; }
        if (frame.startsWith("data: ") && frame.includes("\"content\":")) {
          try {
            const texto = JSON.parse(frame.slice(6))?.choices?.[0]?.delta?.content;
            if (typeof texto === "string" && texto.length > 0) {
              // El visitante puede cerrar la pestaña a mitad de frase: en ese caso
              // soltamos el reader YA, que cada frame suelto son tokens de Gerard.
              let colgado = false;
              const cuerpo = new ReadableStream<Uint8Array>({
                async start(ctrl) {
                  // Comentario SSE de 1 KB: los parsers lo ignoran (solo leen las
                  // líneas "data:"), pero rompe cualquier búfer intermedio que
                  // espere a tener un bloque grande antes de reenviar.
                  ctrl.enqueue(enc.encode(":".padEnd(1023, " ") + "\n\n"));
                  for (const t of leidos) ctrl.enqueue(t);
                  for (;;) {
                    const q = await leer(STALL_MS);
                    if (colgado) break;
                    if (q.tipo === "vencio") { ctrl.enqueue(enc.encode("\n\ndata: [DONE]\n\n")); break; }
                    if (q.value) ctrl.enqueue(q.value);
                    if (q.done) break;
                  }
                  ctrl.close();
                  await abortar();
                },
                cancel() { colgado = true; },
              });
              return { cuerpo, error: null, silencioso: false };
            }
          } catch { /* frame aún incompleto: seguimos leyendo */ }
        }
      }
      if (p.done) { await abortar(); return { cuerpo: null, error: "stream cerrado sin delta de texto", silencioso: true }; }
      if (bytes > 65536) { await abortar(); return { cuerpo: null, error: "cabecera SSE demasiado larga", silencioso: false }; }
    }
  }


  const REINTENTABLES = new Set([429, 500, 502, 503, 504]);
  // v3.38: la saturación gratuita llega en RACHAS de decenas de segundos
  // (medido 7-ago-2026: 33/32 workers). 2 intentos no bastaban; con 4 y
  // pausa progresiva (8 s → 12 s → 16 s) se aguanta la racha entera y el
  // visitante solo nota unos segundos extra en la primera respuesta.
  // Reloj de reintentos: el silencio se reintenta AL INSTANTE (otro worker del
  // catálogo responde en ~0,5 s; dormir 8 s era lo que convertía un tropiezo en
  // 30 s de espera). El 503/429 sí lleva escalera, pero corta: 2 s → 4 s → 6 s.
  const intentosMax = Math.max(1, Number(process.env.NVIDIA_CHAT_RETRIES ?? 4));
  const pausa = (intento: number, silencioso: boolean) => (silencioso ? 0 : Math.min(2_000 * intento, 6_000));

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
        signal: AbortSignal.timeout(Number(process.env.NVIDIA_CHAT_TIMEOUT_MS ?? 30_000)),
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
      await new Promise((r) => setTimeout(r, pausa(intento, false)));
      continue;
    }

    const { cuerpo, error, silencioso } = await esperarPrimerDelta(upstream);
    if (cuerpo) { cuerpoFinal = cuerpo; break; }
    ultimoFallo = `error en stream: ${(error ?? "").slice(0, 160)}`;
    console.warn(`[aurora] NIM ${ultimoFallo} (intento ${intento}/${intentosMax}, modelo ${NIM_MODEL_FAST}, pausa=${pausa(intento, silencioso)} ms)`);
    if (intento === intentosMax) break;
    await new Promise((r) => setTimeout(r, pausa(intento, silencioso)));
  }

  if (!cuerpoFinal) {
    // Ni un token tras todos los intentos: Aurora no improvisa y no miente. Se
    // lo decimos claro al visitante y le damos el camino que sí funciona. Se
    // responde 200 con el mismo formato SSE que un turno normal para que el dock
    // lo pinte como una respuesta más, con la cabecera x-aurora para diagnosticar.
    const FIJO: Record<string, string> = {
      es: "El asistente del taller está caído en este momento (el modelo al que llama NVIDIA está saturado y no hay forma de sacarle un token). No te hago perder el tiempo: escríbeme a presupuesto@webprodev.eu o al WhatsApp 674 97 97 52 y te contesto yo, Gerard.",
      ca: "L'assistent del taller està caigut ara mateix (el model al qual truca NVIDIA està saturat i no li trec ni un token). No et faig perdre el temps: escriu-me a presupuesto@webprodev.eu o al WhatsApp 674 97 97 52 i et responc jo, el Gerard.",
      en: "The studio's assistant is down right now (the NVIDIA model it calls is saturated — not a single token). I won't waste your time: email presupuesto@webprodev.eu or WhatsApp +34 674 97 97 52 and I'll answer myself — Gerard.",
      it: "L'assistente del laboratorio è giù in questo momento (il modello NVIDIA che chiama è saturo, non esce un token). Non ti faccio perdere tempo: scrivi a presupuesto@webprodev.eu o su WhatsApp al 674 97 97 52 e ti rispondo io, Gerard.",
      de: "Der Assistent des Ateliers ist gerade nicht erreichbar (das aufgerufene NVIDIA-Modell ist überlastet, kein einziges Token). Ich hole dich nicht vom Stamm: Mail an presupuesto@webprodev.eu oder WhatsApp +34 674 97 97 52 — antworte ich, Gerard.",
      fr: "L'assistant de l'atelier est en panne là tout de suite (le modèle NVIDIA appelé est saturé, pas un seul token). Je ne te fais pas perdre de temps : écris à presupuesto@webprodev.eu ou sur WhatsApp au 674 97 97 52 et je te réponds moi-même, Gerard.",
    };
    const texto = FIJO[lang] ?? FIJO.es;
    const payload = JSON.stringify({
      id: "aurora-estatico", object: "chat.completion.chunk", created: Math.floor(Date.now() / 1000),
      model: "webprodev/estatico", choices: [{ index: 0, delta: { role: "assistant", content: texto }, finish_reason: "stop" }],
    });
    const cuerpo = new ReadableStream<Uint8Array>({
      start(c) { c.enqueue(new TextEncoder().encode(`data: ${payload}\n\ndata: [DONE]\n\n`)); c.close(); },
    });
    console.error(`[aurora] respuesta fija tras ${intentosMax} intentos: ${ultimoFallo.slice(0, 120)}`);
    return new Response(cuerpo, {
      status: 200,
      headers: {
        "Content-Type": "text/event-stream; charset=utf-8",
        "Cache-Control": "no-store, no-transform",
        Connection: "keep-alive",
        "X-Accel-Buffering": "no",
        "X-Aurora": `fijo; motivo="${ultimoFallo.slice(0, 90).replace(/[\r\n"]/g, " ")}"`,
      },
    });
  }

  return new Response(cuerpoFinal, {
    status: 200,
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-store, no-transform",
      Connection: "keep-alive",
      "X-Accel-Buffering": "no",
    },
  });
}
