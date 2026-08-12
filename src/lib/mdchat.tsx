/* ══ renderMdChat — markdown-lite SEGURO para Aurora ═════════════════════
   v3.40 (Gerard: «el chatbot no hace artefactos, la tabla sale en bruto»).
   Soporta exactamente lo que Aurora escribe de verdad:
     **negrita** · *cursiva* · `código` · [enlaces](url) · URLs sueltas
     listas con guiones · tablas GFM (| cab | — | filas |)
   Regla de seguridad: NADA de innerHTML/marked/remark. Todo se construye
   como nodos React: cualquier cosa rara que escriba el modelo queda
   escapada por React (XSS imposible por diseño). Parser propio, 0 deps. */

import React, { type ReactNode } from "react";

/* Orden importa: **bold** antes que *cursiva*; [md](url) antes que URL suelta. */
const RE_INLINE =
  /(\*\*[^*\n]+\*\*|\*[^*\n]+\*|`[^`\n]+`|\[[^\]\n]+\]\((?:https?:\/\/|\/)[^)\n]+\)|https?:\/\/[^\s<>«»"'(){}\[\]]+|\b(?:www\.)?[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)*\.(?:es|eu|com|cat|net|org|io|dev|app|me)(?:\/[^\s<>«»"'(){}\[\]]*)?)/g;

const RE_PUNTO_FINAL = /[.,;:!?)»]$/;

function inliniza(linea: string, base: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let k = 0;
  for (const m of linea.matchAll(RE_INLINE)) {
    const tok = m[0];
    const i = m.index ?? 0;
    if (i > last) out.push(linea.slice(last, i));
    const key = `${base}-${k++}`;
    if (tok.startsWith("**")) {
      out.push(<strong key={key} className="font-semibold">{tok.slice(2, -2)}</strong>);
    } else if (tok.startsWith("*")) {
      out.push(<em key={key}>{tok.slice(1, -1)}</em>);
    } else if (tok.startsWith("`")) {
      out.push(
        <code key={key} className="rounded bg-ink/8 px-1 py-px text-[11px] dark:bg-nink/14">
          {tok.slice(1, -1)}
        </code>,
      );
    } else if (tok.startsWith("[")) {
      const mm = tok.match(/^\[([^\]\n]+)\]\(([^)\n]+)\)$/);
      if (mm) {
        out.push(
          <a key={key} href={mm[2]} target="_blank" rel="noopener noreferrer"
            className="c-acc underline decoration-ink/30 underline-offset-2 dark:decoration-nink/40">
            {mm[1]}
          </a>,
        );
      } else out.push(tok);
    } else {
      // URL suelta (con o sin protocolo). Puntuación final pegada queda fuera.
      const cola = tok.match(RE_PUNTO_FINAL)?.[0] ?? "";
      const limpia = cola ? tok.slice(0, -cola.length) : tok;
      const href = limpia.startsWith("http") ? limpia : `https://${limpia}`;
      out.push(
        <a key={key} href={href} target="_blank" rel="noopener noreferrer"
          className="c-acc underline decoration-ink/30 underline-offset-2 dark:decoration-nink/40">
          {limpia}
        </a>,
      );
      if (cola) out.push(cola);
    }
    last = i + tok.length;
  }
  if (last < linea.length) out.push(linea.slice(last));
  return out;
}

const esLineaTabla = (l: string) => /^\s*\|.*\|\s*$/.test(l);
const esSeparador = (l: string) => /^\s*\|?[:\s|-]+\|?\s*$/.test(l) && l.includes("-");
const esItem = (l: string) => /^\s*[-*•] /.test(l);

/* ── v3.65: el modelo a veces cuela el marcador de cierre del razonamiento
   (</think>) en el texto visible. Se limpia en el render: bloques completos
   <think>…</think> (por si el servidor los reenviara) y tags sueltos. ── */
export function limpiaThink(s: string): string {
  return s
    .replace(/<\s*think\b[^>]*>[\s\S]*?<\/\s*think\s*>/gi, "")
    .replace(/<\s*\/?\s*think\b[^>]*>/gi, "");
}

/* ── v3.65: gráfico de barras ASCII → barras de verdad ──
   Aurora dibuja con bloques (███████ 800 ms). La web lo convierte en
   barras en color del tema. Una línea suelta no es gráfico: párrafo. */
