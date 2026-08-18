"use client";
/* ══ Buzón WebProDev — /mail (v3.94.45) ══
   Diseño 06: la imprenta × editorial × silencio, ahora responsive:
   · móvil  (<768px): una columna — lista ↔ lectura con volver.
   · tablet (768-1100px): dos columnas — lista + lectura, carpetas en pestañas.
   · pc     (>1100px): tres columnas — carpetas · lista · lectura.
   Fase 3: Aurora (NVIDIA omni) lee el correo y propone resumen + borrador. */
import { useCallback, useEffect, useRef, useState } from "react";

type Adj = { id: string; filename: string; content_type: string | null; size: number | null };
type Msg = {
  id: string; carpeta: string; from_email: string | null; from_name: string | null;
  to_email: string | null; subject: string | null; cuerpo_html: string | null;
  cuerpo_text: string | null; message_id: string | null; leido: boolean;
  recibido_at: string | null; created_at: string; adjuntos?: Adj[];
};
type Aurora = {
  resumen: string; clasificacion: string; urgencia: string;
  siguiente_paso: string; borrador: string;
};

const CARPETAS = [
  { k: "recibidos", t: "Recibidos" },
  { k: "enviados", t: "Enviados" },
  { k: "borradores", t: "Borradores" },
  { k: "papelera", t: "Papelera" },
] as const;

const CLASIF_LABEL: Record<string, string> = {
  lead_caliente: "lead caliente",
  lead_frio: "lead frío",
  consulta: "consulta",
  proveedor: "proveedor",
  otro: "otro",
};
const URG_LABEL: Record<string, string> = { alta: "urgente", media: "normal", baja: "sin prisa" };

function sanitiza(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/javascript:/gi, "");
}

function fecha(t: string | null): string {
  if (!t) return "";
  const d = new Date(t);
  const hoy = new Date();
  const ayer = new Date(hoy.getTime() - 86400_000);
  const fmt = (x: Date) => x.toLocaleDateString("es-ES", { day: "numeric", month: "short" });
  if (d.toDateString() === hoy.toDateString()) return `hoy · ${d.toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" })}`;
  if (d.toDateString() === ayer.toDateString()) return `ayer · ${d.toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" })}`;
  return fmt(d);
}

