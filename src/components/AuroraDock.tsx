"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { EASE } from "./fx";
import { useLang } from "@/lib/useLang";
import { tr, type Lang } from "@/lib/i18n";
import { limpiaThink, renderMdChat } from "@/lib/mdchat";

/* ── Aurora — widget flotante discreto + drawer lateral ──────────────
   v3.16: el dock pesado murió y Aurora pasó a vivir en un drawer
   hermano del menú (spring 400/49, vidrio del tema).
   v3.17 (Gerard: «ha de haber un widget de IA Aurora, botón flotante,
   que siga la estética pero que no estorbe ni sea pesado»):
   · VUELVE el botón flotante — pero en versión discreta de la casa:
     píldora de vidrio con hairline y un punto de acento, «Aurora ✳».
     Nada de tarjetas, badges ni balanceos: una píldora quieta.
   · Modo antiestorbo: al BAJAR leyendo se retira sola (como la Nav) y
     reaparece al subir; con el panel abierto no existe.
   · El panel sigue siendo el DRAWER (no una burbuja popup: entra desde
     la derecha, telón con blur, ESC para salir, scroll bloqueado).
   · Disparadores: la píldora, «Aurora ✳» de la barra y la entrada del
     menú móvil — todos abren el mismo drawer.
   · Honesta: se presenta como demo y deriva al WhatsApp de Gerard;
     rápida: perfil ligero del modelo; carga diferida (0 KB iniciales). */

export const AURORA_EVENTO = "wpd:aurora";

type Msg = { de: "tu" | "aurora"; texto: string };

/* v3.22: todo el chrome de Aurora en los 6 idiomas. */
const RAPIDAS: Record<Lang, string[]> = {
  es: [
    "¿Cuánto cuesta una web para mi negocio?",
    "¿Qué hace exactamente Aurora en una web?",
    "¿Trabajas con negocios fuera de Barcelona?",
  ],
  ca: [
    "Quant costa un web per al meu negoci?",
    "Què fa exactament l'Aurora en un web?",
    "Treballes amb negocis fora de Barcelona?",
  ],
  en: [
    "How much does a website for my business cost?",
    "What exactly does Aurora do on a website?",
    "Do you work with businesses outside Barcelona?",
  ],
  it: [
    "Quanto costa un sito per la mia attività?",
    "Cosa fa esattamente Aurora in un sito?",
    "Lavori con attività fuori Barcellona?",
  ],
  de: [
    "Was kostet eine Website für meinen Betrieb?",
    "Was genau macht Aurora auf einer Website?",
    "Arbeitet ihr auch mit Betrieben außerhalb Barcelonas?",
  ],
  fr: [
    "Combien coûte un site pour mon commerce ?",
    "Que fait exactement Aurora sur un site ?",
    "Tu travailles aussi avec des commerces hors de Barcelone ?",
  ],
};

function saludo(lang: Lang): Msg {
  return {
    de: "aurora",
    texto: tr(lang,
      "Hola, soy Aurora — la de esta casa. Pregúntame por precios, plazos o por lo que haría en la web de tu negocio. Corto y al grano, que para charlas largas está Gerard.",
      "Hola, sóc l'Aurora — la de la casa. Pregunta'm per preus, terminis o pel que faria al web del teu negoci. Curt i anant al gra, que per a xerrades llargues hi ha en Gerard.",
      "Hi, I'm Aurora — the one from this workshop. Ask me about prices, timelines or what I'd do on your business website. Short and to the point — for long chats there's Gerard.",
      "Ciao, sono Aurora — quella di casa. Chiedimi di prezzi, tempi o di cosa farei nel sito della tua attività. Breve e dritta al punto: per le chiacchiere lunghe c'è Gerard.",
      "Hallo, ich bin Aurora — die vom Haus. Frag mich nach Preisen, Abläufen oder was ich auf der Website deines Betriebs tun würde. Kurz und auf den Punkt — für lange Gespräche ist Gerard da.",
      "Salut, je suis Aurora — celle de la maison. Demande-moi les prix, les délais ou ce que je ferais sur le site de ton commerce. Court et direct — pour les longues discussions, il y a Gerard."),
  };
}

