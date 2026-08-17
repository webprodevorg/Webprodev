"use client";
// Formulario de contacto corto (v3.94.28, auditoría 6.1): nombre · clínica ·
// ciudad · web actual · qué necesitas. Sin diseño recargado — coherente con
// la casa. Envía a /api/contacto; el aviso a Gerard llega en texto plano.
import { useState } from "react";
import { useLang } from "@/lib/useLang";
import { tr, type Lang } from "@/lib/i18n";

export default function FormContacto({ lang }: { lang: Lang }) {
  const [nombre, setNombre] = useState("");
  const [clinica, setClinica] = useState("");
  const [ciudad, setCiudad] = useState("");
  const [web, setWeb] = useState("");
  const [que, setQue] = useState("");
  const [email, setEmail] = useState("");
  const [telefono, setTelefono] = useState("");
  const [consent, setConsent] = useState(false);
  const [empresa, setEmpresa] = useState(""); // honeypot
  const [enviando, setEnviando] = useState(false);
  const [ok, setOk] = useState(false);
  const [err, setErr] = useState(false);

  const enviar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || !consent) {
      setErr(true);
      return;
    }
    setEnviando(true);
    setErr(false);
    try {
      const r = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, clinica, ciudad, web, que, email, telefono, consent, empresa, lang }),
      });
      const j = await r.json().catch(() => ({}));
      if (j?.ok) setOk(true);
      else setErr(true);
    } catch {
      setErr(true);
    } finally {
      setEnviando(false);
    }
  };

  if (ok) {
    return (
      <div className="mt-10 max-w-md rounded-2xl border border-nink/24 bg-paper p-6">
        <p className="font-sans text-lg font-medium text-ink">
          {tr(lang, "Recibido. Te contesto hoy.", "Rebut. Et contesto avui.", "Got it. I'll reply today.", "Ricevuto. Ti rispondo oggi.", "Erhalten. Ich antworte heute.", "Reçu. Je te réponds aujourd'hui.")}
        </p>
        <p className="mt-2 font-mono text-[13px] leading-relaxed text-mute">
          {tr(lang, "En menos de 24 h te escribo. Sin formularios de 20 campos ni letra pequeña.", "En menys de 24 h t'escric. Sense formularis de 20 camps ni lletra petita.", "Within 24 h I'll write to you. No 20-field forms, no fine print.", "Entro 24 ore ti scrivo. Niente moduli da 20 campi né lettere piccole.", "Innerhalb von 24 Stunden schreibe ich dir. Keine 20-Felder-Formulare, kein Kleingedrucktes.", "Sous 24 h je t'écris. Pas de formulaires à 20 champs ni de petites lignes.")}
        </p>
      </div>
    );
  }

  const inputCls = "mt-1 w-full rounded-lg border border-ink/25 bg-transparent px-3 py-2.5 font-sans text-sm text-ink placeholder:text-mute/80 focus:border-ink/60 focus:outline-none";
  const lbl = "lbl mt-4 block text-mute";

  return (
    <form onSubmit={enviar} className="mt-10 max-w-md">
      <p className="lbl text-ochre">{tr(lang, "o escríbeme aquí — 30 segundos", "o escriu-me aquí — 30 segons", "or write here — 30 seconds", "oppure scrivimi qui — 30 secondi", "oder schreib mir hier — 30 Sekunden", "ou écris-moi ici — 30 secondes")}</p>
      <div className="mt-4 grid gap-x-4 sm:grid-cols-2">
        <div>
          <label className={lbl} htmlFor="fc-nombre">{tr(lang, "Tu nombre", "El teu nom", "Your name", "Il tuo nome", "Dein Name", "Ton prénom")}</label>
          <input id="fc-nombre" className={inputCls} value={nombre} onChange={(e) => setNombre(e.target.value)} maxLength={60} />
        </div>
        <div>
          <label className={lbl} htmlFor="fc-clinica">{tr(lang, "Clínica / negocio", "Clínica / negoci", "Clinic / business", "Clinica / attività", "Praxis / Betrieb", "Clinique / commerce")}</label>
          <input id="fc-clinica" className={inputCls} value={clinica} onChange={(e) => setClinica(e.target.value)} maxLength={80} />
        </div>
        <div>
          <label className={lbl} htmlFor="fc-ciudad">{tr(lang, "Ciudad", "Ciutat", "City", "Città", "Stadt", "Ville")}</label>
          <input id="fc-ciudad" className={inputCls} value={ciudad} onChange={(e) => setCiudad(e.target.value)} maxLength={60} />
        </div>
        <div>
          <label className={lbl} htmlFor="fc-web">{tr(lang, "Tu web actual (si tienes)", "El teu web actual (si en tens)", "Your current website (if any)", "Il tuo sito attuale (se ce l'hai)", "Deine aktuelle Website (falls vorhanden)", "Ton site actuel (si tu en as un)")}</label>
          <input id="fc-web" className={inputCls} value={web} onChange={(e) => setWeb(e.target.value)} maxLength={120} placeholder="ejemplo.com" />
        </div>
      </div>
      <div>
        <label className={lbl} htmlFor="fc-que">{tr(lang, "¿Qué necesitas?", "Què necessites?", "What do you need?", "Cosa ti serve?", "Was brauchst du?", "De quoi as-tu besoin ?")}</label>
        <textarea id="fc-que" className={inputCls + " min-h-[90px]"} value={que} onChange={(e) => setQue(e.target.value)} maxLength={600} />
      </div>
      <div className="grid gap-x-4 sm:grid-cols-2">
        <div>
          <label className={lbl} htmlFor="fc-email">{tr(lang, "Tu correo", "El teu correu", "Your email", "La tua email", "Deine E-Mail", "Ton e-mail")} <span className="text-ochre">*</span></label>
          <input id="fc-email" type="email" className={inputCls} value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div>
          <label className={lbl} htmlFor="fc-tel">{tr(lang, "Tu teléfono (opcional)", "El teu telèfon (opcional)", "Your phone (optional)", "Il tuo telefono (facoltativo)", "Dein Telefon (optional)", "Ton téléphone (facultatif)")}</label>
          <input id="fc-tel" className={inputCls} value={telefono} onChange={(e) => setTelefono(e.target.value)} maxLength={30} placeholder="+34 600 00 00 00" />
        </div>
      </div>
      {/* honeypot — invisible para humanos */}
      <input type="text" value={empresa} onChange={(e) => setEmpresa(e.target.value)} className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label className="mt-4 flex items-start gap-2 font-mono text-[12.5px] leading-snug text-mute">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 h-4 w-4 shrink-0" />
        {tr(lang,
          "Guardo tu correo solo para responderte — nada se comparte y te puedes dar de baja en un clic.",
          "Deso el teu correu només per respondre't — res no es comparteix i et pots donar de baixa amb un clic.",
          "I keep your email only to reply — nothing is shared and you can unsubscribe in one click.",
          "Conservo la tua email solo per risponderti — non condivido nulla e puoi disiscriverti con un clic.",
          "Ich speichere deine E-Mail nur, um zu antworten — nichts wird geteilt, Abmeldung mit einem Klick.",
          "Je garde ton e-mail uniquement pour te répondre — rien n'est partagé, désinscription en un clic.")}
      </label>
      {err && (
        <p className="mt-2 font-mono text-[12.5px] text-red-700">
          {tr(lang, "Revisa el correo y el consentimiento.", "Revisa el correu i el consentiment.", "Check the email and the consent box.", "Controlla l'email e il consenso.", "Prüfe E-Mail und Einwilligung.", "Vérifie l'e-mail et le consentement.")}
        </p>
      )}
      <button type="submit" disabled={enviando} className="lbl mt-5 rounded-full bg-ink px-6 py-3 text-paper transition-opacity hover:opacity-85 disabled:opacity-50 dark:bg-nink dark:text-night">
        {enviando ? tr(lang, "Enviando…", "Enviant…", "Sending…", "Invio…", "Sende…", "Envoi…") : tr(lang, "Enviar", "Envia", "Send", "Invia", "Senden", "Envoyer")}
      </button>
    </form>
  );
}
