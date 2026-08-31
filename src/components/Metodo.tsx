"use client";

/* Metodo — «el paso a paso», v3.13 ───────────────────────────────────────
   Sustituye al ScrollStory de fotogramas fantasía. Gerard pidió:
   imágenes REALISTAS y naturales, y una estética tipo «Expand-OnHover-List»
   (componente Framer que usó de referencia) adaptada a la casa.
   · Escritorio: fila de 5 paneles que respiran — el activo crece (Expand
     OnHover), número + rótulo vertical al plegar, foto + relato al abrir.
     Spring heredado del original Framer (stiffness 400 / damping 49 →
     aquí: transición suave con la curva de la casa, sin librerías nuevas).
   · Móvil: acordeón vertical, un paso abierto cada vez.
   · Accesible: cada panel es un botón de verdad (focus, teclado, aria);
     el texto de los 5 pasos vive siempre en el DOM (robots incluidos).
   · Reduced-motion y robots (no-intro): versión editorial estática.
   · Honestidad de la casa: fotos del taller ilustradas con IA, etiquetado. */

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { EASE, WordReveal } from "./fx";
import { useLang } from "@/lib/useLang";
import { tr, pick6, type Tup6 } from "@/lib/i18n";

type Duo = Tup6;
type Paso = {
  n: string;
  clave: Duo;
  titulo: Duo;
  em: Duo;
  sub: Duo;
  img: string;
  alt: Duo;
};

