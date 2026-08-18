// ══ Aurora en el buzón — Fase 3 (v3.94.45) ══
// Usa el modelo omni multimodal del taller (Nemotron 3 Nano Omni, modo
// reasoning) para analizar un correo y devolver: resumen, clasificación,
// urgencia y un borrador de respuesta en el tono de Gerard.
// Degradación elegante: sin key NVIDIA → null (la UI oculta el botón).
import { nimChat, nimKey, NIM_MODEL_ULTRA, NIM_MODEL_FAST } from "@/lib/nim";

export type AuroraCorreo = {
  resumen: string;
  clasificacion: "lead_caliente" | "lead_frio" | "consulta" | "proveedor" | "otro";
  urgencia: "alta" | "media" | "baja";
  siguiente_paso: string;
  borrador: string;
};

const SISTEMA = `Eres Aurora, la asistente del taller de Gerard (WebProDev, Cardedeu). Analizas el correo entrante del buzón hola@webprodev.eu y ayudas a Gerard a responder.

Reglas de la casa (no las rompas nunca):
1. CERO humo: no inventes datos, precios ni promesas que no estén en el correo o en el contexto del taller.
2. Contexto real del taller: webs a medida (plan A 1.200 € pago único), plan B (400 € arranque + 100 €/mes, informe mensual de citas), plan C (400 €/mes con 3 vídeos), Programa Fundador (3 primeras clínicas a 790 €), garantía "90/100 o no la pagas", plazos de 7 días laborables. Radiografía gratuita de la web en 3 minutos.
3. Tono del borrador: cercano, artesano, sin humo, directo, en español (o el idioma del correo recibido). Firma "Gerard" / "WebProDev".
4. Si el correo es de un posible cliente con clínica, clasifícalo como lead y sugiere el siguiente paso (radiografía, presupuesto, llamada).
5. El borrador debe estar listo para enviar: saludo, cuerpo breve y claro, despedida. Sin placeholders tipo [aquí].

Responde SOLO con JSON válido, sin markdown, con estas claves exactas:
{"resumen": "...", "clasificacion": "lead_caliente|lead_frio|consulta|proveedor|otro", "urgencia": "alta|media|baja", "siguiente_paso": "...", "borrador": "..."}`;

export async function analizaCorreo(opts: {
  de: string;
  asunto: string;
  cuerpo: string;
}): Promise<AuroraCorreo | null> {
  if (!nimKey()) return null;
  const cuerpoCortado = opts.cuerpo.slice(0, 6000);
  const mensaje = `Correo recibido en el buzón:
De: ${opts.de}
Asunto: ${opts.asunto}

---
${cuerpoCortado}
---

Analízalo y devuelve el JSON.`;

  try {
    // Omni multimodal con reasoning para el análisis fino; si falla, el
    // modelo rápido como respaldo (misma petición, sin reasoning).
    const resultado = await nimChat({
      model: NIM_MODEL_ULTRA,
      messages: [
        { role: "system", content: SISTEMA },
        { role: "user", content: mensaje },
      ],
      temperature: 0.6,
      top_p: 0.95,
      max_tokens: 2048,
      enableThinking: true,
      reasoningBudget: 4096,
    });
    const json = extraeJson(resultado?.content ?? "");
    if (!json) {
      // respaldo con el modelo rápido (sin reasoning)
      const r2 = await nimChat({
        model: NIM_MODEL_FAST,
        messages: [
          { role: "system", content: SISTEMA },
          { role: "user", content: mensaje },
        ],
        temperature: 0.6,
        top_p: 0.95,
        max_tokens: 1536,
      });
      const j2 = extraeJson(r2?.content ?? "");
      if (!j2) return null;
      return normaliza(j2);
    }
    return normaliza(json);
  } catch (e) {
    console.error("[aurora-mail]", e);
    return null;
  }
}

function extraeJson(s: string): Record<string, unknown> | null {
  if (!s) return null;
  try {
    const limpio = s.replace(/^```(json)?/i, "").replace(/```$/, "").trim();
    const obj = JSON.parse(limpio);
    return obj && typeof obj === "object" ? (obj as Record<string, unknown>) : null;
  } catch {
    const m = s.match(/\{[\s\S]*\}/);
    if (!m) return null;
    try {
      const obj = JSON.parse(m[0]);
      return obj && typeof obj === "object" ? (obj as Record<string, unknown>) : null;
    } catch {
      return null;
    }
  }
}

function normaliza(o: Record<string, unknown>): AuroraCorreo {
  const clasif = ["lead_caliente", "lead_frio", "consulta", "proveedor", "otro"].includes(
    String(o.clasificacion ?? ""),
  )
    ? (o.clasificacion as AuroraCorreo["clasificacion"])
    : "otro";
  const urg = ["alta", "media", "baja"].includes(String(o.urgencia ?? ""))
    ? (o.urgencia as AuroraCorreo["urgencia"])
    : "media";
  return {
    resumen: String(o.resumen ?? ""),
    clasificacion: clasif,
    urgencia: urg,
    siguiente_paso: String(o.siguiente_paso ?? ""),
    borrador: String(o.borrador ?? ""),
  };
}
