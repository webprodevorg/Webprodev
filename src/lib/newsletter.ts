// ══ Newsletter — contenido del boletín del taller (v3.90, Gerard) ═══════
// ESTE archivo lo edita Gerard cuando quiera cambiar qué se cuenta.
// El cron de la newsletter (/api/cron/newsletter) arma el correo con:
//   · NOVEDADES  — lo que ha pasado en el taller (Gerard lo edita)
//   · CONSEJO    — una pieza breve para clínicas dentales (o null → la IA
//                  escribe una con los datos del taller)
//   · + los artículos publicados de la bitácora (automático)
// Regla de la casa: si no hay nada que contar, se deja vacío en vez de
// inventar. Cero humo también en el boletín.
import type { Tup6 } from "@/lib/i18n";

export const NEWSLETTER = {
  /** Asunto por defecto (la IA lo mejora si está disponible). */
  asunto: "El boletín del taller — lo que hay esta semana",
  /** Novedades del taller. Cada entrada: título + texto corto (prosa). */
  novedades: [
    {
      t: "Especialización en clínicas dentales",
      d: "El taller se ha especializado: ahora solo hago webs para clínicas dentales de Catalunya. Los primeros clientes siguen publicados como prueba de oficio; el foco nuevo es el nicho.",
    },
  ] as { t: string; d: string }[],
  /** Consejo breve para clínicas dentales (null = la IA lo redacta). */
  consejo: null as string | null,
  /** Nombre corto del boletín (para el header del correo). */
  nombre: "El boletín del taller",
  /** Cierre fijo (se puede personalizar). */
  cierre:
    "Sin humo: si algo de aquí te interesa, respóndeme por WhatsApp y lo hablamos en plata. — Gerard",
};

/** Artículos para la newsletter: los más recientes publicados (hasta 3). */
export function articulosParaNewsletter(
  articulos: { slug: string; titulo: string; intro: string; fechaISO: string }[],
): { slug: string; titulo: string; intro: string; fechaISO: string }[] {
  return [...articulos]
    .sort((a, b) => b.fechaISO.localeCompare(a.fechaISO))
    .slice(0, 3);
}
