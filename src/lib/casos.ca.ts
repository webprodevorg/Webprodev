// v3.21 — Els MATEIXOS casos en català. Traducció 1:1 de casos.ts (Catalunya
// és el mercat del taller; el català no podía ser un pegat). Si un dato canvia,
// canvia en els dos fitxers — mateixa doctrina: només el verificable.
import type { Caso } from "./casos";

export const CASOS_CA: Caso[] = [
  {
    slug: "optica-cardedeu",
    name: "L'òptica de Cardedeu",
    sector: "Òptica",
    lugar: "Cardedeu (Vallès Oriental)",
    año: "2025",
    resultado: "La troben a Google, carrega a l'instant i atén sola",
    problema:
      "Vivien del boca a boca: la web era una targeta de visita morta que no portava ningú per la porta.",
    solucion:
      "Una web immersiva de debò, amb assistent en quatre idiomes i pensada perquè els trobin a la seva zona: qui busca òptica a Cardedeu o al Vallès Oriental els troba a ells, no al primer de Google Maps.",
    beneficio: "En cristià: la web està funciona sense fallades i fàcil de trobar — la troba qui la busca, carrega a l'instant i atén sola. Això són clients que entren per la porta sense dependre només del boca-orella.",
    url: "https://quatre40optics.com/es",
    stat: { n: "95/100", label: "nota mitjana de Google, sobre 100 — amb dos màxims (100) en el que més importa: que et trobin i que funcioni bé al mòbil. Enllaç per comprovar-ho." },
    chips: ["Web immersiva", "feta perquè la trobin a la seva zona", "Boca a boca → cercador"],
    cover: "/img/optica-cardedeu-cover.jpg",
    detail: "/img/optica-cardedeu-detail.avif",
    video: {
      src: "/video/caso-optica-cardedeu.mp4",
      poster: "/img/caso-optica-cardedeu-poster.jpg",
      nota: "peça de mostra del taller: una web d'òptica en moviment, il·lustrada amb IA",
    },
    psi: {
      score: 95,
      // lab metrics retiradas: eran del informe del 5 ago; la medición del 6 ago
      // llegó con las 4 categorías. Cuando se vuelva a medir, se reponen con fecha.
      fecha: "6 ago 2026",
      verifyUrl: "https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fquatre40optics.com",
      cats: [
        { label: "es fa servir bé al mòbil", score: 86 },
        { label: "funciona sense fallades", score: 100 },
        { label: "apareix a Google", score: 100 },
      ],
    },
  },
  {
    slug: "arnamar",
    name: "Arnamar",
    sector: "Reformes i interiorisme",
    lugar: "Barcelona",
    año: "2025",
    resultado: "El client veu la seva reforma abans de pagar-la",
    problema:
      "Ningú paga una reforma a cegues: sense veure-la, el dubte congela la decisió i el pressupost mor en un calaix.",
    solucion:
      "IA generativa que dibuixa la reforma sobre la foto de casa teva. L'«abans» es converteix en «després», i la indecisió en signatura.",
    beneficio: "En cristià: el client ve la seva reforma dibuixada sobre la foto de casa seva abans de pagar. El dubte desapareix i el pressupost deixa de morir en un calaix.",
    url: "https://www.arnamar.com",
    stat: { n: "foto → signatura", label: "el client veu la seva reforma dibuixada sobre la foto de casa seva abans de decidir" },
    chips: ["IA generativa", "Visualització de reformes", "Menys pressupostos morts"],
    cover: "/img/arnamar-cover.jpg",
    detail: "/img/arnamar-detail.avif",
    antes: "/img/arnamar-antes.avif",
    despues: "/img/arnamar-despues.avif",
    antesNota: "la seva web anterior ↔ l'actual, amb Imagina IA al menú: el fulletó quiet va aprendre a dibuixar reformes",
  },
];
