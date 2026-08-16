// ══ guionIA — el copy del audio, escrito por IA (v3.94.23, Gerard) ═════
// Requisitos de Gerard:
//   1. Sonar amable, paciente, cariñoso, cercano, humano a nivel emocional,
//      artesano.
//   2. Tono de comunicación de la web (artesano de pueblo, sin humo, de tú).
//   3. Dejes de comunicación humana (pausas, dudas naturales, énfasis).
//   4. Muletillas en su justa medida (mmm…, ehem…, mira…) — sin pasarse:
//      profesional y confiado.
//   5. Audio/copy lo más realista posible con los TAGS de Eleven v3
//      ([clears throat], [smiles]…) — sutiles, 1-2 por guion.
// Modelo: z-ai/glm-5.2 (NVIDIA NIM) — verificado disponible.
// El guion es lo que se LEERÁ (TTS): frases cortas, para hablar, no para
// leer. Fallback determinista si la IA no responde.
import { nimChat } from "./nim";
import { tr, type Lang } from "./i18n";
import type { ResultadoCalc } from "./presupuesto";

export const NIM_MODEL_GUION = process.env.NIM_MODEL_GUION ?? "z-ai/glm-5.2";

const REGLAS = `Eres Gerard, el artesano de las webs de Cardedeu, y vas a GRABAR una nota de voz para alguien que acaba de pedirte un plan (o un diagnóstico) en tu web. Escribes EXACTAMENTE lo que dirás en voz alta — nada de estructura de correo, nada de encabezados.

REGLAS DURAS:
- Tono: amable, paciente, cercano, humano a nivel emocional, artesano de pueblo. CERO humo, CERO frases de agencia, CERO tecnicismos.
- Dejes humanos: pausas naturales con "…", alguna duda real ("a ver…", "déjame que te lo cuente…"), énfasis hablado. NADA de parrafadas.
- Muletillas: en SU JUSTA MEDIDA (1-2 máximo): "mmm…", "ehem…", "mira…". Debe seguir sonando profesional y confiado — las muletillas son sal, no el plato.
- Tags de Eleven v3: 1-2 como mucho, sutiles y donde cambie la actuación: [clears throat] al empezar a hablar, [smiles] o [chuckles] en un momento cálido. NUNCA uno por frase.
- Longitud: 250-500 caracteres (unos 30-40 segundos al hablar). Frases cortas.
- Escríbelo para HABLAR: lo que dirías por WhatsApp con el móvil en la mano, no un texto para leer.
- Idioma: el del visitante, natural (sin calcos).
- NO uses comillas ni paréntesis. NO menciones precios con decimales raros: usa el formato que te den.
- Empieza con el saludo con su nombre (si lo hay). Termina invitando a escribirle (WhatsApp) de forma natural y sin presión.

TAGS DISPONIBLES de Eleven v3 (úsalos con moderación): [clears throat], [smiles], [chuckles], [sighs], [whispers], [excited], [curious], [sarcastic], [exhales].`;

const EJEMPLO = `Ejemplo (para un plan C1 de clínica dental, nombre Marta):
"Hola Marta, soy Gerard, de WebProDev. [clears throat] Mmm… he visto lo que has calculado… y te he preparado el plan C1: la web a medida con el asistente que contesta de noche, y los dos vídeos al mes. Te lo he dejado explicado con calma en tu correo. Mira… si te encaja, escríbeme y lo cerramos sin compromiso."`;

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
      temperature: 0.9,
      top_p: 0.95,
      max_tokens: 700,
      enableThinking: false,
      timeoutMs: 30_000,
      messages: [
        { role: "system", content: REGLAS + "\n\n" + EJEMPLO },
        {
          role: "user",
          content:
            `Escribe el guion de la nota de voz en ${lang === "es" ? "castellano natural" : lang === "ca" ? "catalán natural" : lang === "en" ? "inglés natural" : lang === "it" ? "italiano natural" : lang === "de" ? "alemán natural" : "francés natural"}. Solo el texto del guion, sin nada más.\n\nDATOS:\n${datos.join("\n") || "(sin datos extra)"}`,
        },
      ],
    });
    const guion = r.content.replace(/```/g, "").trim().slice(0, 600);
    if (!guion || guion.length < 60) return null;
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
