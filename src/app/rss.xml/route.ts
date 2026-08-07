import { articulosPublicados } from "@/lib/bitacora";

/* RSS de la bitácora — se regenera solo con cada artículo nuevo (ISR/día)
   y solo incluye artículos YA publicados (los martes entra uno nuevo solo).
   Lectores de feeds y crawlers de IA lo agradecen. */
export const revalidate = 86400;

function pubDate(fechaISO: string): string {
  return new Date(`${fechaISO}T09:00:00+02:00`).toUTCString();
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function GET() {
  const base = "https://webprodev.eu";
  const items = articulosPublicados()
    .sort((a, b) => b.fechaISO.localeCompare(a.fechaISO))
    .map(
      (a) => `
    <item>
      <title>${esc(a.titulo)}</title>
      <link>${base}/bitacora/${a.slug}</link>
      <guid isPermaLink="true">${base}/bitacora/${a.slug}</guid>
      <description>${esc(a.intro)}</description>
      <pubDate>${pubDate(a.fechaISO)}</pubDate>
      <category>${esc(a.categoria)}</category>
    </item>`,
    )
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>WebProDev — Bitácora del taller</title>
    <link>${base}</link>
    <description>Piezas para dueños de negocio: web que trae clientes, IA aplicada y marketing sin humo. Taller en Barcelona, para toda Catalunya.</description>
    <language>es</language>${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