// v3.21: los cinco pasos también hablan catalán (tuplas [es, ca]).
const PASOS: Paso[] = [
  {
    n: "n.01",
    clave: ["la escucha", "l'escolta", "the listening", "l'ascolto", "das Zuhören", "l'écoute"],
    titulo: ["Primero, papel y lápiz.", "Primer, paper i llapis.", "First, paper and pencil.", "Prima, carta e matita.", "Zuerst Papier und Bleistift.", "D'abord, papier et crayon."],
    em: ["El plano lo dibuja tu negocio.", "El plànol el dibuixa el teu negoci.", "Your business draws the blueprint.", "La pianta la disegna la tua attività.", "Den Bauplan zeichnet dein Betrieb.", "Le plan, c'est ton commerce qui le dessine."],
    sub: ["Tu agenda, tus clientes, tu forma de trabajar. Nada empieza por la plantilla.", "La teva agenda, els teus clients, la teva manera de treballar. Res comença per la plantilla.", "Your schedule, your customers, your way of working. Nothing starts from a template.", "La tua agenda, i tuoi clienti, il tuo modo di lavorare. Nulla inizia dal template.", "Dein Terminkalender, deine Kunden, deine Arbeitsweise. Nichts beginnt mit dem Template.", "Ton agenda, tes clients, ta façon de travailler. Rien ne commence par le template."],
    img: "/img/metodo/m1.jpg",
    alt: ["Fotografía realista ilustrada con IA: manos dibujando el boceto de una web en una libreta, en la mesa de una cafetería", "Fotografia realista il·lustrada amb IA: mans dibuixant l'esbós d'una web en una llibreta, a la taula d'una cafeteria", "Realistic photo illustrated with AI: hands sketching a website in a notebook on a café table", "Foto realistica illustrata con IA: mani che disegnano la bozza di un sito su un quaderno, sul tavolo di un bar", "Realistisches, mit KI illustriertes Foto: Hände, die den Entwurf einer Website in ein Notizbuch zeichnen, auf einem Café-Tisch", "Photo réaliste illustrée par IA : des mains esquissant un site dans un carnet, sur la table d'un café"],
  },
  {
    n: "n.02",
    clave: ["el cincel", "el cisell", "the chisel", "lo scalpello", "der Meißel", "le ciseau"],
    titulo: ["Se construye a mano, pieza a pieza.", "Es construeix a mà, peça a peça.", "It's built by hand, piece by piece.", "Si costruisce a mano, pezzo per pezzo.", "Es wird von Hand gebaut, Stück für Stück.", "On construit à la main, pièce par pièce."],
    em: ["Código propio, cero kits.", "Codi propi, zero kits.", "Own code, zero kits.", "Codice proprio, zero kit.", "Eigener Code, null Kits.", "Code maison, zéro kit."],
    sub: ["Cada bloque encaja porque se hizo encajando. Sin piezas de terceros.", "Cada bloc encaixa perquè es va fer encaixant. Sense peces de tercers.", "Every block fits because it was made to fit. No third-party pieces.", "Ogni blocco si incastra perché è stato fatto incastrandosi. Niente pezzi di terzi.", "Jeder Block passt, weil er passend gebaut wurde. Keine Teile von Dritten.", "Chaque bloc s'emboîte parce qu'il a été fait en s'emboîtant. Pas de pièces de tiers."],
    img: "/img/metodo/m2.jpg",
    alt: ["Fotografía realista ilustrada con IA: manos construyendo una web en un portátil sobre el banco de madera del taller", "Fotografia realista il·lustrada amb IA: mans construint una web en un portàtil sobre el banc de fusta del taller", "Realistic photo illustrated with AI: hands building a website on a laptop on the studio's wooden bench", "Foto realistica illustrata con IA: mani che costruiscono un sito su un portatile, sul banco di legno dello studio", "Realistisches, mit KI illustriertes Foto: Hände bauen eine Website an einem Laptop auf der Holzwerkbank des Studios", "Photo réaliste illustrée par IA : des mains construisant un site sur un portable, sur l'établi en bois de l'atelier"],
  },
  {
    n: "n.03",
    clave: ["la luz", "la llum", "the light", "la luce", "das Licht", "la lumière"],
    titulo: ["Tu contenido enciende la estructura.", "El teu contingut encén l'estructura.", "Your content lights up the structure.", "I tuoi contenuti accendono la struttura.", "Dein Inhalt bringt die Struktur zum Leuchten.", "Ton contenu illumine la structure."],
    em: ["De maqueta a escaparate.", "De maqueta a aparador.", "From mockup to shop window.", "Da bozza a vetrina.", "Vom Modell zum Schaufenster.", "De la maquette à la vitrine."],
    sub: ["Tus fotos, tus servicios, tu voz. Empieza a parecerse a tu negocio.", "Les teves fotos, els teus serveis, la teva veu. Comença a semblar-se al teu negoci.", "Your photos, your services, your voice. It starts looking like your business.", "Le tue foto, i tuoi servizi, la tua voce. Inizia ad assomigliare alla tua attività.", "Deine Fotos, deine Leistungen, deine Stimme. Es fängt an, auszusehen wie dein Betrieb.", "Tes photos, tes services, ta voix. Ça commence à ressembler à ton commerce."],
    img: "/img/metodo/m3.jpg",
    alt: ["Fotografía realista ilustrada con IA: manos ordenando las fotos de un comercio junto a un móvil, sobre la mesa del taller", "Fotografia realista il·lustrada amb IA: mans ordenant les fotos d'un comerç al costat d'un mòbil, sobre la taula del taller", "Realistic photo illustrated with AI: hands sorting a shop's photos next to a phone, on the studio table", "Foto realistica illustrata con IA: mani che sistemano le foto di un negozio accanto a un telefono, sul tavolo dello studio", "Realistisches, mit KI illustriertes Foto: Hände sortieren die Fotos eines Geschäfts neben einem Handy, auf dem Studiotisch", "Photo réaliste illustrée par IA : des mains triant les photos d'un commerce à côté d'un téléphone, sur la table de l'atelier"],
  },
  {
    n: "n.04",
    clave: ["el calibre", "el calibre", "the measuring", "la misura", "die Messung", "la mesure"],
    titulo: ["Se mide todo antes de enseñarlo.", "Es mesura tot abans d'ensenyar-lo.", "Everything is measured before it's shown.", "Si misura tutto prima di mostrarlo.", "Es wird alles gemessen, bevor es gezeigt wird.", "On mesure tout avant de le montrer."],
    em: ["Velocidad, móvil, Google.", "Velocitat, mòbil, Google.", "Speed, mobile, Google.", "Velocità, mobile, Google.", "Geschwindigkeit, Handy, Google.", "Vitesse, mobile, Google."],
    sub: ["Los números que luego ves en el diagnóstico se miran aquí primero.", "Els números que després veus al diagnòstic es miren aquí primer.", "The numbers you later see in the diagnosis get checked here first.", "I numeri che poi vedi nella diagnosi si guardano qui prima.", "Die Zahlen, die du später in der Diagnose siehst, werden hier zuerst geprüft.", "Les chiffres que tu verras dans le diagnostic sont d'abord examinés ici."],
    img: "/img/metodo/m4.jpg",
    alt: ["Fotografía realista ilustrada con IA: pantalla con un medidor de velocidad web en verde, sobre el escritorio al anochecer", "Fotografia realista il·lustrada amb IA: pantalla amb un mesurador de velocitat web en verd, sobre l'escriptori al capvespre", "Realistic photo illustrated with AI: screen showing a green website speed meter, on the desk at dusk", "Foto realistica illustrata con IA: schermo con un misuratore di velocità web in verde, sulla scrivania al tramonto", "Realistisches, mit KI illustriertes Foto: Bildschirm mit grüner Website-Geschwindigkeitsanzeige, auf dem Schreibtisch in der Dämmerung", "Photo réaliste illustrée par IA : écran avec une jauge de vitesse web au vert, sur le bureau à la tombée du jour"],
  },
  {
    n: "n.05",
    clave: ["la salida", "la sortida", "the launch", "l'uscita", "der Start", "l'ouverture"],
    titulo: ["Y un día, abre.", "I un dia, obre.", "And one day, it opens.", "E un giorno, apre.", "Und eines Tages öffnet sie.", "Et un jour, ça ouvre."],
    em: ["Publicada, medida, a tu nombre.", "Publicada, mesurada, al teu nom.", "Published, measured, under your name.", "Pubblicato, misurato, a tuo nome.", "Veröffentlicht, gemessen, auf deinen Namen.", "Publié, mesuré, à ton nom."],
    sub: ["Y yo sigo al otro lado para lo que haga falta. Eso es el mantenimiento.", "I jo segueixo a l'altra banda per allò que calgui. Això és el manteniment.", "And I stay on the other end for whatever's needed. That's maintenance.", "E io resto dall'altra parte per ciò che serve. Questa è la manutenzione.", "Und ich bleibe am anderen Ende für alles, was nötig ist. Das ist die Pflege.", "Et je reste de l'autre côté pour tout ce qu'il faut. C'est ça, la maintenance."],
    img: "/img/metodo/m5.jpg",
    alt: ["Fotografía realista ilustrada con IA: una dueña de óptica sonriendo con su web nueva en el móvil, en su tienda a la luz del atardecer", "Fotografia realista il·lustrada amb IA: una propietària d'òptica somrient amb la seva web nova al mòbil, a la seva botiga a la llum del capvespre", "Realistic photo illustrated with AI: an optician owner smiling with her new website on her phone, in her shop in the evening light", "Foto realistica illustrata con IA: una titolare di ottica che sorride con il suo nuovo sito sul telefono, nel suo negozio alla luce della sera", "Realistisches, mit KI illustriertes Foto: eine Optikerin lächelt mit ihrer neuen Website auf dem Handy, in ihrem Laden im Abendlicht", "Photo réaliste illustrée par IA : une opticienne souriant avec son nouveau site sur son téléphone, dans sa boutique à la lumière du soir"],
  },
];

