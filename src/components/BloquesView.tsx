import type { Bloque } from "@/lib/bitacora";
import { OriginButton } from "./fx";

/* ── BloquesView — el visor editorial de la bitácora (v3.47) ───────────
   Un único renderer para las 12 páginas /bitacora/[slug] (antes el mapa
   estaba duplicado). Tipos clásicos intactos (mismas clases que antes);
   los nuevos componentes son HTML + texto real: Google lo lee igual y el
   humano lo absorbe de un vistazo — retención sin pagar SEO.
   Sin JS de por medio: nada aquí depende de hidratar (LCP/PSI a salvo). */

function Titulo({ texto }: { texto?: string }) {
  if (!texto) return null;
  return <p className="lbl mb-5 text-mute">{texto}</p>;
}
function Pie({ texto }: { texto?: string }) {
  if (!texto) return null;
  return <p className="mt-4 font-mono text-[12.5px] leading-relaxed text-mute">{texto}</p>;
}

const OK = "#3E715C";
const NO = "#8C3A2E";

export default function BloquesView({ bloques }: { bloques: Bloque[] }) {
  return (
    <div className="mt-12 space-y-8">
      {bloques.map((b, i) => {
        switch (b.tipo) {
          case "h":
            return (
              <h2 key={i} className="pt-4 font-sans text-2xl font-medium text-ink md:text-3xl">
                {b.texto}
              </h2>
            );
          case "cita":
            return (
              <blockquote key={i} className="border-l-2 border-ochre py-1 pl-6 font-serif italic text-xl leading-snug text-ink md:text-2xl">
                {b.texto}
              </blockquote>
            );
          case "cta":
            return (
              <aside key={i} className="night-fallback flex flex-col gap-5 p-8 text-nink md:flex-row md:items-center md:justify-between md:p-10">
                <p className="max-w-md font-mono text-[13.5px] leading-relaxed text-ash">{b.texto}</p>
                <OriginButton href={b.href} variant="night">
                  {b.boton}
                </OriginButton>
              </aside>
            );
          case "p":
            return (
              <p key={i} className="font-mono text-[14px] leading-[1.9] text-ink/80">
                {b.texto}
              </p>
            );

          /* ── nuevos componentes editoriales ── */

          case "stats":
            return (
              <section key={i} aria-label={b.titulo}>
                <Titulo texto={b.titulo} />
                <div className="grid grid-cols-2 gap-px border border-ink/18 bg-ink/10">
                  {b.items.map((it, j) => (
                    <div key={j} className="bg-paper p-5 md:p-6">
                      <p className="font-sans text-[26px] font-medium leading-none tabular-nums tracking-tight text-ink md:text-3xl">
                        {it.n}
                      </p>
                      <p className="lbl mt-3 text-mute">{it.l}</p>
                    </div>
                  ))}
                </div>
                <Pie texto={b.pie} />
              </section>
            );

          case "barras":
            return (
              <section key={i} aria-label={b.titulo}>
                <Titulo texto={b.titulo} />
                <ul className="space-y-4">
                  {b.items.map((it, j) => (
                    <li key={j} className="grid grid-cols-[minmax(0,1fr)_3.2fr_auto] items-baseline gap-x-3 md:gap-x-4">
                      <span className={`font-mono text-[13px] leading-snug ${it.mio ? "font-medium text-ink" : "text-mute"}`}>
                        {it.mio ? <strong>{it.l}</strong> : it.l}
                      </span>
                      <span aria-hidden className="relative h-[3px] w-full overflow-hidden bg-ink/10">
                        <span
                          className={`absolute inset-0 origin-left ${it.mio ? "bg-ochre" : "bg-ink/45"}`}
                          style={{ transform: `scaleX(${Math.min(1, Math.max(0, it.v))})` }}
                        />
                      </span>
                      <span className={`font-mono text-[13px] tabular-nums ${it.mio ? "font-medium text-ochre" : "text-mute"}`}>
                        {it.n ?? ""}
                      </span>
                    </li>
                  ))}
                </ul>
                <Pie texto={b.pie} />
              </section>
            );

          case "callout":
            return (
              <aside key={i} className="border border-ochre/40 bg-ochre/[0.05] p-6 md:p-8">
                <div className="flex gap-4">
                  <span aria-hidden className="mt-0.5 shrink-0 text-ochre">✳</span>
                  <div>
                    {b.titulo && <h3 className="font-sans text-lg font-medium leading-snug text-ink md:text-xl">{b.titulo}</h3>}
                    <p className={`font-mono text-[13.5px] leading-relaxed text-ink/85 ${b.titulo ? "mt-3" : ""}`}>{b.texto}</p>
                  </div>
                </div>
              </aside>
            );

          case "check":
            return (
              <section key={i} aria-label={b.titulo}>
                <Titulo texto={b.titulo} />
                <ul className="border border-ink/18 bg-paper px-6 md:px-8">
                  {b.items.map((it, j) => (
                    <li key={j} className="flex gap-3.5 border-t border-ink/15 py-4 first:border-t-0">
                      <span aria-hidden className="shrink-0 font-mono text-[14px] font-medium" style={{ color: it.ok ? OK : NO }}>
                        {it.ok ? "✓" : "✗"}
                      </span>
                      <p className="font-mono text-[13.5px] leading-relaxed text-ink/85">
                        <strong className="font-medium text-ink">{it.fuerte}</strong>
                        {it.resto ? ` — ${it.resto}` : ""}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>
            );

          case "pasos":
            return (
              <section key={i} aria-label={b.titulo}>
                <Titulo texto={b.titulo} />
                <ol className="space-y-0">
                  {b.items.map((it, j) => (
                    <li key={j} className="flex gap-4 border-t border-ink/15 py-4">
                      <span aria-hidden className="lbl shrink-0 pt-1 tabular-nums text-ochre">
                        {String(j + 1).padStart(2, "0")}.
                      </span>
                      <p className="font-mono text-[13.5px] leading-relaxed text-ink/85">
                        <strong className="font-medium text-ink">{it.fuerte}</strong>
                        {it.resto ? ` — ${it.resto}` : ""}
                      </p>
                    </li>
                  ))}
                </ol>
              </section>
            );

          default:
            return null;
        }
      })}
    </div>
  );
}
