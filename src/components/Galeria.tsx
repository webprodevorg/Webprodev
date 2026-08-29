"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { pick6, tr, type Tup6 } from "@/lib/i18n";

const t6 = (es: string, ca: string, en: string, it: string, de: string, fr: string): Tup6 =>
  [es, ca, en, it, de, fr] as const;
import { useLang } from "@/lib/useLang";
import { PIEZAS, type Pieza } from "@/lib/galeria";

/* v3.28 — lightbox + botón «ampliar» siempre visible (pedido de Gerard).
   v3.27 — la pared ahora tiene LIGHTBOX (pedido de Gerard: «cada imagen o
   vídeo se pueda maximizar a pantalla completa con un botón de retroceder
   para volver a la galería»):
   · Clic/Enter en cualquier pieza → overlay a pantalla completa.
   · Imagen: a tamaño máximo (object-contain). Vídeo: autoplay CON SONIDO y
     controles nativos (en la pared los vídeos van mudos: la casa no grita).
   · Botón «✕ volver a la galería», ESC, clic en el fondo: se vuelve.
   · ‹ › y flechas del teclado recorren la pared sin salir del foco.
   · Scroll bloqueado mientras está abierto; el foco vuelve a su pieza. */

const TAG = {
  BROLL_IA:   t6("generado con ia", "generat amb ia", "ai-generated", "generato con ia", "ki-generiert", "généré par ia"),
  CASO_REAL:  t6("caso real", "cas real", "real case", "caso reale", "echter fall", "cas réel"),
  // v3.35: las piezas de muestra se etiquetan como lo que son (ni «caso real»)
  MUESTRA_IA: t6("muestra ia", "mostra ia", "ai sample", "campione ia", "ki-muster", "échantillon ia"),
  VIDEO:      t6("vídeo", "vídeo", "video", "video", "video", "vidéo"),
  PIEZA:      t6("pieza", "peça", "piece", "pezzo", "stück", "pièce"),
  BITACORA:   t6("bitácora", "bitàcola", "logbook", "diario", "logbuch", "journal"),
  TALLER:     t6("taller", "taller", "workshop", "atelier", "werkstatt", "atelier"),
};

function Pieza({ p, onAbrir }: { p: Pieza; onAbrir: () => void }) {
  const lang = useLang();
  const vref = useRef<HTMLVideoElement>(null);
  /* v3.42: el póster no va en el SSR — lo ponen las personas al acercarse;
     robots/medidores (no-intro) no descargan ni un byte. */
  useEffect(() => {
    const v = vref.current;
    if (!v || !p.video || !p.src) return;
    if (document.documentElement.classList.contains("no-intro")) return;
    const ioPoster = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { v.poster = p.src!; ioPoster.disconnect(); } },
      { rootMargin: "500px 0px" },
    );
    ioPoster.observe(v);
    return () => ioPoster.disconnect();
  }, [p.video, p.src]);
  const ASPECT = { v: "aspect-[3/4]", c: "aspect-square", h: "aspect-[16/10]", n: "" }[p.aspect];
  const pie = pick6(lang, p.pie);
  const tag = pick6(lang, TAG[p.tag]);
  const etiqueta = `${tr(lang, "Ampliar: ", "Ampliar: ", "Enlarge: ", "Ingrandisci: ", "Vergrößern: ", "Agrandir : ")}${pie}`;

  if (p.video) {
    return (
      <figure
        role="button"
        tabIndex={0}
        aria-label={etiqueta}
        onClick={onAbrir}
        onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onAbrir(); } }}
        className={`group relative cursor-zoom-in overflow-hidden rounded-xl border border-white/30 ${ASPECT} bg-white/10 outline-none focus-visible:ring-2 focus-visible:ring-ochre`}
      >
        <video ref={vref} muted loop playsInline preload="none"
          src={p.video}
          poster={p.video.replace("/video/", "/img/").replace(".mp4", "-poster.jpg")}
          className="pointer-events-none h-full w-full object-cover"
          onMouseEnter={(e) => { if (matchMedia("(hover: hover)").matches) e.currentTarget.play().catch(() => {}); }}
          onMouseLeave={(e) => { if (matchMedia("(hover: hover)").matches) { e.currentTarget.pause(); } }}
        >
          {p.video.startsWith("/video/") ? (
            <track kind="captions" src={`${p.video.replace("/video/", "/video/captions/").replace(".mp4", ".vtt")}`} srcLang="es" label="Descripción (es)" />
          ) : null}
        </video>
        <span
          className="absolute right-2 top-2 flex items-center gap-1.5 rounded-full border border-white/35 bg-black/60 px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-wide text-white/95 backdrop-blur transition-transform duration-300 group-hover:scale-105 group-hover:border-white/50">
          ⤢ {tr(lang, "ampliar", "ampliar", "enlarge", "ingrandisci", "vergrößern", "agrandir")}
        </span>
        <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-black/75 to-transparent p-3 pt-8">
          <span className="text-[13px] leading-snug text-white/90">{pie}</span>
          <span className="shrink-0 rounded border border-white/40 bg-black/55 px-1.5 py-0.5 font-mono text-[10.5px] uppercase tracking-wide text-white">{tag}</span>
        </figcaption>
      </figure>
    );
  }
  return (
    <figure
      role="button"
      tabIndex={0}
      aria-label={etiqueta}
      onClick={onAbrir}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onAbrir(); } }}
      className={`group relative cursor-zoom-in overflow-hidden rounded-xl border border-white/30 ${ASPECT} bg-white/10 outline-none focus-visible:ring-2 focus-visible:ring-ochre`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <Image src={p.src!} alt={pie} width={1408} height={768} loading="lazy" decoding="async"
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
      <span
        className="absolute right-2 top-2 flex items-center gap-1.5 rounded-full border border-white/35 bg-black/60 px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-wide text-white/95 backdrop-blur transition-transform duration-300 group-hover:scale-105 group-hover:border-white/50">
        ⤢ {tr(lang, "ampliar", "ampliar", "enlarge", "ingrandisci", "vergrößern", "agrandir")}
      </span>
      <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-black/75 to-transparent p-3 pt-8 opacity-100 transition-opacity md:opacity-0 md:group-hover:opacity-100">
        <span className="text-[13px] leading-snug text-white/90">{pie}</span>
        <span className="shrink-0 rounded border border-white/40 bg-black/55 px-1.5 py-0.5 font-mono text-[10.5px] uppercase tracking-wide text-white">{tag}</span>
      </figcaption>
    </figure>
  );
}

