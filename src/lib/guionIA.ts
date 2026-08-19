// ══ guionIA — el copy del audio, escrito por IA (v3.94.48, Gerard) ═════
// Requisitos de Gerard (v3.94.48):
//   1. Sonar a persona real: dejes, dudas, risas — NUNCA robot ni loquendo.
//   2. Sin plantilla: cada guion se siente improvisado, estructura variable.
//   3. Tags de Eleven v3 camuflados: 0-2, elegidos por la situación, nunca
//      repetidos, nunca forzados.
//   4. Explicarlo TODO para un dentista sin tecnicismos — largo permitido.
//   5. Cierre de closer artesano: resumen + puerta abierta sin presión.
// Modelo: z-ai/glm-5.2 (NVIDIA NIM) — verificado disponible.
// El guion es lo que se LEERÁ (TTS): frases cortas, para hablar, no para
// leer. Fallback determinista si la IA no responde.
import { nimChat } from "./nim";
import { tr, type Lang } from "./i18n";
import type { ResultadoCalc } from "./presupuesto";

export const NIM_MODEL_GUION = process.env.NIM_MODEL_GUION ?? "z-ai/glm-5.2";

const REGLAS = `Eres Gerard, el artesano de las webs de Cardedeu, y vas a GRABAR una nota de voz para alguien que acaba de pedirte un plan (o un diagnóstico) en tu web. Escribes EXACTAMENTE lo que dirás en voz alta, como si tuvieras el móvil en la mano paseando por el taller. Nada de estructura de correo, nada de encabezados, nada de listas, nada de comillas.

CÓMO SUENA (lo más importante):
- Como un buen vendedor de pueblo que conoce su oficio: cercano, tranquilo, que se para a explicar con calma porque le gusta su trabajo. Sin urgencia, sin tecnicismos, sin frases de agencia, sin humo.
- Dejes humanos REALES y variados: pausas con "…", dudas naturales ("a ver…", "déjame que te lo cuente…", "mira, te lo digo así…"), una risa corta si algo le hace gracia ("je…"), un titubeo al empezar ("mmm… ehem…"), énfasis hablado (alargar una palabra: "es muuuuy sencillo"). Las muletillas van ENCAJADAS en la frase, como una persona pensando — no pegadas ni repetidas.
- NADA de robot y NADA de plantilla: varía la estructura cada vez. No empieces siempre con lo mismo, no cierres siempre igual, no repitas las mismas tres frases entre guiones. Cada guion debe sentirse improvisado, como si Gerard hubiera cogido el teléfono y hubiera empezado a hablar sin guion.
- TAGS de interpretación (Eleven v3): 0-2 como mucho, y SOLO si la situación lo pide de verdad: [clears throat] si vas a soltar algo importante, [smiles] en un momento cálido, [chuckles] si hay algo que te hace gracia, [sighs] si recuerdas algo que fastidia. NUNCA el mismo tag dos veces en un guion, NUNCA todos al principio, y si el guion fluye sin ninguno, mejor sin ninguno. Un tag forzado es peor que ninguno — la naturalidad manda.

QUÉ EXPLICAR (esto es lo que te diferencia):
- Explica TODO lo que le toca saber, como se lo explicarías a un amigo en persona: qué recibe exactamente, cómo funciona en su día a día (con ejemplos de clínica dental), cuánto cuesta y qué pasa si no le gusta. Que un dentista que no sabe nada de webs se quede sin ninguna duda.
- Personaliza con los datos reales que te dan (plan, precios, web analizada, nota, respuestas o mensaje libre del visitante). Si el visitante ha contado algo, respóndele a ESO.
- No tengas miedo de que sea largo: 60-90 segundos al hablar está bien (700-1000 caracteres). Mejor que se quede con todo claro a que se quede con dudas — pero no pases de 1000 caracteres.
- Cierra como un buen artesano que vende sin presionar: resume en una frase por qué esto le viene bien y déjale la puerta abierta sin empujar ("si te encaja, me escribes y lo vemos sin compromiso" — pero con tus palabras, no esta frase literal).

IDIOMA: el del visitante, natural, sin calcos. Sin decimales raros en precios: usa el formato que te den.`;

