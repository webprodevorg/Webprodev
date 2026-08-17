"use client";
import { useRef } from "react";
import { useAutoVideo } from "./fx";
import { useLang } from "@/lib/useLang";
import { tr } from "@/lib/i18n";

/* InstaPost — mock de publicación de Instagram para ALBERGAR demos UGC del taller.
   Va siempre con la etiqueta «Contenido generado con IA» visible (transparencia = marca)
   y nota legal en el caption: marcas que aparezcan son artefactos de la generación. */
export default function InstaPost() {
  const lang = useLang();
  const videoRef = useRef<HTMLVideoElement>(null);
  useAutoVideo(videoRef, "/img/demo-ugc-poster.jpg");

  return (
    <figure className="mx-auto w-full max-w-[300px] md:max-w-[330px]">
      <div className="overflow-hidden rounded-2xl border border-nink/24 bg-white text-neutral-900 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.55)]">
        {/* cabecera de cuenta */}
        <div className="flex items-center gap-2.5 px-3 py-2.5">
          <span
            aria-hidden
            className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-tr from-amber-500 via-rose-500 to-fuchsia-600 p-[2px]"
          >
            <span className="flex h-full w-full items-center justify-center rounded-full bg-white font-sans text-[12.5px] font-bold tracking-tight">
              40
            </span>
          </span>
          <div className="min-w-0 flex-1 leading-tight">
            <p className="truncate text-[13.5px] font-semibold">{tr(lang, "tu.negocio", "el.teu.negoci", "your.business", "la.tua.attivita", "dein.betrieb", "ton.commerce")}</p>
            <p className="text-[12.5px] text-neutral-500">{tr(lang, "Audio original", "Àudio original", "Original audio", "Audio originale", "Originalton", "Audio original")}</p>
          </div>
          <svg viewBox="0 0 24 24" className="h-5 w-5 fill-neutral-700" aria-hidden>
            <circle cx="5" cy="12" r="1.7" />
            <circle cx="12" cy="12" r="1.7" />
            <circle cx="19" cy="12" r="1.7" />
          </svg>
        </div>

        {/* pieza de vídeo */}
        <div className="relative aspect-[9/16] bg-night">
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover"
            src="/video/demo-ugc.mp4"
            poster="/img/demo-ugc-poster.jpg"
            muted
            loop
            disableRemotePlayback
            playsInline
            preload="none"
            aria-label={tr(lang, "Demo de vídeo generado con IA", "Demo de vídeo generat amb IA", "Demo of an AI-generated video", "Demo di un video generato con IA", "Demo eines KI-generierten Videos", "Démo d'une vidéo générée par IA")}
          >
            <track kind="captions" src="/video/captions/demo-ugc.vtt" srcLang="es" label="Descripción (es)" />
          </video>
          {/* etiqueta IA — obligatoria en esta casa */}
          <span className="absolute right-2.5 top-2.5 z-10 rounded-full bg-black/60 px-2.5 py-1 font-sans text-[11px] font-semibold tracking-wide text-white backdrop-blur-sm">
            {tr(lang, "✦ Contenido generado con IA", "✦ Contingut generat amb IA", "✦ AI-generated content", "✦ Contenuto generato con IA", "✦ KI-generierter Inhalt", "✦ Contenu généré par IA")}
          </span>
        </div>

        {/* acciones */}
        <div className="flex items-center gap-4 px-3 pt-2.5" aria-hidden>
          <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-neutral-900 stroke-[1.8]">
            <path d="M12 20.7c-5.2-3.2-8.5-6.4-8.5-10A4.6 4.6 0 0 1 8 6c1.7 0 3.1.9 4 2.3A4.9 4.9 0 0 1 16 6a4.6 4.6 0 0 1 4.5 4.7c0 3.6-3.3 6.8-8.5 10Z" />
          </svg>
          <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-neutral-900 stroke-[1.8]">
            <path d="M21 12a8.4 8.4 0 0 1-8.5 8.2c-1.2 0-2.4-.2-3.4-.7L3 21l1.6-5.6A8 8 0 0 1 3.5 12 8.4 8.4 0 0 1 12 3.8 8.4 8.4 0 0 1 21 12Z" />
          </svg>
          <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-neutral-900 stroke-[1.8]">
            <path d="m21 3-9.5 9.5M21 3l-6.8 18-2.7-8.5L3 9.8 21 3Z" />
          </svg>
          <svg viewBox="0 0 24 24" className="ml-auto h-6 w-6 fill-none stroke-neutral-900 stroke-[1.8]">
            <path d="M6 3.5h12V21l-6-4.5L6 21V3.5Z" />
          </svg>
        </div>

        {/* likes + caption */}
        <div className="px-3 pb-3 pt-1.5">
          <p className="text-[13.5px] font-semibold">{tr(lang, "1.283 Me gusta", "1.283 M'agrada", "1,283 likes", "1.283 Mi piace", "1.283 Gefällt mir", "1 283 J'aime")}</p>
          <p className="mt-1 text-[13.5px] leading-snug">
            <span className="font-semibold">{tr(lang, "tu.negocio", "el.teu.negoci", "your.business", "la.tua.attivita", "dein.betrieb", "ton.commerce")}</span> {tr(lang,
              "POV: las gafas de los clientes acaban de subir de nivel ✨",
              "POV: les ulleres dels clients acaben de pujar de nivell ✨",
              "POV: your customers' glasses just leveled up ✨",
              "POV: gli occhiali dei clienti sono appena saliti di livello ✨",
              "POV: Die Brillen deiner Kunden sind gerade ein Level höher ✨",
              "POV : les lunettes des clients viennent de monter de niveau ✨")}{" "}
            <span className="text-neutral-500">{tr(lang, "#opticademibarrio", "#opticadelmeubarri", "#localoptician", "#otticodiquartiere", "#optikervonhier", "#opticiendequartier")} #demougc</span>
          </p>
          <p className="mt-1.5 text-[12.5px] leading-snug text-neutral-500">
            {tr(lang,
              "Pieza de demostración producida con IA. Si apareciera alguna marca, es un artefacto del proceso generativo — no hay relación ni encargo comercial. En entregas reales solo sale la tuya.",
              "Peça de demostració produïda amb IA. Si hi aparegués alguna marca, és un artefacte del procés generatiu — no hi ha relació ni encàrrec comercial. En lliuraments reals només hi surt la teva.",
              "Demo piece produced with AI. If any brand appears, it's an artifact of the generative process — no relationship, no commercial commission. In real deliveries only yours shows.",
              "Pezzo dimostrativo prodotto con IA. Se apparisse qualche marchio, è un artefatto del processo generativo — nessuna relazione né incarico commerciale. Nelle consegne reali esce solo il tuo.",
              "Demo-Stück, mit KI produziert. Falls eine Marke erscheint, ist sie ein Artefakt des Generierungsprozesses — keine Beziehung, kein Auftrag. Bei echten Lieferungen ist nur deine zu sehen.",
              "Pièce de démonstration produite avec IA. Si une marque apparaît, c'est un artefact du processus génératif — aucune relation ni commande commerciale. Dans les livraisons réelles, seule la tienne apparaît.")}
          </p>
        </div>
      </div>

      <figcaption className="mt-3 font-mono text-[12.5px] text-ash">
        {tr(lang,
          "fig.02 — ejemplo de vídeo estilo recomendación de cliente, etiquetado como lo que es: IA bien dicha.",
          "fig.02 — exemple de vídeo estil recomanació de client, etiquetat com el que és: IA ben dita.",
          "fig.02 — example of a customer-recommendation style video, labelled as what it is: AI said out loud.",
          "fig.02 — esempio di video in stile raccomandazione di un cliente, etichettato per quello che è: IA detta bene.",
          "fig.02 — Beispiel eines Videos im Stil einer Kundenempfehlung, gekennzeichnet als das, was es ist: KI, klar gesagt.",
          "fig.02 — exemple de vidéo style recommandation de client, étiquetée comme ce qu'elle est : de l'IA bien dite.")}
      </figcaption>
    </figure>
  );
}