const RE_BARRA = /^\s*([▏▎▍▌▋▊▉█▇▆▅▄▃▂▁▓▒░]{3,})\s+(.+)$/;
const esBarra = (l: string) => RE_BARRA.test(l);

function celdas(fila: string): string[] {
  return fila.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
}

export function renderMdChat(texto: string): ReactNode {
  const lineas = texto.replace(/\r/g, "").split("\n");
  const bloques: ReactNode[] = [];
  let i = 0;
  let kb = 0;

  while (i < lineas.length) {
    const l = lineas[i];
    if (l.trim() === "") { i++; continue; }

    // ── Tabla GFM: cabecera | separador | filas… (con streaming: si aún no
    //    llegó el separador, las líneas se muestran como texto; al llegar,
    //    el bloque entero florece en tabla) ──
    if (esLineaTabla(l)) {
      const grupo: string[] = [];
      while (i < lineas.length && esLineaTabla(lineas[i])) { grupo.push(lineas[i]); i++; }
      if (grupo.length >= 2 && esSeparador(grupo[1])) {
        const head = celdas(grupo[0]);
        const rows = grupo.slice(2).map(celdas);
        const kt = `t${kb++}`;
        bloques.push(
          <div key={kt} className="my-2.5 max-w-full overflow-x-auto">
            <table className="w-full border-collapse text-left text-[11px] leading-snug">
              <thead>
                <tr>
                  {head.map((h, c) => (
                    <th key={c}
                      className="c-acc whitespace-nowrap border-b border-ink/25 px-2 pb-1.5 pt-0.5 align-bottom text-[9px] font-semibold uppercase tracking-[0.14em] dark:border-nink/30">
                      {inliniza(h, `${kt}h${c}`)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r, ri) => (
                  <tr key={ri} className="border-b border-ink/10 last:border-0 dark:border-nink/14">
                    {r.map((c, ci) => (
                      <td key={ci} className={`px-2 py-1.5 align-top ${ci === 0 ? "font-semibold" : ""}`}>
                        {inliniza(c, `${kt}r${ri}c${ci}`)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>,
        );
        continue;
      }
      // No era tabla (falta separador): líneas sueltas, honestas
      for (const g of grupo) {
        bloques.push(<p key={`p${kb++}`} className="my-1">{inliniza(g, `p${kb}`)}</p>);
      }
      continue;
    }

    // ── Gráfico de barras ASCII (v3.65): ≥2 líneas contiguas de bloques ──
    if (esBarra(l)) {
      const grupo: string[] = [];
      while (i < lineas.length && esBarra(lineas[i])) { grupo.push(lineas[i]); i++; }
      if (grupo.length >= 2) {
        const filas = grupo.map((g) => {
          const m = g.match(RE_BARRA)!;
          return { n: m[1].length, etiqueta: m[2] };
        });
        const max = Math.max(...filas.map((f) => f.n));
        const kt = `b${kb++}`;
        bloques.push(
          <div key={kt} className="my-2 space-y-1">
            {filas.map((f, fi) => (
              <div key={fi} className="flex items-center gap-2">
                <div
                  className="c-accbg h-3.5 shrink-0 rounded-sm"
                  style={{ width: `${Math.max(6, Math.round((f.n / max) * 100))}%` }}
                />
                <span className="font-mono text-[10.5px] leading-tight">
                  {inliniza(f.etiqueta, `${kt}l${fi}`)}
                </span>
              </div>
            ))}
          </div>,
        );
        continue;
      }
      // una sola línea de barra: párrafo normal (no romper nada)
      bloques.push(<p key={`p${kb++}`} className="my-1">{inliniza(l, `p${kb}`)}</p>);
      i++;
      continue;
    }

    // ── Lista con guiones ──
    if (esItem(l)) {
      const items: string[] = [];
      while (i < lineas.length && esItem(lineas[i])) {
        items.push(lineas[i].replace(/^\s*[-*•] /, ""));
        i++;
      }
      bloques.push(
        <ul key={`u${kb++}`} className="my-1.5 list-disc space-y-0.5 pl-4">
          {items.map((it, n) => <li key={n}>{inliniza(it, `u${kb}-${n}`)}</li>)}
        </ul>,
      );
      continue;
    }

    // ── Párrafo ──
    bloques.push(<p key={`p${kb++}`} className="my-1 first:my-0">{inliniza(l, `p${kb}`)}</p>);
    i++;
  }
  return <>{bloques}</>;
}
