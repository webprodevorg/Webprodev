"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useAutoVideo, WordReveal } from "./fx";
import { useLang } from "@/lib/useLang";
import { tr } from "@/lib/i18n";

/* Interludio n.00 — acto cinemático entre el hero y el coste.
   Metraje de marca (aurora → cristal) generado con IA en el taller, etiquetado como tal.
   Parallax suave ligado al scroll; con reduced-motion queda el póster estático. */
export default function Intermezzo() {
  const lang = useLang();
  const ref = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  useAutoVideo(videoRef, "/img/interludio-aurora-poster.jpg");

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-9%", "9%"]);

  return (
    <section
      ref={ref}
      aria-label={tr(lang, "Interludio — la identidad en movimiento", "Interludi — la identitat en moviment", "Interlude — the identity in motion", "Interludio — l'identità in movimento", "Zwischenspiel — die Identität in Bewegung", "Interlude — l'identité en mouvement")}
      className="night-fallback relative h-[92svh] overflow-clip bg-night text-nink"
    >
      {/* metraje con parallax */}
      <motion.div style={{ y }} className="absolute inset-[-12%_0]">
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          src="/video/interludio-aurora.mp4"
          muted
          loop
          disableRemotePlayback
          playsInline
          preload="none"
          aria-hidden
        />
      </motion.div>

      {/* veladura para legibilidad */}
      <div aria-hidden className="absolute inset-0 bg-night/45" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-night to-transparent" />

      {/* statement */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <p className="lbl mb-8 text-nink/70">{tr(lang, "interludio — la firma, en movimiento", "interludi — la signatura, en moviment", "interlude — the signature, in motion", "interludio — la firma, in movimento", "Zwischenspiel — die Signatur, in Bewegung", "interlude — la signature, en mouvement")}</p>
        <h2 className="font-sans font-medium text-h2">
          <WordReveal as="span" text={tr(lang, "No es una agencia.", "No és una agència.", "Not an agency.", "Non è un'agenzia.", "Keine Agentur.", "Pas une agence.")} className="block" />
          <em className="font-serif italic">
            <WordReveal as="span" text={tr(lang, "Es un taller con motor.", "És un taller amb motor.", "A studio with an engine.", "Uno studio con un motore.", "Ein Studio mit Motor.", "Un atelier avec un moteur.")} delay={0.2} />
          </em>
        </h2>
        <p className="mt-8 max-w-md text-pretty text-sm leading-relaxed text-nink/90 md:max-w-lg md:text-base">
          {tr(lang,
            "Para peluquerías, clínicas, tiendas y negocios con clientes entrando y saliendo: gente que ya trabaja bien y merece que se note también en internet.",
            "Per a perruqueries, clíniques, botigues i negocis amb clients entrant i sortint: gent que ja treballa bé i mereix que es noti també a internet.",
            "For hair salons, clinics, shops and businesses with customers coming and going: people who already do good work and deserve for it to show online too.",
            "Per parrucchieri, cliniche, negozi e attività con clienti che entrano ed escono: gente che già lavora bene e merita che si veda anche online.",
            "Für Friseure, Kliniken, Geschäfte und Betriebe mit Kundenverkehr: Menschen, die bereits gute Arbeit leisten und es verdienen, dass man das auch online sieht.",
            "Pour les salons de coiffure, cliniques, boutiques et commerces avec du passage : des gens qui font déjà du bon travail et méritent que ça se voie aussi sur internet.")}
        </p>
      </div>

      <p className="lbl absolute bottom-5 left-6 z-10 text-nink/75 md:left-12">
        {tr(lang,
          "fig.00 — vídeo de marca generado con IA, montado a mano en este taller",
          "fig.00 — vídeo de marca generat amb IA, muntat a mà en aquest taller",
          "fig.00 — brand video generated with AI, edited by hand in this studio",
          "fig.00 — video di marca generato con IA, montato a mano in questo studio",
          "fig.00 — mit KI generiertes Markenvideo, von Hand geschnitten in diesem Studio",
          "fig.00 — vidéo de marque générée par IA, montée à la main dans cet atelier")}
      </p>
    </section>
  );
}
