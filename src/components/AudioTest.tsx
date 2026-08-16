"use client";
// Prueba del "truco ElevenLabs" desde webprodev.eu (v3.94.1)
// El endpoint anónimo de ElevenLabs exige un token hCaptcha emitido con el
// sitekey de elevenlabs.io. Esta página intenta el flujo completo desde
// NUESTRO dominio para ver si el sitekey acepta hostnames ajenos.
// Si "FUNCIONA" → se integra en el formulario. Si no → el truco solo vale
// desde elevenlabs.io y la vía real es la API con clave.
import { useState } from "react";

const SITEKEY = "8e58fe8c-1a48-4f94-88ae-8e90b586a192";
const VOZ = "G17SuINrv2H9FC6nvetn";
const ENDPOINT = `https://api.elevenlabs.io/v1/text-to-speech/${VOZ}/stream/with-timestamps/anonymous`;
const TEXTO = "Hola Marta, soy Gerard, de WebProDev. Esta es la prueba de voz de ElevenLabs desde mi propia web.";

type Paso = { n: string; estado: "ok" | "error" | "info"; detalle: string };

export default function AudioTest() {
  const [pasos, setPasos] = useState<Paso[]>([]);
  const [probando, setProbando] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);

  const add = (p: Paso) => setPasos((x) => [...x, p]);

  const probar = async () => {
    setProbando(true);
    setPasos([]);
    setAudioUrl(null);

    // 1) cargar hcaptcha
    add({ n: "1", estado: "info", detalle: "Cargando hCaptcha…" });
    try {
      await new Promise<void>((res, rej) => {
        if ((window as any).hcaptcha) return res();
        const s = document.createElement("script");
        s.src = "https://js.hcaptcha.com/1/api.js?render=explicit";
        s.onload = () => res();
        s.onerror = () => rej(new Error("no carga js.hcaptcha.com"));
        document.head.appendChild(s);
      });
      await new Promise<void>((res) => setTimeout(res, 1200));
      add({ n: "1", estado: "ok", detalle: "hCaptcha cargado." });
    } catch (e) {
      add({ n: "1", estado: "error", detalle: String(e) });
      setProbando(false);
      return;
    }

    // 2) render + execute
    try {
      add({ n: "2", estado: "info", detalle: "Ejecutando reto invisible con el sitekey de ElevenLabs…" });
      const cont = document.createElement("div");
      cont.id = "cap-tmp";
      document.body.appendChild(cont);
      const wid = (window as any).hcaptcha.render(cont, { sitekey: SITEKEY, size: "invisible" });
      const tok = await Promise.race([
        (window as any).hcaptcha.execute(wid, { async: true }),
        new Promise((_, rej) => setTimeout(() => rej(new Error("timeout 20s (hCaptcha no responde — IP bloqueada o hostname no permitido)")), 20000)),
      ]);
      cont.remove();
      // v3.94.4: con {async:true} hCaptcha devuelve {response, key} — el token es `response`
      const token = typeof tok === "string" ? tok : (tok?.response ?? "");
      if (!token) {
        add({ n: "2", estado: "error", detalle: "hCaptcha no devolvió token: " + JSON.stringify(tok).slice(0, 120) });
        setProbando(false);
        return;
      }
      add({ n: "2", estado: "ok", detalle: "Token obtenido: " + String(token).slice(0, 30) + "…" });

      // 3) llamar al endpoint anónimo
      add({ n: "3", estado: "info", detalle: "Llamando a api.elevenlabs.io (endpoint anónimo)…" });
      const r = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: TEXTO, model_id: "eleven_flash_v2_5", hcaptcha_token: token }),
      });
      if (!r.ok) {
        const det = (await r.text()).slice(0, 300);
        add({ n: "3", estado: "error", detalle: `HTTP ${r.status}: ${det}` });
        setProbando(false);
        return;
      }
      const blob = await r.blob();
      const url = URL.createObjectURL(blob);
      setAudioUrl(url);
      add({ n: "3", estado: "ok", detalle: `AUDIO GENERADO (${blob.size} bytes). Escúchalo abajo.` });
    } catch (e) {
      add({ n: "2", estado: "error", detalle: String(e) });
    }
    setProbando(false);
  };

  return (
    <main className="mx-auto max-w-2xl px-6 py-24">
      <p className="lbl text-ochre">prueba técnica · no indexada</p>
      <h1 className="mt-3 font-sans text-3xl font-medium">¿Funciona el truco de ElevenLabs desde esta web?</h1>
      <p className="mt-4 font-mono text-[13.5px] leading-relaxed text-mute">
        Esta página intenta generar un audio con el flujo anónimo de ElevenLabs (el mismo del widget de su landing)
        pero ejecutado desde <b>webprodev.eu</b>. Ábrela desde casa (no con VPN ni desde el trabajo) y pulsa el botón.
      </p>
      <button
        onClick={probar}
        disabled={probando}
        className="mt-6 rounded-full bg-ink px-6 py-3 font-mono text-[13px] text-paper disabled:opacity-50"
      >
        {probando ? "Probando… (hasta 20 s)" : "Probar truco ElevenLabs"}
      </button>

      {pasos.length > 0 && (
        <ul className="mt-8 space-y-3">
          {pasos.map((p, i) => (
            <li key={i} className={`rounded-lg border p-4 font-mono text-[13px] leading-relaxed ${
              p.estado === "ok" ? "border-green-600/40 bg-green-50 text-green-900"
              : p.estado === "error" ? "border-red-600/40 bg-red-50 text-red-900"
              : "border-ink/15 bg-paper text-mute"}`}
            >
              <span className="font-semibold">{p.n}.</span> {p.estado === "ok" ? "✓" : p.estado === "error" ? "✕" : "…"} {p.detalle}
            </li>
          ))}
        </ul>
      )}

      {audioUrl && (
        <div className="mt-6 rounded-xl border border-green-600/40 bg-green-50 p-5">
          <p className="font-sans text-lg font-medium text-green-900">¡FUNCIONA! 🎉</p>
          <audio src={audioUrl} controls className="mt-3 w-full" />
          <p className="mt-2 font-mono text-[12.5px] text-green-800">
            Si oyes la voz → el truco vale desde tu dominio y lo integro en el formulario.
          </p>
        </div>
      )}
    </main>
  );
}
