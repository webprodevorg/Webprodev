// ══ Visión sobre la captura real (v3.48, pedido de Gerard) ═══════════════
// «Sería bueno analizar capturas de pantalla para saber no solo el código
// sino CÓMO QUEDA» — p.ej. un titular enorme que no está declarado como H1
// (caso real de la óptica, hoy). Pipeline:
//   1. Firecrawl scrape con formatos:["screenshot"] (render JS real; misma
//      llamada del scraper, sin formato extra = sin gasto adicional).
//   2. La captura (data URL) → modelo de visión de NIM
//      (NVIDIA_VISION_MODEL, llama-3.2-11b-vision por defecto; medido el
//      8-ago-2026: ~9 s y JSON limpio con la web de la óptica).
//   3. JSON pequeño con estrías honestas (null/false si no está claro).
// Honestidad del taller: esto es APOYO VISUAL, no prueba — puede
// equivocarse, y así se le dice a la IA redactora y al paso en vivo.
// Falla limpio a null si falta clave, cuota o servicio: la radiografía
// sigue entera sin depender de una ojeada.
import { nimKey, NIM_BASE_URL } from "./nim";
import type { Vision } from "./audit";

export async function analizaCaptura(finalUrl: string): Promise<Vision | null> {
  const fc = process.env.FIRECRAWL_API_KEY;
  const nk = nimKey();
  if (!fc || !nk || process.env.SCRAPER_OFF === "1") return null;
  try {
    // 1) La captura real: render JS de verdad (Firecrawl), primer viewport.
    //    waitFor 3,5 s: muchas webs abren con intro/splash/preloader (la
    //    propia webprodev.eu enseña 3 s de «W WEBPRODEV») — capturar antes
    //    es mirar el telón, no la obra. Medido el 8-ago-2026.
    const r = await fetch("https://api.firecrawl.dev/v1/scrape", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${fc}` },
      body: JSON.stringify({ url: finalUrl, formats: ["screenshot"], waitFor: 3500 }),
      signal: AbortSignal.timeout(30_000),
      cache: "no-store",
    });
    if (!r.ok) {
      console.warn(`[vision] firecrawl HTTP ${r.status}`);
      return null;
    }
    const j = await r.json();
    const shot = j?.data?.screenshot;
    if (typeof shot !== "string" || !shot.startsWith("http")) return null;

    // 2) Descarga la captura y la pasa como data URL al modelo de visión.
    const img = await fetch(shot, { signal: AbortSignal.timeout(15_000), cache: "no-store" });
    if (!img.ok) return null;
    const buf = Buffer.from(await img.arrayBuffer());
    if (buf.byteLength < 1_000 || buf.byteLength > 7_500_000) return null; // rara o demasiado pesada
    const dataUrl = `data:image/png;base64,${buf.toString("base64")}`;

    // v3.64 (Gerard): la visión pasa al mismo Nemotron 3 Nano Omni del
    // diagnóstico (multimodal: texto+imagen en una sola llamada, sin el
    // llama-3.2-11b aparte). Modo INSTRUCT (enable_thinking false, temp
    // 0.2 — best practices NVIDIA): el vistazo es un JSON de 5 campos;
    // pensar 16 K tokens antes para eso sería regalar un minuto de espera.
    // Si algún día el omni no aceptara imágenes, se vuelve al llama-3.2-11b
    // con NVIDIA_VISION_MODEL (fallback limpio a null, nunca rompe).
    const modelo = process.env.NVIDIA_VISION_MODEL ?? "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning";
    const vr = await fetch(`${NIM_BASE_URL}/chat/completions`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${nk}` },
      signal: AbortSignal.timeout(Number(process.env.NVIDIA_VISION_TIMEOUT_MS ?? 60_000)),
      body: JSON.stringify({
        model: modelo,
        temperature: 0.2,
        max_tokens: 320,
        stream: false,
        chat_template_kwargs: { enable_thinking: false },
        messages: [
          {
            role: "system",
            content:
              "Eres una lupa honesta que describe SOLO lo que se ve en la captura de una web. " +
              "Si algo no está claro, pon null o false: nunca lo supongas. Responde ÚNICAMENTE " +
              "con el JSON pedido, sin markdown ni texto extra.",
          },
          {
            role: "user",
            content: [
              {
                type: "text",
                text:
                  "Captura real (primer vistazo) de la web de un negocio. Responde SOLO con un JSON " +
                  "con exactamente estas claves: {\"titular_grande_visible\": true/false, " +
                  "\"texto_del_titular\": string|null (el titular más grande que se lea, tal cual, " +
                  "o null si no se lee ninguno), \"formulario_visible\": true/false (campos de un " +
                  "formulario a la vista, no un simple botón), \"chat_flotante_visible\": true/false " +
                  "(burbuja o botón de chat/asistente), \"que_negocio_es\": string|null (tipo de " +
                  "negocio en castellano, p.ej. \"óptica\", o null si no está claro)}",
              },
              { type: "image_url", image_url: { url: dataUrl } },
            ],
          },
        ],
      }),
    });
    if (!vr.ok) {
      const det = await vr.text().catch(() => "");
      console.warn(`[vision] NIM HTTP ${vr.status} · ${det.slice(0, 160)}`);
      return null;
    }
    const vj = await vr.json();
    const txt: string = vj?.choices?.[0]?.message?.content ?? "";
    const m = txt.match(/\{[\s\S]*\}/);
    if (!m) return null;
    const p = JSON.parse(m[0]);
    const str = (x: unknown) => (typeof x === "string" && x.trim() ? x.trim().slice(0, 120) : null);
    return {
      titularGrande: p.titular_grande_visible === true,
      titularTexto: str(p.texto_del_titular),
      formularioVisible: p.formulario_visible === true,
      chatVisible: p.chat_flotante_visible === true,
      negocio: str(p.que_negocio_es),
    };
  } catch (e) {
    console.warn("[vision] fallo:", e instanceof Error ? e.message.slice(0, 140) : e);
    return null;
  }
}