export default function Metodo() {
  const lang = useLang();
  const pick = (d: Duo) => pick6(lang, d);
  const [act, setAct] = useState(0);
  const [esMovil, setEsMovil] = useState<boolean | null>(null);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const f = () => setEsMovil(mq.matches);
    f();
    mq.addEventListener("change", f);
    return () => mq.removeEventListener("change", f);
  }, []);
  const [estatico, setEstatico] = useState(false);

  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.classList.contains("no-intro")
    ) {
      setEstatico(true);
    }
  }, []);

  const cabecera = (
    <>
      <div className="mb-14 flex items-baseline justify-between gap-6 border-b border-ink/18 pb-6 md:mb-20">
        <span className="lbl text-ochre">{tr(lang, "n.05 — el método", "n.05 — el mètode", "n.05 — the method", "n.05 — il metodo", "n.05 — die Methode", "n.05 — la méthode")}</span>
        <span className="lbl hidden text-mute md:block">{tr(lang, "cinco pasos · cero magia", "cinc passes · zero màgia", "five steps · zero magic", "cinque passi · zero magia", "fünf Schritte · keine Magie", "cinq étapes · zéro magie")}</span>
      </div>
      <h2 className="font-sans font-medium text-h2">
        <WordReveal plain as="span" text={tr(lang, "Así nace una web aquí.", "Així neix una web aquí.", "This is how a website is born here.", "È così che nasce un sito qui.", "So entsteht hier eine Website.", "C'est ainsi qu'un site naît ici.")} className="block" />
        <em className="font-serif italic">
          <WordReveal plain as="span" text={tr(lang, "Paso a paso, con luz natural.", "Pas a pas, amb llum natural.", "Step by step, in natural light.", "Passo dopo passo, con luce naturale.", "Schritt für Schritt, bei natürlichem Licht.", "Pas à pas, à la lumière naturelle.")} delay={0.18} />
        </em>
      </h2>
      <p className="mt-6 max-w-xl font-mono text-[13.5px] leading-relaxed text-mute">
        {tr(lang, "Lo que ves es lo que hay: cinco pasos, en orden, siempre.", "El que veus és el que hi ha: cinc passes, en ordre, sempre.", "What you see is what there is: five steps, in order, always.", "Ciò che vedi è ciò che c'è: cinque passi, in ordine, sempre.", "Was du siehst, ist, was es gibt: fünf Schritte, in Reihenfolge, immer.", "Ce que tu vois, c'est ce qu'il y a : cinq étapes, dans l'ordre, toujours.")}{" "}
        <span className="text-mute">{tr(lang, "Fotos del taller ilustradas con IA · el proceso es tal cual.", "Fotos del taller il·lustrades amb IA · el procés és tal qual.", "Studio photos illustrated with AI · the process is exactly like this.", "Foto dello studio illustrate con IA · il processo è proprio così.", "Studio-Fotos, mit KI illustriert · der Prozess ist genau so.", "Photos de l'atelier illustrées par IA · le processus est exactement ça.")}</span>
      </p>
    </>
  );

  /* — versión editorial estática: reduced-motion y robots — */
  if (estatico) {
    return (
      <section id="metodo" aria-label={tr(lang, "El método de trabajo del taller", "El mètode de treball del taller", "The studio's working method", "Il metodo di lavoro dello studio", "Die Arbeitsmethode des Studios", "La méthode de travail de l'atelier")} className="night-fallback border-t border-nink/18 bg-night px-6 py-24 text-nink md:px-12 md:py-40">
        {cabecera}
        <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {PASOS.map((b) => (
            <li key={b.n}>
              <figure className="overflow-hidden">
                <Image
                  src={b.img}
                  alt={pick(b.alt)}
                  width={900}
                  height={1200}
                  className="aspect-[3/4] w-full object-cover"
                  sizes="(min-width:1024px) 20vw, (min-width:640px) 45vw, 90vw"
                />
              </figure>
              <p className="lbl mt-4 text-ochre">{b.n} — {pick(b.clave)}</p>
              <p className="mt-2 font-sans text-lg font-medium leading-snug">{pick(b.titulo)}</p>
              <p className="mt-1 font-serif italic text-ochre">{pick(b.em)}</p>
              <p className="mt-2 font-mono text-[13px] leading-relaxed text-mute">{pick(b.sub)}</p>
            </li>
          ))}
        </ol>
      </section>
    );
  }

  return (
    <section id="metodo" aria-label={tr(lang, "El método de trabajo del taller", "El mètode de treball del taller", "The studio's working method", "Il metodo di lavoro dello studio", "Die Arbeitsmethode des Studios", "La méthode de travail de l'atelier")} className="night-fallback border-t border-nink/18 bg-night px-6 py-24 text-nink md:px-12 md:py-40">
      {cabecera}

      {/* v3.94.31 (auditoría 1.7): SSR = una sola implementación (la estática
          con el <ol>). El carrusel desktop y el acordeón móvil se montan SOLO
          en cliente según viewport — el crawler ya no ve el contenido dos
          veces. */}
      {esMovil === null ? (
        <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {PASOS.map((b) => (
            <li key={b.n}>
              <figure className="overflow-hidden">
                <Image
                  src={b.img}
                  alt={pick(b.alt)}
                  width={900}
                  height={1200}
                  className="aspect-[3/4] w-full object-cover"
                  sizes="(min-width:1024px) 20vw, (min-width:640px) 45vw, 90vw"
                />
              </figure>
              <p className="lbl mt-4 text-ochre">{b.n} — {pick(b.clave)}</p>
              <p className="mt-2 font-sans text-lg font-medium leading-snug">{pick(b.titulo)}</p>
              <p className="mt-1 font-serif italic text-ochre">{pick(b.em)}</p>
              <p className="mt-2 font-mono text-[13px] leading-relaxed text-mute">{pick(b.sub)}</p>
            </li>
          ))}
        </ol>
      ) : !esMovil ? (
      /* escritorio: la fila que respira (Expand-OnHover adaptado a la casa) */
      <div className="mt-16 hidden h-[68svh] max-h-[720px] min-h-[480px] lg:flex">
        {PASOS.map((b, i) => {
          const abierto = act === i;
          return (
            <div
              key={b.n}
              role="button"
              tabIndex={0}
              aria-expanded={abierto}
              aria-label={`${b.n} — ${pick(b.clave)}: ${pick(b.titulo)}`}
              onMouseEnter={() => setAct(i)}
              onFocus={() => setAct(i)}
              onClick={() => setAct(i)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setAct(i);
                }
              }}
              style={{ flexGrow: abierto ? 4.4 : 1, flexBasis: 0 }}
              className="relative min-w-0 cursor-pointer overflow-hidden border-l border-ink/18 outline-none transition-[flex-grow] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] first:border-l-0 focus-visible:ring-2 focus-visible:ring-ochre"
            >
              <Image
                src={b.img}
                alt={pick(b.alt)}
                fill
                sizes={abierto ? "62vw" : "14vw"}
                className={`object-cover transition-all duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  abierto ? "scale-100 grayscale-0" : "scale-110 grayscale-[45%]"
                }`}
              />
              <div
                aria-hidden
                className={`absolute inset-0 bg-gradient-to-t from-[#16120E]/90 via-[#16120E]/20 to-transparent transition-opacity duration-500 ${
                  abierto ? "opacity-100" : "opacity-50"
                }`}
              />

              {/* plegado: número arriba, rótulo vertical abajo */}
              <div
                aria-hidden={abierto}
                className={`absolute inset-0 flex flex-col justify-between p-5 transition-opacity duration-300 ${
                  abierto ? "opacity-0" : "opacity-100"
                }`}
              >
                <span className="lbl text-[#F4EFE6]/85">{b.n}</span>
                <span className="max-h-[55%] self-start overflow-hidden font-sans text-lg font-medium tracking-tight text-[#F4EFE6] [text-orientation:mixed] [writing-mode:vertical-rl]">
                  {pick(b.clave)}
                </span>
              </div>

              {/* abierto: el relato completo (siempre en el DOM) */}
              <div
                className={`absolute inset-0 flex flex-col justify-between p-6 transition-all duration-500 xl:p-8 ${
                  abierto ? "translate-y-0 opacity-100 delay-150" : "translate-y-4 opacity-0"
                }`}
              >
                <span className="lbl text-[#E8B34B]">{b.n} — {pick(b.clave)}</span>
                <div>
                  <p className="font-sans text-2xl font-medium leading-tight text-[#F4EFE6] xl:text-3xl">{pick(b.titulo)}</p>
                  <p className="mt-2 font-serif italic text-lg text-[#E8B34B] xl:text-xl">{pick(b.em)}</p>
                  <p className="mt-3 max-w-sm font-mono text-[13px] leading-relaxed text-[#F4EFE6]/75">{pick(b.sub)}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      ) : (
      /* móvil: acordeón vertical, un paso abierto cada vez */
      <div className="mt-12 lg:hidden">
        {PASOS.map((b, i) => {
          const abierto = act === i;
          return (
            <div key={b.n} className="border-b border-ink/18 first:border-t">
              <button
                type="button"
                aria-expanded={abierto}
                aria-controls={`metodo-paso-${i}`}
                onClick={() => setAct(abierto ? -1 : i)}
                className="flex w-full items-center justify-between gap-4 py-5 text-left"
              >
                <span className="flex items-baseline gap-4">
                  <span className="lbl text-ochre">{b.n}</span>
                  <span className="font-sans text-2xl font-medium tracking-tight">{pick(b.clave)}</span>
                </span>
                <span aria-hidden className="font-sans text-2xl text-mute">{abierto ? "−" : "+"}</span>
              </button>
              <AnimatePresence initial={false}>
                {abierto && (
                  <motion.div
                    id={`metodo-paso-${i}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.55, ease: EASE }}
                    className="overflow-hidden"
                  >
                    <figure className="relative mb-5 overflow-hidden">
                      <Image
                        src={b.img}
                        alt={pick(b.alt)}
                        width={900}
                        height={1200}
                        className="aspect-[4/3] w-full object-cover"
                        sizes="90vw"
                      />
                    </figure>
                    <p className="font-sans text-lg font-medium leading-snug">
                      {pick(b.titulo)} <em className="font-serif italic text-ochre">{pick(b.em)}</em>
                    </p>
                    <p className="mt-2 max-w-md pb-7 font-mono text-[13px] leading-relaxed text-mute">{pick(b.sub)}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
      )}
    </section>
  );
}
