// v3.22 — The SAME cases in English (1:1 translation of casos.ts).
// Same doctrine: only what can be verified.
import type { Caso } from "./casos";

export const CASOS_EN: Caso[] = [
  {
    slug: "optica-cardedeu",
    name: "The Cardedeu optician's",
    sector: "Optician\u2019s",
    lugar: "Cardedeu (Vallès Oriental)",
    año: "2025",
    resultado: "They find it on Google, it loads instantly and answers on its own",
    problema:
      "They lived off word of mouth: the website was a dead business card that brought nobody through the door.",
    solucion:
      "A truly immersive website, with an assistant in four languages and built to be found locally: anyone searching for an optician in Cardedeu or the Vallès Oriental finds them, not the first result on Google Maps.",
    beneficio: "In plain words: the website is well-built inside and easy to find — people who search find it, it loads instantly and answers on its own. That's customers walking through the door without relying only on word of mouth.",
    url: "https://quatre40optics.com/es",
    stat: { n: "95/100", label: "average Google score, out of 100 — with two perfect scores (100) in what matters most: being found and working well on mobile. Link to check it." },
    chips: ["Immersive website", "built to be found locally", "Word of mouth → search engine"],
    cover: "/img/optica-cardedeu-cover.jpg",
    detail: "/img/optica-cardedeu-detail.avif",
    video: {
      src: "/video/caso-optica-cardedeu.mp4",
      poster: "/img/caso-optica-cardedeu-poster.jpg",
      nota: "a workshop sample piece: an optician's website in motion, illustrated with AI",
    },
    psi: {
      score: 95,
      // lab metrics retiradas: eran del informe del 5 ago; la medición del 6 ago
      // llegó con las 4 categorías. Cuando se vuelva a medir, se reponen con fecha.
      fecha: "6 Aug 2026",
      verifyUrl: "https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fquatre40optics.com",
      cats: [
        { label: "easy for everyone to use", score: 86 },
        { label: "works without hiccups", score: 100 },
        { label: "shows up on Google", score: 100 },
      ],
    },
  },
  {
    slug: "arnamar",
    name: "Arnamar",
    sector: "Renovations & interior design",
    lugar: "Barcelona",
    año: "2025",
    resultado: "The client sees their renovation before paying for it",
    problema:
      "Nobody pays for a renovation blind: without seeing it, doubt freezes the decision and the quote dies in a drawer.",
    solucion:
      "Generative AI that draws the renovation over the photo of your own home. The \u201cbefore\u201d becomes the \u201cafter\u201d, and indecision becomes a signature.",
    beneficio: "In plain words: the client sees their renovation drawn over a photo of their own home before paying. The doubt disappears and the quote stops dying in a drawer.",
    url: "https://www.arnamar.com",
    stat: { n: "photo → signature", label: "the client sees their renovation drawn over the photo of their home before deciding" },
    chips: ["Generative AI", "Renovation visualisation", "Fewer dead quotes"],
    cover: "/img/arnamar-cover.jpg",
    detail: "/img/arnamar-detail.avif",
    antes: "/img/arnamar-antes.avif",
    despues: "/img/arnamar-despues.avif",
    antesNota: "their previous website ↔ the current one, with Imagina AI in the menu: the still brochure learned to draw renovations",
  },
];
