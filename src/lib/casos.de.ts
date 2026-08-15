// v3.22 — DIESELBEN Fälle auf Deutsch (1:1-Übersetzung von casos.ts).
// Gleiche Doktrin: nur das Überprüfbare.
import type { Caso } from "./casos";

export const CASOS_DE: Caso[] = [
  {
    slug: "optica-cardedeu",
    name: "Der Optiker aus Cardedeu",
    sector: "Optikergeschäft",
    lugar: "Cardedeu (Vallès Oriental)",
    año: "2025",
    resultado: "Man findet sie bei Google, sie lädt sofort und antwortet von selbst",
    problema:
      "Sie lebten von Mundpropaganda: Die Website war eine tote Visitenkarte, die niemanden durch die Tür brachte.",
    solucion:
      "Eine wirklich immersive Website, mit einem Assistenten in vier Sprachen und gebaut, um in der Gegend gefunden zu werden: Wer in Cardedeu oder im Vallès Oriental einen Optiker sucht, findet sie — nicht den Ersten bei Google Maps.",
    beneficio: "In klaren Worten: Die Website ist funktioniert ohne Hänger und leicht zu finden — wer sucht, findet sie, sie lädt sofort und antwortet von selbst. Das sind Kunden, die zur Tür reinkommen, ohne nur auf Mundpropaganda zu setzen.",
    url: "https://quatre40optics.com/es",
    stat: { n: "95/100", label: "durchschnittliche Google-Wertung von 100 — mit zwei Höchstwerten (100) bei dem, was am meisten zählt: gefunden zu werden und am Handy gut zu funktionieren. Link zum Prüfen." },
    chips: ["Immersive Website", "gebaut, um in der Gegend gefunden zu werden", "Mundpropaganda → Suchmaschine"],
    cover: "/img/optica-cardedeu-cover.jpg",
    detail: "/img/optica-cardedeu-detail.avif",
    video: {
      src: "/video/caso-optica-cardedeu.mp4",
      poster: "/img/caso-optica-cardedeu-poster.jpg",
      nota: "Musterstück der Werkstatt: die Website eines Optikers in Bewegung, mit KI illustriert",
    },
    psi: {
      score: 95,
      // lab metrics retiradas: eran del informe del 5 ago; la medición del 6 ago
      // llegó con las 4 categorías. Cuando se vuelva a medir, se reponen con fecha.
      fecha: "6. Aug 2026",
      verifyUrl: "https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fquatre40optics.com",
      cats: [
        { label: "für alle leicht zu nutzen", score: 86 },
        { label: "funktioniert ohne Hänger", score: 100 },
        { label: "bei Google leicht zu finden", score: 100 },
      ],
    },
  },
  {
    slug: "arnamar",
    name: "Arnamar",
    sector: "Renovierungen & Innenarchitektur",
    lugar: "Barcelona",
    año: "2025",
    resultado: "Der Kunde sieht seine Renovierung, bevor er sie bezahlt",
    problema:
      "Niemand zahlt eine Renovierung blind: Ohne sie zu sehen, friert der Zweifel die Entscheidung ein und das Angebot stirbt in einer Schublade.",
    solucion:
      "Generative KI, die die Renovierung auf das Foto deines eigenen Hauses zeichnet. Das \u201eVorher\u201c wird zum \u201eNachher\u201c, und die Unentschlossenheit zur Unterschrift.",
    beneficio: "In klaren Worten: Der Kunde sieht seine Renovierung auf das Foto seines eigenen Hauses gezeichnet, bevor er zahlt. Der Zweifel verschwindet und das Angebot stirbt nicht mehr in der Schublade.",
    url: "https://www.arnamar.com",
    stat: { n: "Foto → Unterschrift", label: "der Kunde sieht seine Renovierung auf dem Foto seines Hauses gezeichnet, bevor er entscheidet" },
    chips: ["Generative KI", "Renovierungs-Visualisierung", "Weniger tote Angebote"],
    cover: "/img/arnamar-cover.jpg",
    detail: "/img/arnamar-detail.avif",
    antes: "/img/arnamar-antes.avif",
    despues: "/img/arnamar-despues.avif",
    antesNota: "ihre vorherige Website ↔ die aktuelle, mit Imagina AI im Menü: die stille Broschüre lernte, Renovierungen zu zeichnen",
  },
];