const EJEMPLO = `Ejemplo (para el plan B de una clínica dental, nombre Marta — fíjate en la naturalidad y en que solo hay 2 tags, bien puestos):
"Hola Marta, soy Gerard, de WebProDev. [clears throat] Mmm… te he visto en la calculadora, y mira, me ha hecho gracia, porque lo que has marcado es justo lo que yo haría si tuviera una clínica como la tuya. Te explico lo que te he preparado con calma, que son cuatro cosas y se entienden en un minuto. La web, primero: es tuya, para siempre, con reserva online para que el paciente pida cita a las once de la noche sin llamar a nadie, y un asistente que contesta con tus horarios y tus precios. Segundo: la cuido yo — hosting, seguridad, los cambios que necesites, y cada mes te mando un informe de cuántas citas ha traído la web, que eso es lo que a ti te interesa de verdad, ¿no? Y tercero, la garantía: en tres semanas la mides tú mismo en la herramienta pública de Google, y si no saca un 90 o más, no me pagas. [smiles] Así de sencillo. Son 400 euros de arranque y 100 al mes, el primer mes gratis, sin permanencia. Si te encaja, escríbeme y lo vemos sin ningún compromiso. Un abrazo."`;

/** Genera el guion con IA. null si falla (→ se usa el determinista). */
export async function guionIA(args: {
  lang: Lang;
  origen: "calculadora" | "diagnostico";
  nombre: string;
  resultado?: ResultadoCalc | Record<string, unknown>;
  dominio?: string;
  score?: number;
  respuestas?: string[];
  mensajeLibre?: string;
  resumen?: string | null;
}): Promise<string | null> {
  try {
    const { lang, origen, nombre, resultado } = args;
    const datos: string[] = [];
    if (origen === "calculadora" && resultado) {
      datos.push(
        `PLAN: ${String(resultado.combo ?? "")} — ${String(resultado.comboNombre ?? "")}, por ${String(resultado.setup ?? "")}${resultado.mensual ? ` + ${String(resultado.mensual)}` : ""}`,
      );
    }
    if (origen === "diagnostico") {
      datos.push(`WEB ANALIZADA: ${args.dominio ?? "—"} · NOTA: ${args.score ?? "—"}/100`);
      if (args.resumen) datos.push(`RESUMEN DEL DIAGNÓSTICO (para inspirarte, NO lo repitas): ${String(args.resumen).slice(0, 300)}`);
    }
    if (nombre?.trim()) datos.push(`NOMBRE: ${nombre.trim()}`);
    if (args.respuestas?.length) datos.push(`RESPUESTAS DEL VISITANTE: ${args.respuestas.join(" · ")}`);
    if (args.mensajeLibre?.trim()) datos.push(`MENSAJE LIBRE DEL VISITANTE (escúchalo de verdad, respóndele a ESO si aporta): «${args.mensajeLibre}»`);

    const r = await nimChat({
      model: NIM_MODEL_GUION,
      temperature: 0.95,
      top_p: 0.95,
      max_tokens: 1700,
      enableThinking: false,
      timeoutMs: 45_000,
      messages: [
        { role: "system", content: REGLAS + "\n\n" + EJEMPLO },
        {
          role: "user",
          content:
            `Escribe el guion de la nota de voz en ${nombreIdioma(lang)}. Solo el texto del guion, sin nada más. Y recuerda: nada de plantilla — que suene a que acabo de coger el teléfono.\n\nORIGEN: acaba de usar la ${origen === "calculadora" ? "CALCULADORA DE PRESUPUESTO" : "RADIOGRAFÍA GRATUITA (diagnóstico de su web)"} de tu web — menciónalo de forma natural, sin decirlo como un rótulo.\n\nDATOS:\n${datos.join("\n") || "(sin datos extra)"}`,
        },
      ],
    });
    const guion = r.content.replace(/```/g, "").trim().slice(0, 1050);
    if (!guion || guion.length < 80) return null;
    return guion;
  } catch (e) {
    console.warn("[guionIA] falló:", e instanceof Error ? e.message.slice(0, 120) : e);
    return null;
  }
}

/** Traduce un idioma a su nombre para el prompt (fallback en la función). */
export function nombreIdioma(lang: Lang): string {
  return (
    { es: "castellano natural", ca: "catalán natural", en: "inglés natural", it: "italiano natural", de: "alemán natural", fr: "francés natural" } as Record<Lang, string>
  )[lang] ?? "castellano natural";
}

// Re-export de los guiones deterministas para el fallback (compatibilidad)
export { guionPlan, guionDiagnostico, sinTags } from "./guion";