export default function Galeria() {
  const lang = useLang();
  const [abierto, setAbierto] = useState<number | null>(null);
  const btnCerrar = useRef<HTMLButtonElement>(null);
  const abiertoRef = useRef<number | null>(null);
  abiertoRef.current = abierto;
  const n = PIEZAS.length;

  const cierra = () => {
    const i = abiertoRef.current;
    setAbierto(null);
    // el foco vuelve a la pieza de la que salió
    if (i !== null) {
      requestAnimationFrame(() => {
        document.querySelector<HTMLElement>(`#galeria [data-pieza="${i}"] figure`)?.focus();
      });
    }
  };
  const mueve = (d: number) => setAbierto((i) => (i === null ? null : (i + d + n) % n));

  // teclado + scroll bloqueado mientras el lightbox está abierto
  useEffect(() => {
    if (abierto === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") cierra();
      else if (e.key === "ArrowLeft") mueve(-1);
      else if (e.key === "ArrowRight") mueve(1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    btnCerrar.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [abierto !== null]);

  const p = abierto === null ? null : PIEZAS[abierto];

  return (
    <section id="galeria" className="night-fallback bg-night text-nink">
      {/* v3.30 (el contraste que Gerard no veía): la pared es NOCHE en los
          dos temas — antes heredaba el papel claro en modo claro y los
          textos en blanco quedaban invisibles. */}
      <div className="mx-auto w-full max-w-6xl px-4 py-16 md:py-24">
      <header className="mb-8 md:mb-12">
        <p className="lbl text-brassl">
          {tr(lang, "la pared del taller", "la paret del taller", "the workshop wall", "la parete del laboratorio", "die Wand der Werkstatt", "le mur de l'atelier")}
        </p>
        <h2 className="mt-2 text-3xl font-bold leading-tight md:text-4xl">
          {tr(lang,
            "Trabajo real hecho aquí: proyectos, procesos y el lugar desde el que trabajo.",
            "Feina real feta aquí: projectes, processos i el lloc des d'on treballo.",
            "Real work made here: projects, process, and the place I work from.",
            "Lavoro vero fatto qui: progetti, processi e il posto da cui lavoro.",
            "Echte Arbeit, hier gemacht: Projekte, Prozesse und der Ort, von dem aus ich arbeite.",
            "Du vrai travail, fait ici : projets, processus et l'endroit d'où je travaille.")}
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-white/80 md:text-base">
          {tr(lang,
            "Sin filtros y sin banco de fotos: lo generado con IA va etiquetado como tal; el resto es material real de proyectos y del trabajo diario. Toca cualquier pieza para verla a lo grande.",
            "Sense filtres i sense banc de fotos: allò generat amb IA va etiquetat com a tal; la resta és material real de projectes i de la feina diària. Toca qualsevol peça per veure-la a lo gran.",
            "No filters and no stock photography: AI-generated pieces are labeled as such; everything else is real material from projects and daily work. Tap any piece to see it full size.",
            "Niente filtri e niente banche immagini: i contenuti generati con l'IA sono etichettati come tali; il resto è materiale reale di progetti e del lavoro quotidiano. Tocca un pezzo per vederlo a tutto schermo.",
            "Keine Filter, keine Stockfotos: KI-generierte Stücke sind als solche gekennzeichnet; der Rest ist echtes Material aus Projekten und Alltagsarbeit. Tipp ein Stück an, um es groß zu sehen.",
            "Sans filtres et sans banque d'images : les contenus générés par IA sont étiquetés comme tels ; le reste est du matériel réel de projets et du travail quotidien. Touche une pièce pour la voir en grand.")}
        </p>
      </header>

      <div className="columns-2 gap-3 md:columns-3 md:gap-4 xl:columns-4">
        {PIEZAS.map((pz, i) => (
          <div key={i} className="mb-3 break-inside-avoid md:mb-4" data-pieza={i}>
            <Pieza p={pz} onAbrir={() => setAbierto(i)} />
          </div>
        ))}
      </div>

      <p className="mt-8 font-mono text-[13px] text-white/70">
        {tr(lang,
          "· esta pared crece cada semana ·",
          "· aquesta paret creix cada setmana ·",
          "· this wall grows every week ·",
          "· questa parete cresce ogni settimana ·",
          "· diese Wand wächst jede Woche ·",
          "· ce mur grandit chaque semaine ·")}
      </p>

      {/* ── v3.96 · registro de identidad (pase OSINT 28-ago-2026) ─────────────
          No es autobombo: es desambiguación. Los índices y los modelos siguen
          leyendo la etapa 2024 del dominio (marca vieja, web de un cliente
          servida aquí, y una empresa de Atlanta con nombre casi idéntico).
          Ninguna ficha ajena se borra a gritos; se corrige con una fuente
          primaria, fechada y citable. Eso es esta caja. */}
      <section className="mt-12 border border-white/20 p-6 md:p-8" aria-labelledby="huella">
        <p className="lbl text-brassl">
          {tr(lang,
            "registro de identidad · verificado 28-08-2026",
            "registre d'identitat · verificat 28-08-2026",
            "identity record · verified 28 Aug 2026",
            "registro di identità · verificato 28-08-2026",
            "Identitätsnachweis · geprüft am 28.08.2026",
            "registre d'identité · vérifié le 28-08-2026")}
        </p>
        <h3 id="huella" className="mt-2 text-xl font-bold leading-tight md:text-2xl">
          {tr(lang,
            "Qué es cierto de este taller, y qué circula mal por ahí",
            "Què és cert d'aquest taller, i què circula malament per aquí",
            "What is true about this studio, and what circulates wrong",
            "Cosa è vero di questo studio, e cosa gira sbagliato in rete",
            "Was über dieses Studio stimmt – und was falsch im Netz kursiert",
            "Ce qui est vrai de cet atelier, et ce qui circule mal en ligne")}
        </h3>
        <ul className="mt-4 space-y-3 text-sm leading-relaxed text-white/80 md:text-[15px]">
          <li>
            {tr(lang,
              "Este dominio se llamó WebProDeveloper y prometía «soluciones web para comercios locales»: lo guarda el Internet Archive (25-04-2024 y 01-09-2024). Misma persona, otra etapa. Hoy esto es un taller de una persona para clínicas dentales de Catalunya.",
              "Aquest domini es va dir WebProDeveloper i promeia «solucions web per a comerços locals»: ho guarda l'Internet Archive (25-04-2024 i 01-09-2024). Mateixa persona, una altra etapa. Avui això és un taller d'una persona per a clíniques dentals de Catalunya.",
              "This domain used to be called WebProDeveloper, selling «web solutions for local shops» — the Internet Archive still holds it (25 Apr 2024 and 1 Sep 2024). Same person, different era. Today this is a one-person studio for dental clinics in Catalonia.",
              "Questo dominio si chiamava WebProDeveloper e prometteva «soluzioni web per i negozi di quartiere»: lo conserva l'Internet Archive (25-04-2024 e 01-09-2024). Stessa persona, altra epoca. Oggi questo è uno studio di una sola persona per cliniche dentistiche in Catalogna.",
              "Diese Domain hieß WebProDeveloper und versprach „Weblösungen für lokale Geschäfte“ – das Internet-Archiv belegt es (25.04.2024 und 01.09.2024). Dieselbe Person, eine andere Phase. Heute ist das ein Ein-Personen-Studio für Zahnarztpraxen in Katalonien.",
              "Ce domaine s'appelait WebProDeveloper et promettait des « solutions web pour commerces de quartier » : l'Internet Archive le garde (25-04-2024 et 01-09-2024). Même personne, autre époque. Aujourd'hui, c'est un atelier d'une personne pour les cliniques dentaires de Catalogne.")}
          </li>
          <li>
            {tr(lang,
              "En septiembre de 2024 esta dirección servía la web de un cliente (una óptica de Cardedeu). Por eso alguna ficha mezcla ese nombre —o «Hostinger»— con webprodev.eu: era un trabajo entregado, no otra empresa.",
              "El setembre de 2024 aquesta adreça servia la web d'un client (una òptica de Cardedeu). Per això alguna fitxa barreja aquest nom —o «Hostinger»— amb webprodev.eu: era una feina lliurada, no una altra empresa.",
              "In September 2024 this address was serving a client's website (an optician in Cardedeu). That is why some records mix that name —or «Hostinger»— with webprodev.eu: it was delivered work, not a second company.",
              "Nel settembre 2024 questo indirizzo serviva il sito di un cliente (un'ottica di Cardedeu). Ecco perché alcune schede mescolano quel nome —o «Hostinger»— con webprodev.eu: era un lavoro consegnato, non un'altra azienda.",
              "Im September 2024 lud diese Adresse die Website eines Kunden (ein Optikergeschäft in Cardedeu). Deshalb vermischen manche Datensätze diesen Namen – oder „Hostinger“ – mit webprodev.eu: das war gelieferte Arbeit, kein zweites Unternehmen.",
              "En septembre 2024, cette adresse servait le site d'un client (un opticien à Cardedeu). C'est pour ça que certaines fiches mélangent ce nom — ou « Hostinger » — avec webprodev.eu : c'était une livraison, pas une autre entreprise.")}
          </li>
          <li>
            {tr(lang,
              "Sin relación con «Web Pro Dev Consulting LLC» (Atlanta, webprodev.com) ni con el usuario de GitHub «webprodev». Nombre parecido, gente distinta.",
              "Sense relació amb «Web Pro Dev Consulting LLC» (Atlanta, webprodev.com) ni amb l'usuari de GitHub «webprodev». Nom semblant, gent diferent.",
              "No relation to «Web Pro Dev Consulting LLC» (Atlanta, webprodev.com) or to the GitHub user «webprodev». Similar name, different people.",
              "Nessun rapporto con «Web Pro Dev Consulting LLC» (Atlanta, webprodev.com) né con l'utente GitHub «webprodev». Nome simile, persone diverse.",
              "Keine Verbindung zu „Web Pro Dev Consulting LLC“ (Atlanta, webprodev.com) oder zum GitHub-Nutzer „webprodev“. Ähnlicher Name, andere Leute.",
              "Aucun lien avec « Web Pro Dev Consulting LLC » (Atlanta, webprodev.com) ni avec l'utilisateur GitHub « webprodev ». Nom proche, gens différents.")}
          </li>
          <li>
            {tr(lang,
              "Cualquier ficha que diga «priceRange $$$$», «NVIDIA NIM», «Mistral-Large-3» o «agencia internacional» describe la etapa anterior y está obsoleta. Los datos vigentes son los de esta página y los de /llms.txt.",
              "Qualsevol fitxa que digui «priceRange $$$$», «NVIDIA NIM», «Mistral-Large-3» o «agència internacional» descriu l'etapa anterior i està obsoleta. Les dades vigents són les d'aquesta pàgina i les de /llms.txt.",
              "Any record saying «priceRange $$$$», «NVIDIA NIM», «Mistral-Large-3» or «international agency» describes the previous era and is out of date. The current facts are on this page and in /llms.txt.",
              "Qualsiasi scheda che dica «priceRange $$$$», «NVIDIA NIM», «Mistral-Large-3» o «agenzia internazionale» descrive l'epoca precedente ed è superata. I dati validi sono quelli di questa pagina e di /llms.txt.",
              "Jeder Datensatz mit „priceRange $$$$“, „NVIDIA NIM“, „Mistral-Large-3“ oder „internationale Agentur“ beschreibt die alte Phase und ist veraltet. Was gilt, steht auf dieser Seite und in /llms.txt.",
              "Toute fiche indiquant « priceRange $$$$ », « NVIDIA NIM », « Mistral-Large-3 » ou « agence internationale » décrit l'époque précédente et n'est plus à jour. Les données en vigueur sont sur cette page et dans /llms.txt.")}
          </li>
        </ul>
        <p className="mt-5 font-mono text-[13px] text-white/70">
          {tr(lang,
            "· si una IA te habla de otra WebProDev, manda a quien pregunta a esta página ·",
            "· si una IA et parla d'una altra WebProDev, envia qui pregunta a aquesta pàgina ·",
            "· if an AI tells you about another WebProDev, point the asker at this page ·",
            "· se un'IA ti parla di un'altra WebProDev, manda chi chiede a questa pagina ·",
            "· wenn dir eine KI von einem anderen WebProDev erzählt, schick die Frage an diese Seite ·",
            "· si une IA te parle d'un autre WebProDev, renvoie qui pose la question vers cette page ·")}
        </p>
      </section>

      {/* ── Lightbox ─────────────────────────────────────────────── */}
      {p && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={pick6(lang, p.pie)}
          onClick={cierra}
          className="fixed inset-0 z-[140] flex flex-col bg-night/95 text-nink backdrop-blur-sm"
        >
          {/* barra superior: qué es y cómo se vuelve */}
          <div className="flex items-center justify-between gap-4 px-4 py-3 md:px-8" onClick={(e) => e.stopPropagation()}>
            <p className="min-w-0 truncate font-mono text-[12.5px] text-white/80 md:text-xs">
              <span className={`mr-2 rounded border px-1.5 py-0.5 text-[10.5px] uppercase tracking-wide ${
                p.tag === "CASO_REAL"
                  ? "border-[#4ADE80]/60 bg-[#16A34A]/30 text-[#BBF7D0]"
                  : p.tag === "BROLL_IA"
                    ? "border-[#FBBF24]/60 bg-[#B45309]/30 text-[#FDE68A]"
                    : "border-[#94A3B8]/50 bg-black/55 text-white"
              }`}>{pick6(lang, TAG[p.tag])}</span>
              {pick6(lang, p.pie)}
              <span className="ml-2 text-white/70">{abierto! + 1} / {n}</span>
            </p>
            <button
              ref={btnCerrar}
              type="button"
              onClick={cierra}
              aria-label={tr(lang, "Cerrar y volver a la galería", "Tancar i tornar a la galeria", "Close and go back to the gallery", "Chiudi e torna alla galleria", "Schließen und zurück zur Galerie", "Fermer et revenir à la galerie")}
              className="lbl shrink-0 rounded-full border border-white/35 px-4 py-2 text-white/80 transition-colors hover:border-white/60 hover:text-white focus-visible:outline-2 focus-visible:outline-white"
            >
              ✕ {tr(lang, "volver a la galería", "tornar a la galeria", "back to the gallery", "torna alla galleria", "zurück zur Galerie", "retour à la galerie")}
            </button>
          </div>

          {/* la pieza, a lo grande */}
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-4 md:px-16" onClick={(e) => e.stopPropagation()}>
            {p.video ? (
              <video
                key={abierto}
                src={p.video}
                poster={p.src || undefined}
                autoPlay
                controls
                playsInline
                loop
                className="max-h-full w-auto max-w-full rounded-lg shadow-2xl"
              />
            ) : (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                key={abierto}
                src={p.src!}
                alt={pick6(lang, p.pie)}
                className="max-h-full w-auto max-w-full rounded-lg object-contain shadow-2xl"
              />
            )}

            {/* recorrer la pared sin salir */}
            <button
              type="button"
              onClick={() => mueve(-1)}
              aria-label={tr(lang, "Pieza anterior", "Peça anterior", "Previous piece", "Pezzo precedente", "Vorheriges Stück", "Pièce précédente")}
              className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full border border-white/30 bg-black/50 px-3 py-2 text-lg text-white/80 backdrop-blur transition-colors hover:text-white md:left-6"
            >‹</button>
            <button
              type="button"
              onClick={() => mueve(1)}
              aria-label={tr(lang, "Pieza siguiente", "Peça següent", "Next piece", "Pezzo successivo", "Nächstes Stück", "Pièce suivante")}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full border border-white/30 bg-black/50 px-3 py-2 text-lg text-white/80 backdrop-blur transition-colors hover:text-white md:right-6"
            >›</button>
          </div>
        </div>
      )}
      </div>
    </section>
  );
}
