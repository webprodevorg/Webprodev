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
  Negocio: "bg-ink text-paper", Negoci: "bg-ink text-paper", Business: "bg-ink text-paper",
  Dinero: "bg-[#3A554B] text-paper", Diners: "bg-[#3A554B] text-paper", Money: "bg-[#3A554B] text-paper", Soldi: "bg-[#3A554B] text-paper", Geld: "bg-[#3A554B] text-paper", Argent: "bg-[#3A554B] text-paper",
  Posicionamiento: "bg-[#4A3B5C] text-nink", Posicionament: "bg-[#4A3B5C] text-nink", Positioning: "bg-[#4A3B5C] text-nink", Posizionamento: "bg-[#4A3B5C] text-nink", Positionierung: "bg-[#4A3B5C] text-nink", Positionnement: "bg-[#4A3B5C] text-nink",
  "IA aplicada": "bg-night text-atlantic", "Applied AI": "bg-night text-atlantic", "IA applicata": "bg-night text-atlantic", "Angewandte KI": "bg-night text-atlantic", "IA appliquée": "bg-night text-atlantic",
  Ingeniería: "bg-[#5C4630] text-paper", Enginyeria: "bg-[#5C4630] text-paper", Engineering: "bg-[#5C4630] text-paper", Ingegneria: "bg-[#5C4630] text-paper", Ingénierie: "bg-[#5C4630] text-paper",
  Oficio: "bg-[#2E4A56] text-paper", Ofici: "bg-[#2E4A56] text-paper", Craft: "bg-[#2E4A56] text-paper", Mestiere: "bg-[#2E4A56] text-paper", Handwerk: "bg-[#2E4A56] text-paper", Métier: "bg-[#2E4A56] text-paper",
};
const PALABRA: Record<string, string> = {
  Negocio: "clientes.", Negoci: "clients.", Business: "customers.",
  Dinero: "euros.", Diners: "euros.", Money: "euros.", Soldi: "euro.", Geld: "Euro.", Argent: "euros.",
  Posicionamiento: "encontrarte.", Posicionament: "trobar-te.", Positioning: "being found.", Posizionamento: "essere trovati.", Positionierung: "gefunden werden.", Positionnement: "être trouvé.",
  "IA aplicada": "la máquina.", "Applied AI": "the machine.", "IA applicata": "la macchina.", "Angewandte KI": "die Maschine.", "IA appliquée": "la machine.",
  Ingeniería: "segundos.", Enginyeria: "segons.", Engineering: "seconds.", Ingegneria: "secondi.", Ingénierie: "secondes.",
  Oficio: "el oficio.", Ofici: "l'ofici.", Craft: "the craft.", Mestiere: "il mestiere.", Handwerk: "das Handwerk.", Métier: "le métier.",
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
        <span className="lbl text-mute">{tr(lang, "programadas — se publican solas · el tema se desvela 24 h antes", "programades — es publiquen soles · el tema es desvetlla 24 h abans", "scheduled — they publish themselves · the topic is revealed 24 h before", "programmati — si pubblicano da soli · il tema si svela 24 h prima", "geplant — sie erscheinen von selbst · das Thema wird 24 h vorher enthüllt", "programmés — ils se publient tout seuls · le sujet se dévoile 24 h avant")}</span>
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
      <span className="lbl text-mute">{tr(lang, "programadas — se publican solas · el tema se desvela 24 h antes", "programades — es publiquen soles · el tema es desvetlla 24 h abans", "scheduled — they publish themselves · the topic is revealed 24 h before", "programmati — si pubblicano da soli · il tema si svela 24 h prima", "geplant — sie erscheinen von selbst · das Thema wird 24 h vorher enthüllt", "programmés — ils se publient tout seuls · le sujet se dévoile 24 h avant")}</span>

      {/* la siguiente: con cuenta atrás si faltan 2 días o menos */}
      <div className="mt-8 flex flex-wrap items-baseline gap-x-6 gap-y-2">
        {cuenta ? (
          <span className="lbl rounded-full border border-ochre/50 px-3.5 py-2 tabular-nums text-ochre" role="timer" aria-live="off">
            {dd > 0 ? `${dd}d ` : ""}{String(hh).padStart(2, "0")}:{String(mm).padStart(2, "0")}:{String(ss).padStart(2, "0")}
          </span>
        ) : (
          <span className="font-mono text-[13px] tabular-nums text-ochre">{fmtFecha(publicacionTs(primera))}</span>
        )}
        {desvelado ? (
          <>
            <span className="font-sans text-base font-medium text-ink md:text-lg">{primera.titulo}</span>
            <span className="lbl text-mute">{primera.categoria}</span>
          </>
        ) : (
          <span className="font-sans text-base font-medium text-ink/70 italic md:text-lg">
            {tr(lang, "tema por desvelar ⌛", "tema per desvetllar ⌛", "topic under wraps ⌛", "tema da svelare ⌛", "Thema unter Verschluss ⌛", "sujet sous scellés ⌛")}
          </span>
        )}
        {cuenta && !desvelado && (
          <span className="lbl text-mute">
            {tr(lang,
              `el tema, el ${fmtFecha(publicacionTs(primera) - DESVELO_MS)}`,
              `el tema, el ${fmtFecha(publicacionTs(primera) - DESVELO_MS)}`,
              `the topic, on ${fmtFecha(publicacionTs(primera) - DESVELO_MS)}`,
              `il tema, il ${fmtFecha(publicacionTs(primera) - DESVELO_MS)}`,
              `das Thema, am ${fmtFecha(publicacionTs(primera) - DESVELO_MS)}`,
              `le sujet, le ${fmtFecha(publicacionTs(primera) - DESVELO_MS)}`)}
          </span>
        )}
      </div>

      {/* las que vienen detrás: fecha + categoría, tema guardado */}
      {resto.length > 0 && (
        <ul className="mt-6 space-y-3">
          {resto.slice(0, 2).map((a) => (
            <li key={a.slug} className="flex flex-wrap items-baseline gap-x-6 gap-y-1">
              <span className="font-mono text-[13px] tabular-nums text-ochre">
                {new Date(`${a.fechaISO}T12:00:00`).toLocaleDateString(DATE_LOCALE[lang], { day: "numeric", month: "short" })}
              </span>
              <span className="font-sans text-base font-medium text-ink/50 italic md:text-lg">
                {tr(lang, "tema por desvelar ⌛", "tema per desvetllar ⌛", "topic under wraps ⌛", "tema da svelare ⌛", "Thema unter Verschluss ⌛", "sujet sous scellés ⌛")}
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

      <WordReveal as="h2" text={tr(lang, "Lo que un negocio debería saber antes de invertir.", "Allò que un negoci hauria de saber abans d'invertir.", "What a business should know before investing.", "Ciò che un'attività dovrebbe sapere prima di investire.", "Was ein Betrieb wissen sollte, bevor er investiert.", "Ce qu'un commerce devrait savoir avant d'investir.")} className="mb-16 max-w-4xl font-sans font-medium text-h2 md:mb-24" />

      <div className="grid gap-12 md:grid-cols-3 md:gap-8">
        {publicados.map((a, i) => (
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
                  <span className="font-serif italic text-4xl md:text-5xl">{PALABRA[a.categoria] ?? fallback}</span>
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
        ))}
      </div>

      {proximos.length > 0 && <Proximas proximos={proximos} />}
    </section>
  );
}
