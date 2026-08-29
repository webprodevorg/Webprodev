// Preguntas del FAQ — fuente única de verdad: las consume el apartado visual
// (Faq.tsx) y el JSON-LD FAQPage (page.tsx). Así nunca se desincronizan.
import { PREGUNTAS_CA } from "./faq.ca";
import { PREGUNTAS_EN } from "./faq.en";
import { PREGUNTAS_IT } from "./faq.it";
import { PREGUNTAS_DE } from "./faq.de";
import { PREGUNTAS_FR } from "./faq.fr";
import type { Lang } from "./i18n";

/** v3.22: el FAQ íntegro en los 6 idiomas (15 preguntas, 1:1). */
export function getPreguntas(lang: Lang = "es") {
  switch (lang) {
    case "ca": return PREGUNTAS_CA;
    case "en": return PREGUNTAS_EN;
    case "it": return PREGUNTAS_IT;
    case "de": return PREGUNTAS_DE;
    case "fr": return PREGUNTAS_FR;
    default:  return PREGUNTAS;
  }
}

export const PREGUNTAS = [
  {
    q: "¿Cuánto cuesta una página web?",
    a: "Depende del motor, no de la carrocería: landing desde 600€, web con funciones 1.200€, IA a medida desde 2.500€ — precio cerrado y por escrito antes de empezar. Es la parte baja del mercado y puedes comprobarlo: en 2026 una web profesional en España ronda los 800–3.500€ y en Barcelona no baja de ahí. Cobro menos porque no hay agencia de por medio, no porque haya trampa. Y si quieres una horquilla en 1 minuto sin llamarme, usa la calculadora de /presupuesto: está bloqueada a estos mismos precios, no se inventa nada.",
  },
  {
    q: "¿Mi negocio no está en Barcelona; trabajas conmigo?",
    a: "El taller está en Barcelona y trabajo para toda Catalunya — Barcelona, Girona, Tarragona y Lleida: ópticas de Cardedeu, constructoras de Barcelona, clínicas del Eixample. La web no tiene código postal: si encajas con la forma de trabajar, da igual el pueblo o la ciudad, se trabaja igual de cerca (y el café, cuando toca, en persona).",
  },
  {
    q: "¿Qué es el diagnóstico gratuito?",
    a: "Una herramienta del taller (/test) que hace dos cosas en una pasada: un test adaptado a tu negocio (7-9 preguntas) y, si pones tu web, una radiografía medida en directo — velocidad con el medidor de Google, qué ve el buscador, si las IA pueden recomendarte, fugas de clientes y exposición pública de seguridad. Termina con un resumen de IA que une las dos miradas y te habla por tu nombre. Gratis de verdad, sin registro, y si tu web está bien te lo dice y tan amigos — no está hecho para asustarte, sino para que sepas dónde pisas.",
  },
  {
    q: "¿Suscripción o pago único?",
    a: "Los dos. El pago único (A) es tuyo para siempre, código incluido. La suscripción (B/C) es no volver a pensar en la web: hosting, seguridad, cambios y un humano al otro lado del WhatsApp.",
  },
  {
    q: "¿Hay permanencia?",
    a: "No. ¿Y si te quieres ir con todo? Rescate de 2–3 mensualidades y te llevas código, diseño y accesos en 7 días laborables. Por escrito en el contrato, no en un tuit.",
  },
  {
    q: "¿Hace falta tanta IA?",
    a: "No. La pongo solo donde resuelve algo: contestar a las 23:47, enseñar una reforma antes de firmarla. Donde no aporta, no está. La IA de decoración es humo.",
  },
  {
    q: "¿Cuánto tarda?",
    a: "Landing, unas dos semanas. Web con funciones, tres o cuatro. IA a medida, de cuatro a seis. El calendario se cierra antes de empezar — no sobre la marcha.",
  },
  {
    q: "¿Y si dejo de pagar?",
    a: "A los treinta días de impago, el servicio se pausa. Te lo digo antes y por escrito — como todo lo de esta página.",
  },
  {
    q: "¿Qué incluye el mantenimiento de 100€/mes?",
    a: "Hosting, seguridad y actualizaciones técnicas, cambios menores de contenido (un texto, una foto, un horario) y soporte directo por WhatsApp conmigo — respuesta en menos de 24 h. Es el «seguro de la web»: no vuelves a pensar en ella. Ojo, y esto es nuevo: si entras por el Combo B (400€ de arranque + 100€/mes), el primer mes de mantenimiento es gratis — no ves otra factura hasta el mes 2. Sin permanencia, y si un día la quieres entera para ti, rescate de 2–3 mensualidades y te llevas código y accesos.",
  },
  {
    q: "¿Haces webs para mi sector (restaurante, clínica, tienda…)?",
    a: "Sí — el taller trabaja para negocios locales de Catalunya de todos los oficios. Los casos públicos hablan: una óptica de Cardedeu con SEO local y asistente en cuatro idiomas, una constructora de Barcelona (Arnamar) con IA que dibuja tu reforma antes de firmarla. Si eres restaurante: carta y reservas sin comisión por cubierto en tu propia web. Si eres clínica: citas que llegan solas también a las 23:47. Si eres tienda: escaparate que vende cuando el físico cierra. El diagnóstico gratuito adapta sus preguntas y ejemplos a tu sector — pruébalo en /test.",
  },
  {
    q: "¿Cómo consigo que ChatGPT o Gemini recomienden mi negocio?",
    a: "No hay botón mágico — hay lista concreta: que los bots de IA puedan leerte (robots abierto, sitemap publicado), contenido que responde preguntas de forma directa, datos estructurados (schema.org) que dicen quién eres, qué ofreces y dónde, y menciones externas coherentes (ficha de Google bien cuidada, directorios, prensa local). Esta misma web los cumple todos — incluso publica su llms.txt, la ficha que leen los modelos. La radiografía gratuita del diagnóstico mide tu punto de partida legible para IA y te dice qué falta, y la lista completa está en la bitácora.",
  },
  {
    q: "¿Tengo que preparar algo antes de empezar?",
    a: "No. Ni textos, ni fotos perfectas, ni saber «de webs». En la primera llamada lo vemos juntos: qué vendes, a quién y qué tienes ya (una carta, el Instagram, fotos del móvil suelen bastar para arrancar). El dominio y las cuentas siempre quedan a tu nombre — es tu negocio, no el mío. Tú solo traes las ganas; lo demás se trabaja por el camino.",
  },
  {
    q: "¿Trabajas solo?",
    a: "Sí. Sin becarios ni subcontratas opacas. Por eso cojo como máximo dos proyectos nuevos al mes: prefiero decir «no queda sitio» a hacerlo mal.",
  },
  {
    q: "¿Aurora puede inventarse un precio o una cita?",
    a: "Está medido, no prometido. La tarifa viaja dentro del sistema como tabla cerrada — es la única fuente de precios que tiene el modelo, y si le pides tabla te la reproduce cifra por cifra. El modelo va a temperature 0.7 porque con 1.0 se inventó un arranque de 1.000 € y lo corregimos. Y el sistema lo firma el servidor: nadie desde el navegador puede reescribir sus reglas. Disponibilidad tampoco la inventa: solo ofrece los huecos que tú le das.",
  },
  {
    q: "¿Aurora me reserva la agenda sola?",
    a: "No, y no te lo voy a vender como si lo hiciera. Aurora contesta, propone hueco y te pasa el hilo por WhatsApp o al formulario; la citas las confirmas tú o tu recepción, que es quien sabe si ese hueco sigue libre. Escribir de verdad en un gestor de turnos es un proyecto aparte, con su precio y su riesgo: mientras no esté hecho, no aparece en la oferta. Prefiero quedarse corto y cumplir.",
  },
] as const;
