// v3.22 — Gli STESSI casi in italiano (traduzione 1:1 di casos.ts).
// Stessa dottrina: solo ciò che è verificabile.
import type { Caso } from "./casos";

export const CASOS_IT: Caso[] = [
  {
    slug: "optica-cardedeu",
    name: "L'ottica di Cardedeu",
    sector: "Ottica",
    lugar: "Cardedeu (Vallès Oriental)",
    año: "2025",
    resultado: "La trovano su Google, carica all'istante e risponde da solo",
    problema:
      "Vivevano di passaparola: il sito era un biglietto da visita morto che non portava nessuno in negozio.",
    solucion:
      "Un sito davvero immersivo, con assistente in quattro lingue e pensato per farsi trovare in zona: chi cerca un'ottica a Cardedeu o nel Vallès Oriental trova loro, non il primo di Google Maps.",
    beneficio: "In parole povere: il sito è funziona senza intoppi e facile da trovare — lo trova chi lo cerca, carica all'istante e risponde da solo. Sono clienti che entrano dalla porta senza dipendere solo dal passaparola.",
    url: "https://quatre40optics.com/es",
    stat: { n: "95/100", label: "punteggio medio di Google, su 100 — con due massimi (100) in ciò che conta di più: farsi trovare e funzionare bene sul telefono. Link per verificarlo." },
    chips: ["Sito immersivo", "pensato per farsi trovare in zona", "Passaparola → motore di ricerca"],
    cover: "/img/optica-cardedeu-cover.jpg",
    detail: "/img/optica-cardedeu-detail.avif",
    video: {
      src: "/video/caso-optica-cardedeu.mp4",
      poster: "/img/caso-optica-cardedeu-poster.jpg",
      nota: "pezzo dimostrativo del laboratorio: il sito di un'ottica in movimento, illustrato con IA",
    },
    psi: {
      score: 95,
      // lab metrics retiradas: eran del informe del 5 ago; la medición del 6 ago
      // llegó con las 4 categorías. Cuando se vuelva a medir, se reponen con fecha.
      fecha: "6 ago 2026",
      verifyUrl: "https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fquatre40optics.com",
      cats: [
        { label: "si usa bene sul telefono", score: 86 },
        { label: "funziona senza intoppi", score: 100 },
        { label: "compare su Google", score: 100 },
      ],
    },
  },
  {
    slug: "arnamar",
    name: "Arnamar",
    sector: "Ristrutturazioni e interior design",
    lugar: "Barcelona",
    año: "2025",
    resultado: "Il cliente vede la sua ristrutturazione prima di pagarla",
    problema:
      "Nessuno paga una ristrutturazione alla cieca: senza vederla, il dubbio congela la decisione e il preventivo muore in un cassetto.",
    solucion:
      "IA generativa che disegna la ristrutturazione sulla foto di casa tua. Il \u201cprima\u201d diventa \u201cdopo\u201d, e l'indecisione firma.",
    beneficio: "In parole povere: il cliente vede la sua ristrutturazione disegnata sulla foto di casa sua prima di pagare. Il dubbio sparisce e il preventivo smette di morire in un cassetto.",
    url: "https://www.arnamar.com",
    stat: { n: "foto → firma", label: "il cliente vede la sua ristrutturazione disegnata sulla foto di casa prima di decidere" },
    chips: ["IA generativa", "Visualizzazione ristrutturazioni", "Meno preventivi morti"],
    cover: "/img/arnamar-cover.jpg",
    detail: "/img/arnamar-detail.avif",
    antes: "/img/arnamar-antes.avif",
    despues: "/img/arnamar-despues.avif",
    antesNota: "il loro sito precedente ↔ l'attuale, con Imagina AI nel menu: il brochure fermo ha imparato a disegnare ristrutturazioni",
  },
];
