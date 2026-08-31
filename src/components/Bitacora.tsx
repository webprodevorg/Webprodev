"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Reveal, WordReveal } from "./fx";
import {
  articulosPublicados, articulosProgramados, publicacionTs,
  enCuentaAtras, temaDesvelado, DESVELO_MS,
} from "@/lib/bitacora";
import { useLang, useLocalized } from "@/lib/useLang";
import { tr, DATE_LOCALE } from "@/lib/i18n";

/* Portada editorial cuando el artículo no trae foto: bloque de tinta por
   categoría + palabra serif. Cero stock, cero IA de decoración. */
const TINTA: Record<string, string> = {
  Negocio: "bg-[#1A1713] text-[#FAF9F6]", Negoci: "bg-[#1A1713] text-[#FAF9F6]", Business: "bg-[#1A1713] text-[#FAF9F6]",
  Dinero: "bg-[#3A554B] text-[#FAF9F6]", Diners: "bg-[#3A554B] text-[#FAF9F6]", Money: "bg-[#3A554B] text-[#FAF9F6]", Soldi: "bg-[#3A554B] text-[#FAF9F6]", Geld: "bg-[#3A554B] text-[#FAF9F6]", Argent: "bg-[#3A554B] text-[#FAF9F6]",
  Posicionamiento: "bg-[#4A3B5C] text-[#FAF9F6]", Posicionament: "bg-[#4A3B5C] text-[#FAF9F6]", Positioning: "bg-[#4A3B5C] text-[#FAF9F6]", Posizionamento: "bg-[#4A3B5C] text-[#FAF9F6]", Positionierung: "bg-[#4A3B5C] text-[#FAF9F6]", Positionnement: "bg-[#4A3B5C] text-[#FAF9F6]",
  "IA aplicada": "bg-[#0C0A10] text-[#57E6C4]", "Applied AI": "bg-[#0C0A10] text-[#57E6C4]", "IA applicata": "bg-[#0C0A10] text-[#57E6C4]", "Angewandte KI": "bg-[#0C0A10] text-[#57E6C4]", "IA appliquée": "bg-[#0C0A10] text-[#57E6C4]",
  Ingeniería: "bg-[#5C4630] text-[#FAF9F6]", Enginyeria: "bg-[#5C4630] text-[#FAF9F6]", Engineering: "bg-[#5C4630] text-[#FAF9F6]", Ingegneria: "bg-[#5C4630] text-[#FAF9F6]", Ingénierie: "bg-[#5C4630] text-[#FAF9F6]",
};
/* v3.94.31 (auditoría 1.7): si dos tarjetas sin imagen comparten categoría
   en la misma fila, la palabra decorativa se repetía. Variantes por
   categoría para que cada tarjeta sea distinta. */
const PALABRA2: Record<string, string> = {
  Negocio: "citas.", Negoci: "cites.", Business: "bookings.",
  Dinero: "precios.", Diners: "preus.", Money: "prices.", Soldi: "prezzi.", Geld: "Preise.", Argent: "prix.",
  Posicionamiento: "visitas.", Posicionament: "visites.", Positioning: "visits.", Posizionamento: "visite.", Positionierung: "Besuche.", Positionnement: "visites.",
  "IA aplicada": "respuestas.", "Applied AI": "answers.", "IA applicata": "risposte.", "Angewandte KI": "Antworten.", "IA appliquée": "réponses.",
  Ingeniería: "código.", Enginyeria: "codi.", Engineering: "code.", Ingegneria: "codice.", Ingénierie: "code.",
};
const PALABRA: Record<string, string> = {
  Negocio: "clientes.", Negoci: "clients.", Business: "customers.",
  Dinero: "euros.", Diners: "euros.", Money: "euros.", Soldi: "euro.", Geld: "Euro.", Argent: "euros.",
  Posicionamiento: "encontrarte.", Posicionament: "trobar-te.", Positioning: "being found.", Posizionamento: "essere trovati.", Positionierung: "gefunden werden.", Positionnement: "être trouvé.",
  "IA aplicada": "la máquina.", "Applied AI": "the machine.", "IA applicata": "la macchina.", "Angewandte KI": "die Maschine.", "IA appliquée": "la machine.",
  Ingeniería: "segundos.", Enginyeria: "segons.", Engineering: "seconds.", Ingegneria: "secondi.", Ingénierie: "secondes.",
};

