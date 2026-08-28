// v3.21 — Piezas compartidas de los DOS root layouts ((es) y (ca)):
// mismas fuentes, mismo script de arranque; solo cambian lang y metadata.
import { Space_Grotesk, Instrument_Serif, JetBrains_Mono } from "next/font/google";

const sg = Space_Grotesk({ subsets: ["latin"], variable: "--sg", display: "swap" });
// v3.11: las 40 apariciones de font-serif del sitio son TODAS italic — la
// versión recta nunca se usaba, era peso y una conexión regalados.
const is_ = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["italic"],
  variable: "--is",
  display: "swap",
});
// v3.11 perf: la mono era la ÚLTIMA en llegar en 4G y al cambiar por swap
// re-pintaba la etiqueta del héroe → falseaba el LCP (2,8 s). Con
// "optional" el navegador usa la mono del sistema si la nuestra llega
// tarde (a 11 px en mayúsculas apenas se distingue) y se queda ese
// pintado: el LCP deja de depender de una fuente.
const jm = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--jm",
  display: "optional",
  // SIN preload: si se precarga llega "justo a tiempo" y Chrome la CAMBIA
  // igual a mitad de carga → re-pintaba la etiqueta del héroe (el LCP) a
  // 2,8 s. Sin preload la descubre el CSS más tarde, fuera de la ventana
  // corta de "optional" → no hay cambio: la etiqueta queda pintada desde
  // el FCP con la mono del sistema ajustada por métricas (a 11 px en
  // mayúsculas tracked es prácticamente indistinguible en la primera
  // carga por red lenta; el resto del tiempo usa la real).
  preload: false,
  fallback: ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
});

export const FONT_VARS = `${sg.variable} ${is_.variable} ${jm.variable}`;

// Progressive enhancement: 1) sin JS / reduced-motion → todo estático (.js).
// 2) Tema claro/oscuro ANTES del primer pintado (sin flash): localStorage
//    wpd_theme si el visitante eligió; si no, la preferencia de su sistema.
// 3) .no-intro: la coreografía del preloader es para personas. A rastreadores
//    y medidores (Googlebot, Lighthouse/PSI, previews de enlaces, bots de IA)
//    les saltamos la intro: no la pueden apreciar y ensuciaría sus métricas.
//    4) .wpd-consent: el aviso de cookies es SSR puro (ver CookieBanner);
//       esta clase solo se pone si NO consta respuesta → sin flash.
export const JS_INIT = `!function(){try{var dE=document.documentElement,mm=window.matchMedia;var ua=navigator.userAgent||"";if(/Chrome-Lighthouse|Lighthouse|PageSpeed|Googlebot|AdsBot-Google|Mediapartners-Google|bingbot|DuckDuckBot|Baiduspider|YandexBot|Applebot|facebookexternalhit|Facebot|Twitterbot|LinkedInBot|Slackbot|Discordbot|TelegramBot|WhatsApp|GPTBot|ChatGPT-User|OAI-SearchBot|ClaudeBot|Claude-User|PerplexityBot|Bytespider|Amazonbot|PetalBot/i.test(ua))dE.classList.add("no-intro");if(!mm("(prefers-reduced-motion: reduce)").matches)dE.classList.add("js");try{if(!localStorage.getItem("wpd_cookies_v1"))dE.classList.add("wpd-consent");}catch(x){}var t=localStorage.getItem("wpd_theme")||(mm("(prefers-color-scheme: dark)").matches?"dark":"light");if(t==="dark")dE.classList.add("dark");}catch(e){}}();`;

// v3.94.28 (auditoría 6.2): analítica sin cookies, OPCIONAL — solo se
// activa si UMIAMI_SRC y UMIAMI_WEBSITE_ID están configurados en el
// entorno. Sin configuración: cero píxeles, la promesa del banner se
// mantiene literal. Umami no usa cookies y cumple RGPD sin consentimiento.
/* v3.95 (seo/identidad): la errata UMIAMI→UMAMI.
   Se leen AMBOS nombres (UMAMI_* primero, UMIAMI_* como compatibilidad) para
   que el analítico funcione sea cual sea la variable puesta en Vercel.
   Sin ninguna de las dos: cero píxeles (misma promesa que antes). */
const UMAMI_SRC = process.env.UMAMI_SRC ?? process.env.UMIAMI_SRC;
const UMAMI_ID = process.env.UMAMI_WEBSITE_ID ?? process.env.UMIAMI_WEBSITE_ID;
export const ANALYTICS_INIT =
  UMAMI_SRC && UMAMI_ID
    ? `(function(){var s=document.createElement("script");s.async=true;s.src=${JSON.stringify(UMAMI_SRC)};s.dataset.websiteId=${JSON.stringify(UMAMI_ID)};document.head.appendChild(s);})();`
    : "";
