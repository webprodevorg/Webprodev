// ══ NVIDIA NIM — cliente compartido del taller ═══════════════════════════
// Un solo sitio para hablar con integrate.api.nvidia.com:
//   · Aurora (chat)             → modelo RÁPIDO, respuesta corta y al punto.
//   · La radiografía (análisis) → modelo ULTRA, exhaustivo, con tool calling.
// Todo con overrides por variables de entorno y degradación elegante sin key.

export const NIM_BASE_URL = (
  process.env.NVIDIA_BASE_URL ?? "https://integrate.api.nvidia.com/v1"
).replace(/\/$/, "");

/** Chat (Aurora): v3.64 — Nemotron 3.5 Lightning 30B-A3B (orden de Gerard,
   11-ago-2026): MoE híbrido Mamba-2, 3B activos, contexto 1M, pensado para
   agentes; sampling recomendado por NVIDIA: temp 1.0 / top_p 0.95. El
   antiguo Nemotron 3 Ultra queda para quien lo quiera vía NVIDIA_MODEL. */
export const NIM_MODEL_FAST =
  process.env.NVIDIA_MODEL ?? "nvidia/nemotron-3.5-lightning-30b-a3b";

/** Análisis exhaustivo (radiografía): v3.64 — Nemotron 3 Nano Omni
   (orden de Gerard): multimodal (imagen/vídeo/audio/texto), 30B A3B,
   modo reasoning. Best practices NVIDIA: temp 0.6 · top_p 0.95 ·
   reasoning_budget 16384 · max_tokens 20480 (65536 es el techo del
   modelo, pero el presupuesto de 300 s de la ruta manda). */
export const NIM_MODEL_ULTRA =
  process.env.NVIDIA_MODEL_ULTRA ?? "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning";

export function nimKey(): string | null {
  return process.env.NVIDIA_API_KEY ?? process.env.AI_API_KEY ?? null;
}

export type NimTool = {
  type: "function";
  function: {
    name: string;
    description: string;
    parameters: Record<string, unknown>;
  };
};

export type NimToolCall = {
  id: string;
  type: "function";
  function: { name: string; arguments: string };
};

export type NimResult = {
  content: string;
  toolCalls: NimToolCall[];
  raw: unknown;
};

/** Llamada NO-streaming a NIM (compatible OpenAI), con tool calling opcional. */
export async function nimChat(opts: {
  model: string;
  messages: { role: string; content: string | null; tool_call_id?: string; tool_calls?: unknown }[];
  temperature?: number;
  top_p?: number;
  max_tokens?: number;
  enableThinking?: boolean;
  reasoningBudget?: number;
  tools?: NimTool[];
  timeoutMs?: number;
}): Promise<NimResult> {
  const key = nimKey();
  if (!key) throw new Error("NIM_SIN_CLAVE");

  const body: Record<string, unknown> = {
    model: opts.model,
    messages: opts.messages,
    temperature: opts.temperature ?? 0.6,
    top_p: opts.top_p ?? 1,
    max_tokens: opts.max_tokens ?? 1024,
    stream: false,
  };
  if (opts.enableThinking !== undefined) {
    body.chat_template_kwargs = { enable_thinking: opts.enableThinking };
    // v3.39: reasoning_budget es parámetro TOP-LEVEL del API (snippet oficial
    // de build.nvidia.com). Dentro de chat_template_kwargs NIM lo IGNORABA en
    // silencio — bug heredado de v3.36: la radiografía pensaba, sí, pero sin
    // el techo de presupuesto que pedía Gerard. Corregido el 7-ago-2026.
    if (opts.enableThinking && opts.reasoningBudget) {
      body.reasoning_budget = opts.reasoningBudget;
    }
  }
  if (opts.tools?.length) {
    body.tools = opts.tools;
    body.tool_choice = "auto";
  }

  // v3.37: el catálogo gratuito de NIM se satura a rachas —verificado el
  // 7-ago-2026: 503 «Worker local total request limit reached» en ~0,3 s,
  // varias veces seguidas, y luego deja pasar—. Se reintenta SOLO ante esos
  // fallos instantáneos; una llamada que muere por timeout es que estaba
  // generando de verdad → no se reintenta, se declara y cubre el fallback.
  const REINTENTABLES = new Set([429, 500, 502, 503, 504]);
  let ultimoError: Error | null = null;

  for (let intento = 1; intento <= 3; intento++) {
    const res = await fetch(`${NIM_BASE_URL}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${key}`,
      },
      signal: AbortSignal.timeout(opts.timeoutMs ?? 45000),
      body: JSON.stringify(body),
    });

    if (res.ok) {
      const json = await res.json();
      const msg = json?.choices?.[0]?.message ?? {};
      return {
        content: typeof msg.content === "string" ? msg.content : "",
        toolCalls: Array.isArray(msg.tool_calls) ? msg.tool_calls : [],
        raw: json,
      };
    }

    const detail = await res.text().catch(() => "");
    ultimoError = new Error(`NIM_${res.status}:${detail.slice(0, 300)}`);
    if (!REINTENTABLES.has(res.status) || intento === 3) throw ultimoError;
    const espera = intento * 8_000; // 8 s, luego 16 s
    console.warn(
      `[nim] HTTP ${res.status} (intento ${intento}/3, modelo ${opts.model}) — reintento en ${espera / 1000}s`
    );
    await new Promise((r) => setTimeout(r, espera));
  }
  throw ultimoError ?? new Error("NIM_ERROR_DESCONOCIDO");
}
