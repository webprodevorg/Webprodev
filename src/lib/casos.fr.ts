// v3.22 — Les MÊMES cas en français (traduction 1:1 de casos.ts).
// Même doctrine : seulement le vérifiable.
import type { Caso } from "./casos";

export const CASOS_FR: Caso[] = [
  {
    slug: "optica-cardedeu",
    name: "L'opticien de Cardedeu",
    sector: "Magasin d'optique",
    lugar: "Cardedeu (Vallès Oriental)",
    año: "2025",
    resultado: "On la trouve sur Google, elle charge instantanément et répond toute seule",
    problema:
      "Ils vivaient du bouche à oreille : le site était une carte de visite morte qui ne faisait entrer personne.",
    solucion:
      "Un site vraiment immersif, avec un assistant en quatre langues et pensé pour être trouvé dans le coin : qui cherche un opticien à Cardedeu ou dans le Vallès Oriental les trouve eux, pas le premier de Google Maps.",
    beneficio: "En clair : le site est fonctionne sans accroc et facile à trouver — celui qui cherche le trouve, il charge instantanément et répond tout seul. Ce sont des clients qui entrent par la porte sans dépendre seulement du bouche-à-oreille.",
    url: "https://quatre40optics.com/es",
    stat: { n: "95/100", label: "note moyenne de Google, sur 100 — avec deux maximums (100) sur ce qui compte le plus : se faire trouver et bien fonctionner sur mobile. Lien pour vérifier." },
    chips: ["Site immersif", "pensé pour être trouvé dans le coin", "Bouche à oreille → moteur de recherche"],
    cover: "/img/optica-cardedeu-cover.jpg",
    detail: "/img/optica-cardedeu-detail.avif",
    video: {
      src: "/video/caso-optica-cardedeu.mp4",
      poster: "/img/caso-optica-cardedeu-poster.jpg",
      nota: "pièce de démonstration de l'atelier : le site d'un opticien en mouvement, illustré par IA",
    },
    psi: {
      score: 95,
      // lab metrics retiradas: eran del informe del 5 ago; la medición del 6 ago
      // llegó con las 4 categorías. Cuando se vuelva a medir, se reponen con fecha.
      fecha: "6 août 2026",
      verifyUrl: "https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fquatre40optics.com",
      cats: [
        { label: "s'utilise bien sur mobile", score: 86 },
        { label: "bien fait à l’intérieur", score: 100 },
        { label: "apparaît sur Google", score: 100 },
      ],
    },
  },
  {
    slug: "arnamar",
    name: "Arnamar",
    sector: "Rénovation & architecture d'intérieur",
    lugar: "Barcelona",
    año: "2025",
    resultado: "Le client voit sa rénovation avant de la payer",
    problema:
      "Personne ne paie une rénovation à l'aveugle : sans la voir, le doute fige la décision et le devis meurt dans un tiroir.",
    solucion:
      "IA générative qui dessine la rénovation sur la photo de ta propre maison. L'« avant » devient « après », et l'indécision devient signature.",
    beneficio: "En clair : le client voit sa rénovation dessinée sur la photo de sa propre maison avant de payer. Le doute disparaît et le devis cesse de mourir dans un tiroir.",
    url: "https://www.arnamar.com",
    stat: { n: "photo → signature", label: "le client voit sa rénovation dessinée sur la photo de sa maison avant de décider" },
    chips: ["IA générative", "Visualisation de rénovations", "Moins de devis morts"],
    cover: "/img/arnamar-cover.jpg",
    detail: "/img/arnamar-detail.avif",
    antes: "/img/arnamar-antes.avif",
    despues: "/img/arnamar-despues.avif",
    antesNota: "leur site précédent ↔ l'actuel, avec Imagina AI dans le menu : la brochure immobile a appris à dessiner des rénovations",
  },
];
