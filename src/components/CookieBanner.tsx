"use client";

import { Ulink } from "./fx";
import { useLang, useLocalized } from "@/lib/useLang";
import { tr } from "@/lib/i18n";

/**
 * CookieBanner — aviso honesto, sin dark patterns.
 *
 * Esta web NO usa cookies de seguimiento, analítica ni publicidad.
 * Solo almacenamiento local técnico (localStorage/sessionStorage) para
 * recordar preferencias del propio visitante: esta respuesta incluida.
 * Por eso el aviso es informativo, no un muro de consentimiento.
 *
 * v3.11 (render SSR puro): la tarjeta viaja SIEMPRE en el HTML y quién la
 * ve lo decide el CSS, no React:
 *   - jsInit (en <head>, antes del primer pintado) añade html.wpd-consent
 *     solo si falta wpd_cookies_v1 → nada de flash para quien ya respondió.
 *   - Personas: entra a los 1,6 s con animación CSS (la misma curva del
 *     taller). Robots/medidores (html.no-intro): al instante, sin coreografía —
 *     así un aviso que aparecía tarde deja de falsear el LCP de la página.
 * El botón cierra quitando la clase y guardando la respuesta.
 */

const KEY = "wpd_cookies_v1";

export default function CookieBanner() {
  const lang = useLang();
  const L = useLocalized();
  const aceptar = () => {
    try { localStorage.setItem(KEY, new Date().toISOString()); } catch { /* ok */ }
    document.documentElement.classList.remove("wpd-consent");
  };

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label={tr(lang, "Aviso sobre cookies", "Avís sobre cookies", "Cookie notice", "Avviso sui cookie", "Hinweis zu Cookies", "Avis sur les cookies")}
      className="cookie-card fixed bottom-4 left-4 right-4 z-[190] sm:right-auto sm:max-w-md"
    >
      {/* esquema noche FIJO: se ve igual en tema claro y oscuro */}
      <div className="rounded-2xl border border-nink/24 bg-night p-5 shadow-2xl shadow-black/50 md:p-6">
        <p className="lbl text-brassl">{tr(lang, "cookies · la verdad", "cookies · la veritat", "cookies · the truth", "cookie · la verità", "Cookies · die Wahrheit", "cookies · la vérité")}</p>
        <p className="mt-3 text-sm leading-relaxed text-nink/95">
          {tr(lang,
            "Esta web no usa cookies de seguimiento: ni analítica, ni publicidad, ni píxeles de terceros. Solo guardamos en tu navegador detalles técnicos (como recordar esta respuesta). Si haces el diagnóstico o la calculadora, guardamos nombre, correo y teléfono solo para enviarte el informe y avisos útiles — baja en un clic.",
            "Aquest web no fa servir cookies de seguiment: ni analítica, ni publicitat, ni píxels de tercers. Només desem al teu navegador detalls tècnics (com recordar aquesta resposta). Si fas el diagnòstic o la calculadora, desem nom, correu i telèfon només per enviar-te l'informe i avisos útils — baixa amb un clic.",
            "This site uses no tracking cookies: no analytics, no advertising, no third-party pixels. We only store technical details in your browser (like remembering this answer). If you take the diagnosis or the calculator, we keep your name, email and phone only to send you the report and useful notes — unsubscribe in one click.",
            "Questo sito non usa cookie di tracciamento: niente analitica, niente pubblicità, niente pixel di terze parti. Salviamo solo dettagli tecnici nel tuo browser (come ricordare questa risposta). Se fai la diagnosi o la calcolatrice, conserviamo nome, email e telefono solo per inviarti il report e consigli utili — disiscrizione con un clic.",
            "Diese Website verwendet keine Tracking-Cookies: keine Analytik, keine Werbung, keine Drittanbieter-Pixel. Wir speichern nur technische Details in deinem Browser (wie das Merken dieser Antwort). Wenn du die Diagnose oder den Rechner nutzt, speichern wir Name, E-Mail und Telefon nur, um dir den Bericht und nützliche Hinweise zu schicken — Abmeldung mit einem Klick.",
            "Ce site n'utilise pas de cookies de suivi : pas d'analytique, pas de publicité, pas de pixels tiers. Nous ne stockons que des détails techniques dans ton navigateur (comme mémoriser cette réponse). Si tu fais le diagnostic ou la calculatrice, nous gardons nom, e-mail et téléphone uniquement pour t'envoyer le rapport et des conseils utiles — désinscription en un clic.")}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
          <button
            type="button"
            onClick={aceptar}
            className="group relative overflow-hidden rounded-full bg-nink px-6 py-2.5 transition-transform duration-300 active:scale-[0.97]"
          >
            <span className="lbl relative z-10 text-night transition-colors duration-500 group-hover:text-nink">
              {tr(lang, "entendido", "entès", "got it", "capito", "verstanden", "compris")}
            </span>
            <span
              aria-hidden
              className="absolute inset-0 origin-bottom scale-y-0 bg-night transition-transform duration-500 group-hover:scale-y-100"
              style={{ transitionTimingFunction: "cubic-bezier(0.16,1,0.3,1)" }}
            />
          </button>
          <Ulink href={L("/legal/cookies")} className="lbl text-ash">
            {tr(lang, "política de cookies", "política de cookies", "cookie policy", "politica sui cookie", "Cookie-Richtlinie", "politique de cookies")}
          </Ulink>
        </div>
      </div>
    </div>
  );
}