/* v3.34 — la expectación (pedido de Gerard):
   · la cuenta atrás solo aparece en los 2 días previos a publicar,
   · el tema solo se desvela en el último día,
   · el bloque entero se calcula SOLO en cliente (nada de HTML congelado:
     así la sorpresa no se chiva ni por el código fuente de la página).
   Previsualización de taller (hash en la URL):
   · `#demo-cuenta-atras` → las últimas 20 h (cuenta atrás + tema desvelado)
   · `#demo-cuenta-atras-2` → faltan 40 h (cuenta atrás + tema aún guardado)
   Sirve para enseñar el efecto sin esperar al martes. */
function Proximas({ proximos }: { proximos: ReturnType<typeof articulosProgramados> }) {
  const lang = useLang();
  const L = useLocalized();
  const [ahora, setAhora] = useState<number | null>(null);
  useEffect(() => {
    const t0 = Date.now(); // en demo, el reloj avanza igual desde el arranque
    const reloj = () => {
      // el hash se relee en cada tick: si alguien pega #demo-cuenta-atras con
      // la página ya abierta (cambio de hash sin recarga), entra igualmente
      const demo = window.location.hash;
      const offset = demo === "#demo-cuenta-atras" ? 20 : demo === "#demo-cuenta-atras-2" ? 40 : null;
      setAhora(offset === null
        ? Date.now()
        : publicacionTs(proximos[0]) - offset * 3600_000 + (Date.now() - t0));
    };
    reloj();
    const id = setInterval(reloj, 1000);
    return () => clearInterval(id);
  }, [proximos]);

  if (ahora === null) {
    // antes de hidratar: solo cabecera (sin spoilers ni parpadeos)
    return (
      <div className="mt-20 border-t border-ink/18 pt-10">
        <span className="lbl text-mute">{tr(lang, "próximas entregas · cada martes, puntual", "properes entregues · cada dimarts, puntual", "upcoming issues · every Tuesday, on time", "prossime uscite · ogni martedì, puntuali", "kommende Ausgaben · jeden Dienstag, pünktlich", "prochaines parutions · chaque mardi, à l\'heure")}</span>
      </div>
    );
  }

  const [primera, ...resto] = proximos;
  const cuenta = enCuentaAtras(primera, ahora);
  const desvelado = temaDesvelado(primera, ahora);
  const restante = Math.max(0, publicacionTs(primera) - ahora);
  const s = Math.floor(restante / 1000);
  const dd = Math.floor(s / 86400), hh = Math.floor((s % 86400) / 3600), mm = Math.floor((s % 3600) / 60), ss = s % 60;
  const fmtFecha = (ts: number) =>
    new Date(ts).toLocaleDateString(DATE_LOCALE[lang], { weekday: "short", day: "numeric", month: "short" });

  return (
    <div className="mt-20 border-t border-ink/18 pt-10">
      <span className="lbl text-mute">{tr(lang, "próximas entregas · cada martes, puntual", "properes entregues · cada dimarts, puntual", "upcoming issues · every Tuesday, on time", "prossime uscite · ogni martedì, puntuali", "kommende Ausgaben · jeden Dienstag, pünktlich", "prochaines parutions · chaque mardi, à l\'heure")}</span>

      {/* la siguiente entrega — destacada (v3.93.9, formato editorial) */}
      <div className="mt-10 grid gap-6 border-t border-ink/18 pt-10 md:grid-cols-[auto_1fr] md:gap-12">
        <div className="md:min-w-[260px]">
          <p className="lbl text-ochre">{tr(lang, "próxima entrega", "propera entrega", "next issue", "prossima uscita", "nächste Ausgabe", "prochaine parution")}</p>
          <p className="mt-3 font-serif text-5xl italic leading-none text-ink md:text-6xl">{fmtFecha(publicacionTs(primera))}</p>
          {cuenta && (
            <p className="lbl mt-4 inline-block rounded-full border border-ochre/50 px-3.5 py-2 tabular-nums text-ochre" role="timer" aria-live="off">
              {dd > 0 ? `${dd}d ` : ""}{String(hh).padStart(2, "0")}:{String(mm).padStart(2, "0")}:{String(ss).padStart(2, "0")}
            </p>
          )}
        </div>
        <div className="border-l border-ink/12 pl-6 md:pl-10">
          {desvelado ? (
            <>
              <h3 className="font-sans text-2xl font-medium leading-snug text-ink md:text-3xl">{primera.titulo}</h3>
              <span className="lbl mt-3 inline-block rounded-full border border-ink/20 px-3 py-1 text-mute">{primera.categoria}</span>
            </>
          ) : (
            <>
              <p className="font-serif text-2xl italic leading-snug text-mute md:text-3xl">
                {tr(lang, "Tema por desvelar", "Tema per desvetllar", "Topic under wraps", "Tema da svelare", "Thema unter Verschluss", "Sujet sous scellés")}
              </p>
              {cuenta && (
                <p className="lbl mt-3 text-mute">
                  {tr(lang,
                    `se desvela el ${fmtFecha(publicacionTs(primera) - DESVELO_MS)}`,
                    `es desvetlla el ${fmtFecha(publicacionTs(primera) - DESVELO_MS)}`,
                    `revealed on ${fmtFecha(publicacionTs(primera) - DESVELO_MS)}`,
                    `si svela il ${fmtFecha(publicacionTs(primera) - DESVELO_MS)}`,
                    `wird am ${fmtFecha(publicacionTs(primera) - DESVELO_MS)} enthüllt`,
                    `se dévoile le ${fmtFecha(publicacionTs(primera) - DESVELO_MS)}`)}
                </p>
              )}
            </>
          )}
        </div>
      </div>

      {/* las que vienen detrás */}
      {resto.length > 0 && (
        <ul className="mt-8">
          {resto.slice(0, 2).map((a) => (
            <li key={a.slug} className="grid grid-cols-[auto_1fr_auto] items-baseline gap-x-6 gap-y-1 border-t border-ink/12 py-4">
              <span className="font-mono text-[13px] tabular-nums text-ochre">
                {new Date(`${a.fechaISO}T12:00:00`).toLocaleDateString(DATE_LOCALE[lang], { day: "numeric", month: "short" })}
              </span>
              <span className="font-serif text-lg italic text-mute">
                {tr(lang, "Tema por desvelar", "Tema per desvetllar", "Topic under wraps", "Tema da svelare", "Thema unter Verschluss", "Sujet sous scellés")}
              </span>
              <span className="lbl text-mute">{a.categoria}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function Bitacora() {
  const lang = useLang();
  const L = useLocalized();
  const ahora = Date.now();
  const publicados = articulosPublicados(ahora, lang);
  const proximos = articulosProgramados(ahora, lang).slice(0, 3);
  const fallback = tr(lang, "la verdad.", "la veritat.", "the truth.", "la verità.", "die Wahrheit.", "la vérité.");

  return (
    <section id="bitacora" className="px-6 py-24 md:px-12 md:py-40">
      <div className="mb-14 flex items-baseline justify-between gap-6 border-b border-ink/18 pb-6 md:mb-20">
        <span className="lbl text-ochre">{tr(lang, "n.09 — La bitácora", "n.09 — La bitàcola", "n.09 — The logbook", "n.09 — Il diario di bordo", "n.09 — Das Logbuch", "n.09 — Le journal de bord")}</span>
        <span className="lbl hidden text-mute md:block">
          {tr(lang, "piezas para dueños de negocio · una nueva cada martes", "peces per a propietaris de negoci · una de nova cada dimarts", "pieces for business owners · a new one every Tuesday", "pezzi per titolari di attività · uno nuovo ogni martedì", "Stücke für Betriebsinhaber · jeden Dienstag ein neues", "pièces pour patrons de commerce · une nouvelle chaque mardi")}
        </span>
      </div>

      <WordReveal plain as="h2" text={tr(lang, "Lo que un negocio debería saber antes de invertir.", "Allò que un negoci hauria de saber abans d'invertir.", "What a business should know before investing.", "Ciò che un'attività dovrebbe sapere prima di investire.", "Was ein Betrieb wissen sollte, bevor er investiert.", "Ce qu'un commerce devrait savoir avant d'investir.")} className="mb-16 max-w-4xl font-sans font-medium text-h2 md:mb-24" />

      <div className="grid gap-12 md:grid-cols-3 md:gap-8">
        {publicados.slice(0, 3).map((a, i) => {
          const vista = new Set(publicados.slice(0, i).map((x) => x.categoria));
          return (
          <Reveal key={a.slug} delay={i * 0.08}>
            <Link href={L(`/bitacora/${a.slug}`)} className="group block">
              {a.portada ? (
                <div className="overflow-hidden">
                  <Image
                    src={a.portada}
                    alt={a.titulo}
                    width={1408}
                    height={768}
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-firma group-hover:scale-105"
                  />
                </div>
              ) : (
                <div
                  aria-hidden
                  className={`flex aspect-[4/3] flex-col justify-between p-6 transition-transform duration-700 ease-firma group-hover:scale-[1.02] ${TINTA[a.categoria] ?? "bg-ink text-paper"}`}
                >
                  <span className="lbl opacity-70">{a.categoria}</span>
                  <span className="font-serif italic text-4xl md:text-5xl">{vista.has(a.categoria) ? (PALABRA2[a.categoria] ?? PALABRA[a.categoria] ?? fallback) : (PALABRA[a.categoria] ?? fallback)}</span>
                </div>
              )}
              <div className="mt-5 flex items-baseline justify-between gap-4">
                <span className="lbl text-ochre">{a.categoria}</span>
                <span className="lbl text-mute">{a.minutos} min · {a.fecha}</span>
              </div>
              <h3 className="mt-3 font-sans text-xl font-medium leading-snug text-ink transition-transform duration-500 ease-firma group-hover:translate-x-1 md:text-2xl">
                {a.titulo}
              </h3>
              <p className="mt-3 font-mono text-[13px] leading-relaxed text-mute">{a.intro}</p>
              <span className="lbl mt-4 inline-block text-ochre">
                {tr(lang, "leer", "llegir", "read", "leggi", "lesen", "lire")} <span className="inline-block transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-1">↗</span>
              </span>
            </Link>
          </Reveal>
          );
        })}
      </div>

      {/* v3.95: tope en la portada. El teaser de la home era el ÚNICO enlace
          interno a las entradas: si solo se muestran 3, las demás quedan
          huérfanas. De ahí el archivo compacto (título + fecha, sin resumen):
          todos los posts siguen enlazados y la portada deja de crecer sola
          cada martes (+~15 palabras por entrada en vez de ~130). */}
      {publicados.length > 3 && (
        <div className="mt-12 border-t border-ink/18 pt-6 dark:border-nink/15">
          <p className="lbl text-mute">
            {tr(lang,
              "del archivo — todo lo publicado, sin decoración",
              "de l'arxiu — tot el publicat, sense decoració",
              "from the archive — everything published, no decoration",
              "dall'archivio — tutto il pubblicato, senza decorazioni",
              "aus dem Archiv — alle Beiträge, ohne Deko",
              "de l'archive — tout ce qui est publié, sans décor")}
          </p>
          <ul className="mt-4 grid gap-x-10 gap-y-2 md:grid-cols-2">
            {publicados.slice(3).map((a) => (
              <li key={a.slug} className="flex items-baseline justify-between gap-4 border-b border-ink/10 pb-2 dark:border-nink/10">
                <Link href={L(`/bitacora/${a.slug}`)} className="font-mono text-[13px] leading-snug text-ink transition-colors hover:text-ochre dark:text-paper">
                  {a.titulo}
                </Link>
                <span className="lbl shrink-0 text-mute">{a.fecha}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {proximos.length > 0 && <Proximas proximos={proximos} />}
    </section>
  );
}