const ERROR_TXT: Record<Lang, string> = {
  es: "Aurora no ha podido contestar ahora (si estás en la preview, aún falta su clave en el servidor). Mientras tanto:",
  ca: "L'Aurora no ha pogut contestar ara (si ets a la preview, encara falta la seva clau al servidor). Mentrestant:",
  en: "Aurora couldn't answer right now (if you're on the preview, its server key is still missing). Meanwhile:",
  it: "Aurora non è riuscita a rispondere ora (se sei in anteprima, manca ancora la sua chiave sul server). Intanto:",
  de: "Aurora konnte gerade nicht antworten (in der Vorschau fehlt noch ihr Server-Schlüssel). In der Zwischenzeit:",
  fr: "Aurora n'a pas pu répondre (si tu es sur la preview, sa clé serveur manque encore). En attendant :",
};

const WA_MSG: Record<Lang, string> = {
  es: "Hola Gerard, Aurora no me ha contestado y quería preguntarte algo.",
  ca: "Hola Gerard, l'Aurora no m'ha contestat i et volia preguntar una cosa.",
  en: "Hi Gerard, Aurora didn't answer and I wanted to ask you something.",
  it: "Ciao Gerard, Aurora non mi ha risposto e volevo chiederti una cosa.",
  de: "Hallo Gerard, Aurora hat nicht geantwortet — ich wollte dich etwas fragen.",
  fr: "Salut Gerard, Aurora n'a pas répondu — je voulais te demander quelque chose.",
};