export default function MailApp() {
  const [sesion, setSesion] = useState<null | boolean>(null);
  const [pass, setPass] = useState("");
  const [errorLogin, setErrorLogin] = useState("");
  const [carpeta, setCarpeta] = useState<string>("recibidos");
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [cargando, setCargando] = useState(false);
  const [sel, setSel] = useState<Msg | null>(null);
  const [modo, setModo] = useState<"leer" | "responder" | "redactar">("leer");
  const [respHtml, setRespHtml] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [aviso, setAviso] = useState("");
  const [red, setRed] = useState({ para: "", asunto: "", cuerpo: "" });
  const [adjSubir, setAdjSubir] = useState<{ content: string; filename: string }[]>([]);
  const fileRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [vista, setVista] = useState<"lista" | "lectura">("lista");
  const [aurora, setAurora] = useState<{ estado: "idle" | "cargando" | "ok" | "error"; data?: Aurora }>({ estado: "idle" });

  const avisar = (t: string) => { setAviso(t); setTimeout(() => setAviso(""), 3500); };

  /* ── carga inicial ── */
  useEffect(() => {
    fetch("/api/mail/list?carpeta=recibidos")
      .then((r) => {
        if (r.status === 401) { setSesion(false); return null; }
        setSesion(true);
        return r.json();
      })
      .then((d) => { if (d?.mensajes) { setMsgs(d.mensajes); setSel(null); setModo("leer"); setVista("lista"); } })
      .catch(() => setSesion(false));
  }, []);

  const cargar = useCallback(async (c: string, abrirId?: string) => {
    setCargando(true);
    const r = await fetch(`/api/mail/list?carpeta=${c}`);
    if (r.status === 401) { setSesion(false); setCargando(false); return; }
    const d = await r.json();
    setMsgs(d.mensajes ?? []);
    setCarpeta(c);
    setModo("leer");
    setSel(null);
    setAurora({ estado: "idle" });
    setVista("lista");
    if (abrirId) {
      const m = (d.mensajes ?? []).find((x: Msg) => x.id === abrirId);
      if (m) abrir(m);
    }
    setCargando(false);
  }, []);

  const abrir = async (m: Msg) => {
    setModo("leer");
    setSel(m);
    setAurora({ estado: "idle" });
    setVista("lectura");
    if (m.carpeta === "recibidos" && !m.leido) {
      fetch(`/api/mail/estado/${m.id}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ accion: "read" }) });
      setMsgs((xs) => xs.map((x) => (x.id === m.id ? { ...x, leido: true } : x)));
    }
    const r = await fetch(`/api/mail/message/${m.id}`);
    if (r.ok) {
      const d = await r.json();
      setSel(d.mensaje ?? m);
      setMsgs((xs) => xs.map((x) => (x.id === m.id ? d.mensaje ?? x : x)));
    }
  };

  const login = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorLogin("");
    const r = await fetch("/api/mail/login", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password: pass }),
    });
    if (r.status === 429) { setErrorLogin("Demasiados intentos. Espera 15 minutos."); return; }
    if (!r.ok) { setErrorLogin("Contraseña incorrecta."); return; }
    setSesion(true);
    cargar("recibidos");
  };

  const pedirMagicLink = async () => {
    setErrorLogin("");
    setAviso("");
    const r = await fetch("/api/mail/magic", { method: "POST" });
    if (r.status === 429) { setErrorLogin("Espera un poco antes de pedir otro enlace."); return; }
    if (!r.ok) { setErrorLogin("No se pudo enviar el enlace."); return; }
    setAviso("Revisa tu correo: enlace de 10 minutos enviado.");
  };

  const salir = async () => {
    await fetch("/api/mail/logout", { method: "POST" });
    setSesion(false); setMsgs([]); setSel(null);
  };

  const accion = async (id: string, a: string) => {
    const r = await fetch(`/api/mail/estado/${id}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ accion: a }) });
    if (!r.ok) return;
    if (a === "delete") { setMsgs((xs) => xs.filter((x) => x.id !== id)); if (sel?.id === id) setSel(null); return; }
    cargar(carpeta, a === "untrash" ? id : undefined);
  };

  const responder = (m: Msg) => {
    setModo("responder");
    setRespHtml("");
    setTimeout(() => textareaRef.current?.focus(), 60);
  };

  const enviarRespuesta = async () => {
    if (!sel) return;
    setEnviando(true);
    const r = await fetch(`/api/mail/reply/${sel.id}`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ html: respHtml, texto: respHtml, adjuntos: adjSubir }),
    });
    setEnviando(false);
    if (!r.ok) { avisar("No se pudo enviar."); return; }
    setAdjSubir([]);
    setModo("leer");
    avisar("Respondido.");
    cargar("enviados");
  };

  const enviarNuevo = async (borrador: boolean) => {
    if (!red.para || !red.asunto) { avisar("Falta el destinatario o el asunto."); return; }
    setEnviando(true);
    const r = await fetch("/api/mail/send", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...red, html: red.cuerpo, texto: red.cuerpo, adjuntos: adjSubir, borrador }),
    });
    setEnviando(false);
    if (!r.ok) { avisar("No se pudo enviar."); return; }
    setAdjSubir([]);
    setRed({ para: "", asunto: "", cuerpo: "" });
    setModo("leer");
    avisar(borrador ? "Borrador guardado." : "Enviado.");
    cargar(borrador ? "borradores" : "enviados");
  };

  const subirArchivo = (files: FileList | null) => {
    if (!files) return;
    for (const f of Array.from(files).slice(0, 3)) {
      if (f.size > 5 * 1024 * 1024) { avisar("Máximo 5 MB por archivo."); continue; }
      const reader = new FileReader();
      reader.onload = () => {
        const content = String(reader.result).split(",")[1] ?? "";
        setAdjSubir((xs) => [...xs, { content, filename: f.name }].slice(-3));
      };
      reader.readAsDataURL(f);
    }
  };

  const descargarAdj = (id: string, nombre: string) => {
    fetch(`/api/mail/attachment/${id}`).then((r) => r.blob()).then((b) => {
      const u = URL.createObjectURL(b);
      const a = document.createElement("a");
      a.href = u; a.download = nombre; a.click();
      URL.revokeObjectURL(u);
    });
  };

  const pedirAurora = async (m: Msg) => {
    setAurora({ estado: "cargando" });
    try {
      const r = await fetch("/api/mail/aurora", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: m.id }),
      });
      if (!r.ok) { setAurora({ estado: "error" }); return; }
      const d = await r.json();
      setAurora({ estado: "ok", data: d.aurora });
    } catch {
      setAurora({ estado: "error" });
    }
  };

  /* ══ login ══ */
  if (sesion === false) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-paper px-6 text-ink">
        <form onSubmit={login} className="w-full max-w-sm">
          <p className="lbl text-mute">buzón webprodev</p>
          <h1 className="mt-4 font-serif text-4xl italic">El correo del taller</h1>
          <input
            type="password" value={pass} onChange={(e) => setPass(e.target.value)}
            placeholder="contraseña" autoFocus
            className="mt-10 w-full rounded-lg border border-ink/25 bg-transparent px-4 py-3 font-mono text-sm text-ink placeholder:text-mute/60 focus:border-carmin focus:outline-none"
          />
          {errorLogin && <p className="mt-3 font-mono text-xs text-carmin">{errorLogin}</p>}
          <button className="lbl mt-6 rounded-full bg-ink px-6 py-3 text-paper transition-colors hover:bg-ink/85 dark:bg-nink dark:text-night">
            entrar →
          </button>
          <button type="button" onClick={pedirMagicLink}
            className="lbl mt-5 block text-mute underline-offset-4 transition-colors hover:text-carmin hover:underline">
            o enviarme un enlace al correo (10 min) ↗
          </button>
        </form>
      </main>
    );
  }
  if (sesion === null) {
    return <main className="flex min-h-screen items-center justify-center bg-paper text-mute"><p className="lbl">abriendo…</p></main>;
  }

  const mSel = sel;
  const hoy = new Date().toLocaleDateString("es-ES", { day: "numeric", month: "long" });

  return (
    <main className="flex h-dvh flex-col bg-paper text-ink">
      {/* ══ cabecera ══ */}
      <header className="flex items-center justify-between gap-4 border-b border-ink/20 px-5 pb-3 pt-5 md:px-10">
        <div className="flex min-w-0 items-center gap-3">
          <button
            onClick={() => setVista("lista")}
            className={`lbl -ml-1 rounded-full px-3 py-1.5 text-carmin transition-opacity md:hidden ${vista === "lectura" ? "" : "pointer-events-none opacity-0"}`}
            aria-label="volver a la lista"
          >
            ← lista
          </button>
          <div className="min-w-0">
            <p className="truncate font-serif text-lg leading-tight md:text-xl">WebProDev <em className="italic text-carmin">correo</em></p>
            <p className="lbl mt-0.5 hidden text-[9px] text-mute/70 sm:block">hecho a mano · cardedeu</p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-4 md:gap-6">
          <span className="lbl hidden text-mute/60 md:block">{hoy} · buzón privado</span>
          <a href="/" className="lbl text-mute transition-colors hover:text-carmin">← la web</a>
          <button onClick={salir} className="lbl text-mute transition-colors hover:text-carmin">salir</button>
        </div>
      </header>

      <div className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-[210px_390px_1fr]">
        {/* ══ carpetas — pc ══ */}
        <aside className="hidden flex-col gap-1 overflow-y-auto border-r border-ink/15 px-4 py-8 lg:flex">
          {CARPETAS.map((c) => (
            <button key={c.k} onClick={() => cargar(c.k)}
              className={`lbl flex items-center justify-between rounded-lg px-4 py-3 text-left transition-colors ${carpeta === c.k ? "bg-carmin/10 text-carmin" : "text-mute hover:bg-carmin/5 hover:text-ink"}`}>
              <span>{c.t}</span>
              <span className="font-mono text-[11px]">{c.k === carpeta ? msgs.length : ""}</span>
            </button>
          ))}
          <div className="mt-auto border-t border-ink/15 pt-4">
            <p className="lbl text-mute/60">entrada</p>
            <p className="mt-1 break-all font-mono text-xs text-mute">hola@webprodev.eu</p>
          </div>
        </aside>

        {/* ══ lista ══ */}
        <section className={`flex min-h-0 flex-col border-r border-ink/15 ${vista === "lectura" ? "hidden md:flex" : ""}`}>
          {/* pestañas de carpetas — móvil y tablet */}
          <div className="flex gap-1 overflow-x-auto border-b border-ink/15 px-3 py-2 lg:hidden">
            {CARPETAS.map((c) => (
              <button key={c.k} onClick={() => cargar(c.k)}
                className={`lbl shrink-0 rounded-full px-4 py-2 transition-colors ${carpeta === c.k ? "bg-carmin/10 text-carmin" : "text-mute hover:text-ink"}`}>
                {c.t}
                {c.k === carpeta && msgs.length > 0 ? ` · ${msgs.length}` : ""}
              </button>
            ))}
          </div>
          <div className="flex items-baseline justify-between px-5 pb-3 pt-5 md:px-7">
            <h2 className="lbl text-ink">{CARPETAS.find((c) => c.k === carpeta)?.t}</h2>
            <span className="lbl text-mute/60">{msgs.length} mensajes</span>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto pb-10">
            {cargando && <p className="lbl px-6 py-6 text-mute/60">cargando…</p>}
            {!cargando && msgs.length === 0 && <p className="lbl px-6 py-6 italic text-mute/50">— vacío —</p>}
            {msgs.map((m, i) => (
              <button key={m.id} onClick={() => abrir(m)}
                className={`block w-full border-t border-ink/10 px-5 py-4 text-left transition-colors hover:bg-paper/60 md:px-7 ${mSel?.id === m.id ? "bg-paper shadow-[inset_2px_0_0_rgb(var(--carmin))]" : ""}`}>
                <span className="flex items-baseline justify-between gap-3">
                  <span className="lbl flex items-center gap-2 truncate text-mute">
                    {m.carpeta === "recibidos" && !m.leido && <i className="h-1.5 w-1.5 shrink-0 rounded-full bg-carmin" />}
                    <span className="truncate">{m.from_name || m.from_email || m.to_email}</span>
                  </span>
                  <span className="shrink-0 font-mono text-[10px] text-mute/50">{fecha(m.recibido_at || m.created_at)}</span>
                </span>
                <span className={`mt-1 block font-serif text-[17px] leading-snug md:text-[18px] ${!m.leido && m.carpeta === "recibidos" ? "font-semibold not-italic" : "italic"}`}>
                  {m.subject || "(sin asunto)"}
                </span>
                <span className="mt-0.5 block truncate font-mono text-xs text-mute/60">
                  {String(i + 1).padStart(2, "0")} · {m.from_email || m.to_email}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* ══ lectura / redactar ══ */}
        <section className={`min-h-0 overflow-y-auto ${vista === "lista" ? "hidden md:block" : ""}`}>
          {modo === "redactar" ? (
            <div className="mx-auto max-w-2xl px-5 py-10 md:px-10">
              <p className="lbl text-mute/60">nuevo mensaje</p>
              <input value={red.para} onChange={(e) => setRed({ ...red, para: e.target.value })} placeholder="para — nombre@clinica.com"
                className="mt-8 w-full border-b border-ink/20 bg-transparent pb-3 font-mono text-sm text-ink placeholder:text-mute/50 focus:border-carmin focus:outline-none" />
              <input value={red.asunto} onChange={(e) => setRed({ ...red, asunto: e.target.value })} placeholder="asunto"
                className="mt-6 w-full border-b border-ink/20 bg-transparent pb-3 font-serif text-xl italic text-ink placeholder:text-mute/50 focus:border-carmin focus:outline-none" />
              <textarea value={red.cuerpo} onChange={(e) => setRed({ ...red, cuerpo: e.target.value })} rows={12}
                className="mt-6 w-full resize-none bg-transparent font-mono text-[13.5px] leading-relaxed text-ink placeholder:text-mute/50 focus:outline-none" placeholder="Hola,…" />
              {adjSubir.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-2">
                  {adjSubir.map((a, i) => (
                    <span key={i} className="lbl flex items-center gap-2 rounded-full border border-ink/20 px-3 py-1.5 text-mute">
                      ▤ {a.filename}
                      <button onClick={() => setAdjSubir(adjSubir.filter((_, j) => j !== i))} className="text-carmin">×</button>
                    </span>
                  ))}
                </div>
              )}
              <div className="mt-10 flex flex-wrap items-center gap-5">
                <button onClick={() => enviarNuevo(false)} disabled={enviando}
                  className="lbl rounded-full bg-ink px-7 py-3 text-paper transition-colors hover:bg-ink/85 disabled:opacity-50 dark:bg-nink dark:text-night">
                  {enviando ? "enviando…" : "enviar ↗"}
                </button>
                <button onClick={() => enviarNuevo(true)} disabled={enviando} className="lbl text-mute transition-colors hover:text-carmin">guardar borrador</button>
                <button onClick={() => { setModo("leer"); setAdjSubir([]); }} className="lbl text-mute transition-colors hover:text-carmin">cancelar</button>
                <button onClick={() => fileRef.current?.click()} className="lbl text-mute transition-colors hover:text-carmin">adjuntar ▤</button>
                <input ref={fileRef} type="file" multiple hidden onChange={(e) => subirArchivo(e.target.files)} />
              </div>
            </div>
          ) : !mSel ? (
            <div className="flex h-full items-center justify-center px-6">
              <p className="lbl text-center italic text-mute/50">selecciona un mensaje</p>
            </div>
          ) : (
            <article className="mx-auto max-w-2xl px-5 py-10 md:px-10">
              {/* acciones superiores */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="lbl text-mute/60">{mSel.carpeta} · {fecha(mSel.recibido_at || mSel.created_at)}</p>
                <div className="flex flex-wrap gap-4">
                  {mSel.carpeta === "recibidos" && (
                    <button onClick={() => responder(mSel)} className="lbl text-carmin transition-opacity hover:opacity-70">↩ responder</button>
                  )}
                  {mSel.carpeta !== "papelera" && (
                    <button onClick={() => accion(mSel.id, "trash")} className="lbl text-mute transition-colors hover:text-carmin">papelera</button>
                  )}
                  {mSel.carpeta === "papelera" && (
                    <>
                      <button onClick={() => accion(mSel.id, "untrash")} className="lbl text-mute transition-colors hover:text-carmin">restaurar</button>
                      <button onClick={() => accion(mSel.id, "delete")} className="lbl text-carmin transition-opacity hover:opacity-70">borrar para siempre</button>
                    </>
                  )}
                  <button onClick={() => setModo("redactar")} className="lbl text-mute transition-colors hover:text-carmin">redactar ✎</button>
                </div>
              </div>

              <h1 className="mt-8 font-serif text-2xl leading-tight md:text-[32px]">{mSel.subject || "(sin asunto)"}</h1>
              <p className="mt-4 font-mono text-xs leading-loose text-mute">
                <b className="font-semibold text-ink">{mSel.from_name || mSel.from_email}</b>
                {mSel.from_email ? ` · ${mSel.from_email}` : ""}<br />
                para {mSel.to_email || "—"}
              </p>

              {/* cuerpo */}
              <div className="mt-8 border-t border-ink/10 pt-7">
                {mSel.cuerpo_html ? (
                  <div className="mail-body font-serif text-[15px] leading-[1.85] md:text-[16px] md:leading-[1.9]" dangerouslySetInnerHTML={{ __html: sanitiza(mSel.cuerpo_html) }} />
                ) : (
                  <div className="mail-body whitespace-pre-wrap font-serif text-[15px] leading-[1.85] md:text-[16px] md:leading-[1.9]">{mSel.cuerpo_text || "…"}</div>
                )}
              </div>

              {/* adjuntos */}
              {mSel.adjuntos && mSel.adjuntos.length > 0 && (
                <div className="mt-8 flex flex-col gap-2">
                  {mSel.adjuntos.map((a) => (
                    <button key={a.id} onClick={() => descargarAdj(a.id, a.filename)}
                      className="flex w-fit max-w-full items-center gap-3 rounded-lg border border-ink/20 px-4 py-3 transition-colors hover:border-carmin">
                      <span>▤</span>
                      <span className="truncate font-mono text-xs">{a.filename}</span>
                      <span className="font-mono text-[10px] text-mute/60">{a.size ? `${Math.round(a.size / 1024)} KB` : ""} · descargar ↓</span>
                    </button>
                  ))}
                </div>
              )}

              {/* ══ AURORA — Fase 3 ══ */}
              {mSel.carpeta === "recibidos" && (
                <div className="mt-10 border-t border-ink/10 pt-7">
                  {aurora.estado === "idle" && (
                    <button onClick={() => pedirAurora(mSel)}
                      className="lbl flex items-center gap-2 rounded-full border border-carmin/40 px-5 py-2.5 text-carmin transition-colors hover:bg-carmin/10">
                      ✦ Aurora — leer el correo por ti
                    </button>
                  )}
                  {aurora.estado === "cargando" && (
                    <div className="flex items-center gap-3">
                      <span className="h-2 w-2 animate-pulse rounded-full bg-carmin" />
                      <p className="lbl text-mute">Aurora está leyendo…</p>
                    </div>
                  )}
                  {aurora.estado === "error" && (
                    <div className="flex items-center gap-4">
                      <p className="lbl text-carmin">Aurora no ha podido leerlo ahora.</p>
                      <button onClick={() => pedirAurora(mSel)} className="lbl text-mute underline-offset-4 hover:underline">reintentar</button>
                    </div>
                  )}
                  {aurora.estado === "ok" && aurora.data && (
                    <div className="rounded-xl border border-carmin/25 bg-carmin/5 p-5 md:p-6">
                      <p className="lbl flex items-center gap-2 text-carmin">✦ Aurora · lectura del taller</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        <span className="lbl rounded-full border border-carmin/30 px-3 py-1 text-carmin">{CLASIF_LABEL[aurora.data.clasificacion] ?? aurora.data.clasificacion}</span>
                        <span className={`lbl rounded-full border px-3 py-1 ${aurora.data.urgencia === "alta" ? "border-carmin bg-carmin/10 text-carmin" : "border-ink/20 text-mute"}`}>{URG_LABEL[aurora.data.urgencia] ?? aurora.data.urgencia}</span>
                      </div>
                      <p className="mt-4 font-serif text-[15px] leading-relaxed">{aurora.data.resumen}</p>
                      {aurora.data.siguiente_paso && (
                        <p className="mt-3 font-mono text-xs leading-relaxed text-mute"><b className="text-ink">siguiente paso:</b> {aurora.data.siguiente_paso}</p>
                      )}
                      {aurora.data.borrador && (
                        <div className="mt-5 border-t border-carmin/20 pt-4">
                          <p className="lbl text-mute/70">borrador propuesto</p>
                          <div className="mt-3 whitespace-pre-wrap font-serif text-[14.5px] leading-relaxed">{aurora.data.borrador}</div>
                          <div className="mt-4 flex flex-wrap gap-4">
                            <button onClick={() => { setRespHtml(aurora.data!.borrador); setModo("responder"); setTimeout(() => textareaRef.current?.focus(), 60); }}
                              className="lbl rounded-full bg-carmin px-5 py-2.5 text-paper transition-opacity hover:opacity-85">
                              usar borrador
                            </button>
                            <button onClick={() => pedirAurora(mSel)} className="lbl text-mute transition-colors hover:text-carmin">regenerar</button>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* ══ responder ══ */}
              {modo === "responder" && (
                <div className="mt-10 border-t border-ink/10 pt-8">
                  <p className="lbl text-mute/60">responder a {mSel.from_email}</p>
                  <textarea ref={textareaRef} value={respHtml} onChange={(e) => setRespHtml(e.target.value)} rows={8}
                    className="mt-4 w-full resize-none bg-transparent font-mono text-[13.5px] leading-relaxed text-ink placeholder:text-mute/50 focus:outline-none"
                    placeholder={`Marta,…\n\n(escribe aquí — el hilo se mantiene solo)`} />
                  {adjSubir.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {adjSubir.map((a, i) => (
                        <span key={i} className="lbl flex items-center gap-2 rounded-full border border-ink/20 px-3 py-1.5 text-mute">
                          ▤ {a.filename}
                          <button onClick={() => setAdjSubir(adjSubir.filter((_, j) => j !== i))} className="text-carmin">×</button>
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="mt-6 flex flex-wrap items-center gap-5">
                    <button onClick={enviarRespuesta} disabled={enviando}
                      className="lbl rounded-full bg-carmin px-7 py-3 text-paper transition-opacity hover:opacity-85 disabled:opacity-50">
                      {enviando ? "enviando…" : "enviar respuesta ↗"}
                    </button>
                    <button onClick={() => fileRef.current?.click()} className="lbl text-mute transition-colors hover:text-carmin">adjuntar ▤</button>
                    <button onClick={() => setModo("leer")} className="lbl text-mute transition-colors hover:text-carmin">cancelar</button>
                    <input ref={fileRef} type="file" multiple hidden onChange={(e) => subirArchivo(e.target.files)} />
                  </div>
                </div>
              )}
            </article>
          )}
        </section>
      </div>

      {aviso && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 rounded-full border border-ink/20 bg-paper px-6 py-3 font-mono text-xs shadow-lg">
          {aviso}
        </div>
      )}
    </main>
  );
}