export default function AuroraDock() {
  const lang = useLang();
  const [abierto, setAbierto] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([saludo(lang)]);
  const [entrada, setEntrada] = useState("");
  const [ocupada, setOcupada] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [oculto, setOculto] = useState(false);
  const lastY = useRef(0);
  const vistaRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  /* la píldora se aparta de la lectura: se esconde cuando bajas
     (como la Nav) y reaparece al subir; con el panel abierto no existe */
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setOculto(y > lastY.current && y > 220);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Apertura externa: Nav despacha el evento (y deja la marca por si
     este módulo aún no se había cargado en diferido). */
  useEffect(() => {
    const abre = () => setAbierto(true);
    window.addEventListener(AURORA_EVENTO, abre);
    if ((window as unknown as { __wpdAurora?: boolean }).__wpdAurora) {
      (window as unknown as { __wpdAurora?: boolean }).__wpdAurora = false;
      setAbierto(true);
    }
    return () => window.removeEventListener(AURORA_EVENTO, abre);
  }, []);

  /* ESC + scroll bloqueado mientras el panel está abierto */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setAbierto(false); };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = abierto ? "hidden" : "";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [abierto]);

  useEffect(() => {
    vistaRef.current?.scrollTo({ top: vistaRef.current.scrollHeight });
  }, [msgs, ocupada]);

  useEffect(() => {
    if (abierto) setTimeout(() => inputRef.current?.focus(), 420);
  }, [abierto]);

  const enviar = useCallback(
    async (texto: string) => {
      const limpio = texto.trim();
      if (!limpio || ocupada) return;
      setError(null);
      const historial = [...msgs, { de: "tu" as const, texto: limpio }];
      setMsgs([...historial, { de: "aurora", texto: "" }]);
      setEntrada("");
      setOcupada(true);

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            lang,
            messages: historial
              .filter((_, i) => i > 0) // el saludo (mensaje 0) no viaja al modelo
              .map((m) => ({ role: m.de === "tu" ? "user" : "assistant", content: m.texto })),
          }),
        });
        if (!res.ok || !res.body) {
          const t = await res.text().catch(() => "");
          throw new Error(t || `error ${res.status}`);
        }
        const reader = res.body.getReader();
        const dec = new TextDecoder();
        let buf = "";
        let salio = false;
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          buf += dec.decode(value, { stream: true });
          const lineas = buf.split("\n");
          buf = lineas.pop() ?? "";
          for (const l of lineas) {
            if (!l.startsWith("data:")) continue;
            const d = l.slice(5).trim();
            if (d === "[DONE]") continue;
            try {
              const delta = JSON.parse(d)?.choices?.[0]?.delta?.content;
              if (typeof delta === "string" && delta) {
                salio = true;
                setMsgs((cur) => {
                  const copia = [...cur];
                  copia[copia.length - 1] = { de: "aurora", texto: copia[copia.length - 1].texto + delta };
                  return copia;
                });
              }
            } catch { /* trozo parcial, sigue el stream */ }
          }
        }
        if (!salio) throw new Error("respuesta vacía");
      } catch (e) {
        setMsgs((cur) => {
          const copia = [...cur];
          if (copia[copia.length - 1]?.texto === "") copia.pop();
          return copia;
        });
        setError(ERROR_TXT[lang]);
      } finally {
        setOcupada(false);
      }
    },
    [msgs, ocupada, lang],
  );

  return (
    <>
      {/* Píldora flotante — vidrio fino de la casa, una línea, sin baile.
          Se retira sola cuando lees hacia abajo; reaparece al subir. */}
      <AnimatePresence>
        {!abierto && (
          <motion.button
            key="fab"
            type="button"
            onClick={() => setAbierto(true)}
            aria-haspopup="dialog"
            aria-label={tr(lang, "Abrir la conversación con Aurora", "Obrir la conversa amb l'Aurora", "Open the conversation with Aurora", "Apri la conversazione con Aurora", "Unterhaltung mit Aurora öffnen", "Ouvrir la conversation avec Aurora")}
            initial={{ opacity: 0, y: 18 }}
            animate={{
              opacity: oculto ? 0 : 1,
              y: oculto ? "170%" : "0%",
            }}
            exit={{ opacity: 0, y: 18 }}
            transition={{ duration: 0.45, ease: EASE }}
            whileTap={{ scale: 0.96 }}
            className="aurora-toggle group fixed bottom-5 right-5 z-[110] flex items-center gap-2 rounded-full border border-ink/20 bg-paper/75 px-4 py-2.5 shadow-[0_10px_30px_-14px_rgba(12,10,16,0.45)] backdrop-blur-md transition-colors hover:border-ink/38 dark:border-nink/24 dark:bg-night/70 dark:hover:border-nink/32 md:bottom-7 md:right-7"
          >
            <span aria-hidden className="c-accbg h-1.5 w-1.5 rounded-full" />
            <span className="lbl !text-[12.5px] normal-case tracking-[0.14em] text-ink dark:text-nink">
              Aurora ✳
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {abierto && (
        <>
          {/* Telón — cierra al pulsar */}
          <motion.button
            key="aurora-telon"
            type="button"
            aria-label={tr(lang, "Cerrar la conversación", "Tancar la conversa", "Close the conversation", "Chiudi la conversazione", "Unterhaltung schließen", "Fermer la conversation")}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={() => setAbierto(false)}
            className="fixed inset-0 z-[138] cursor-default bg-ink/45 backdrop-blur-[5px]"
          />

          {/* El panel — drawer lateral a toda altura, vidrio del tema */}
          <motion.aside
            key="aurora-panel"
            id="aurora-drawer"
            role="dialog"
            aria-modal="true"
            aria-label={tr(lang, "Conversación con Aurora", "Conversa amb l'Aurora", "Conversation with Aurora", "Conversazione con Aurora", "Unterhaltung mit Aurora", "Conversation avec Aurora")}
            initial={{ x: "104%" }}
            animate={{ x: 0 }}
            exit={{ x: "104%" }}
            transition={{ type: "spring", stiffness: 400, damping: 49 }}
            className="c-bg c-fg fixed inset-y-0 right-0 z-[140] flex w-full flex-col border-l border-ink/18 shadow-[-40px_0_90px_-30px_rgba(10,8,6,0.45)] dark:border-nink/20 sm:w-[min(440px,100vw)]"
          >
            {/* cabecera — índice del drawer, como el menú */}
            <div className="flex items-center justify-between border-b border-ink/14 px-6 py-5 dark:border-nink/18">
              <p className="font-sans text-[15px] font-medium tracking-tight">
                Aurora <em className="c-faint font-serif italic">{tr(lang, "· la del taller", "· la del taller", "· from the workshop", "· quella del laboratorio", "· aus der Werkstatt", "· celle de l'atelier")}</em>
              </p>
              <div className="flex items-center gap-5">
                <span className="c-acc flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.18em]">
                  <span className="c-accbg h-1 w-1 rounded-full" /> {tr(lang, "directo", "en directe", "live", "dal vivo", "live", "en direct")}
                </span>
                <button
                  type="button"
                  onClick={() => setAbierto(false)}
                  className="lbl opacity-80 transition-opacity hover:opacity-100"
                >
                  {tr(lang, "Cerrar ×", "Tancar ×", "Close ×", "Chiudi ×", "Schließen ×", "Fermer ×")}
                </button>
              </div>
            </div>

            {/* conversación — Aurora habla como nota editorial;
                v3.40: sus mensajes pasan por renderMdChat (markdown-lite
                seguro: tablas, negritas, listas y enlaces dibujados) */}
            <div ref={vistaRef} className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
              {msgs.map((m, i) =>
                m.de === "aurora" ? (
                  <div key={i} className="border-l-2 border-[rgb(var(--chat-acc)/0.45)] pl-3.5">
                    <span className="c-acc mb-0.5 block font-mono text-[10.5px] uppercase tracking-[0.2em]">Aurora</span>
                    <div className="font-mono text-[12.5px] leading-relaxed">
                      {m.texto === "" && i === msgs.length - 1 && ocupada ? (
                        <span aria-hidden className="inline-flex gap-1 align-middle">
                          {[0, 1, 2].map((d) => (
                            <span
                              key={d}
                              className="c-accbg h-1 w-1 animate-pulse rounded-full"
                              style={{ animationDelay: `${d * 0.18}s` }}
                            />
                          ))}
                        </span>
                      ) : (
                        /* v3.65: limpiaThink elimina marcadores de razonamiento
                           (</think>) que el modelo a veces cuela en el texto */
                        renderMdChat(limpiaThink(m.texto))
                      )}
                    </div>
                  </div>
                ) : (
                  <div key={i} className="flex justify-end">
                    <p className="c-bubble-tu max-w-[82%] rounded-2xl rounded-br-sm px-3.5 py-2 font-mono text-[12.5px] leading-relaxed">
                      {m.texto}
                    </p>
                  </div>
                ),
              )}
              {error && (
                <p className="c-error px-4 py-3 font-mono text-[12.5px] leading-relaxed">
                  {error}{" "}
                  <a className="underline" href={`https://wa.me/34674979752?text=${encodeURIComponent(WA_MSG[lang])}`}>
                    {tr(lang, "Ir al WhatsApp →", "Anar al WhatsApp →", "Go to WhatsApp →", "Vai su WhatsApp →", "Zu WhatsApp →", "Aller sur WhatsApp →")}
                  </a>
                </p>
              )}
            </div>

            {/* respuestas rápidas */}
            {msgs.length <= 2 && (
              <div className="flex flex-wrap gap-2 px-6 pb-3">
                {RAPIDAS[lang].map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => enviar(q)}
                    className="c-chip lbl !text-[11px] normal-case tracking-[0.08em] rounded-full px-3 py-1.5"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {/* entrada — una hairline y listo */}
            <form
              onSubmit={(e) => { e.preventDefault(); enviar(entrada); }}
              className="flex items-center gap-2 border-t border-ink/14 px-6 py-3.5 dark:border-nink/18"
            >
              <input
                ref={inputRef}
                value={entrada}
                onChange={(e) => setEntrada(e.target.value)}
                placeholder={tr(lang, "Tu pregunta, en corto…", "La teva pregunta, en curt…", "Your question, in short…", "La tua domanda, in breve…", "Deine Frage, kurz gefasst…", "Ta question, en bref…")}
                aria-label={tr(lang, "Escribe tu pregunta para Aurora", "Escriu la teva pregunta per a l'Aurora", "Type your question for Aurora", "Scrivi la tua domanda per Aurora", "Schreib deine Frage an Aurora", "Écris ta question pour Aurora")}
                maxLength={1400}
                className="c-input flex-1 bg-transparent font-mono text-[13.5px] focus:outline-none"
              />
              <button type="submit" disabled={ocupada || !entrada.trim()} className="c-send lbl rounded-full px-3.5 py-1.5">
                ↵
              </button>
            </form>
            <p className="c-faint px-6 pb-3 font-mono text-[9.5px] leading-relaxed">
              {tr(lang,
                "La Aurora de tu negocio respondería con TUS horarios, TUS precios y TU agenda.",
                "L'Aurora del teu negoci respondria amb ELS TEUS horaris, ELS TEUS preus i LA TEVA agenda.",
                "Your business's own Aurora would answer with YOUR hours, YOUR prices and YOUR calendar.",
                "L'Aurora della tua attività risponderebbe con I TUOI orari, I TUOI prezzi e LA TUA agenda.",
                "Die Aurora deines Betriebs würde mit DEINEN Zeiten, DEINEN Preisen und DEINEM Kalender antworten.",
                "L'Aurora de ton commerce répondrait avec TES horaires, TES prix et TON agenda.")}
            </p>
          </motion.aside>
        </>
      )}
      </AnimatePresence>
    </>
  );
}
