// v3.22 — Le test en français (traduction 1:1 de test.ts : questions,
// profils, messages WhatsApp). Mêmes ids, points, marques et bifurcations :
// la logique ne change pas — seul le texte lu par le visiteur change.
import type { Pregunta, Perfil, MensajeWA } from "./test";

export const PREGUNTAS_FR: Record<string, Pregunta> = {
  sector: {
    id: "sector",
    texto: "C'est quoi, ton activité ?",
    sub: "Pour te donner des exemples de ton monde, pas des généralités.",
    opciones: [
      { texto: "Boutique ou commerce local", puntos: 0, marca: "boutique" },
      { texto: "Restaurant, bar ou hôtellerie", puntos: 0, marca: "restauration" },
      { texto: "Clinique, santé ou bien-être", puntos: 0, marca: "clinique" },
      { texto: "Rénovation, bâtiment ou services techniques", puntos: 0, marca: "rénovation" },
      { texto: "Cabinet ou services (conseil, immobilier…)", puntos: 0, marca: "services" },
      { texto: "Autre chose", puntos: 0, marca: "commerce local" },
    ],
  },

  // ── Branche AVEC site ──
  movil: {
    id: "movil",
    texto: "Ouvre ton site sur ton téléphone, là, maintenant. Ça donne quoi ?",
    sub: "La plupart de tes clients te regardent depuis leur poche, pas depuis un ordinateur.",
    opciones: [
      { texto: "Parfait : lisible et utilisable sans effort", puntos: 3 },
      { texto: "Ça passe, mais il faut zoomer", puntos: 1, marca: "sur mobile ça rend moyennement" },
      { texto: "Mal : boutons impossibles, texte minuscule", puntos: 0, marca: "sur mobile ça rend très mal" },
      { texto: "En fait, je n'avais jamais regardé", puntos: 1, marca: "je n'avais jamais regardé mon site sur mobile" },
    ],
  },
  telefono: {
    id: "telefono",
    texto: "Sur cette même vue mobile : tu peux t'appeler toi-même en UN toucher ?",
    opciones: [
      { texto: "Oui, je touche le numéro et ça appelle", puntos: 3 },
      { texto: "Non : il faut mémoriser et taper", puntos: 0, marca: "mon numéro n'est pas cliquable" },
      { texto: "Le numéro n'est même pas visible", puntos: 0, marca: "le téléphone est caché" },
    ],
  },
  carga: {
    id: "carga",
    texto: "Ça met combien de temps à s'ouvrir ? Compte dans ta tête : « mille un, mille deux… »",
    opciones: [
      { texto: "Ça s'ouvre presque instantanément", puntos: 3 },
      { texto: "Trois secondes ou plus, avec patience", puntos: 0, marca: "mon site charge lentement" },
      { texto: "Aucune idée — il faut me le mesurer", puntos: 2, marca: "je ne sais pas si ça charge vite" },
    ],
  },
  actualiza: {
    id: "actualiza",
    texto: "C'était quand la dernière fois que tu as changé quelque chose sur le site ?",
    sub: "Un texte, une photo, un horaire. N'importe quoi.",
    opciones: [
      { texto: "Ce mois-ci", puntos: 3 },
      { texto: "Il y a quelques mois", puntos: 2 },
      { texto: "Il y a plus d'un an", puntos: 0, marca: "le site n'a pas été touché depuis plus d'un an" },
      { texto: "Je devrais le demander à quelqu'un et la paperasse me rebute", puntos: 1, marca: "changer quelque chose sur mon site est un parcours du combattant" },
    ],
  },
  contactos: {
    id: "contactos",
    texto: "Sois honnête : combien de personnes te contactent par semaine VIA le site ?",
    opciones: [
      { texto: "Plusieurs, semaine après semaine", puntos: 3 },
      { texto: "Il en tombe une de temps en temps", puntos: 2 },
      { texto: "Presque aucune, à vrai dire", puntos: 1, marca: "le site ne m'apporte presque aucun contact" },
      { texto: "Aucune. Le site est une dépense, pas un outil", puntos: 0, marca: "le site ne m'apporte personne" },
    ],
  },
  fuera_horario: {
    id: "fuera_horario",
    texto: "Il est 23h47 un dimanche et quelqu'un t'écrit pour demander un prix. Que se passe-t-il ?",
    opciones: [
      { texto: "Réponse immédiate (système automatique)", puntos: 3 },
      { texto: "Rien, jusqu'à l'ouverture lundi — si encore je pense à répondre", puntos: 1, marca: "les messages hors horaires refroidissent" },
      { texto: "Je ne sais même pas si on m'écrit en dehors des horaires", puntos: 1, marca: "je ne sais pas si on m'écrit la nuit" },
    ],
  },
  google_te: {
    id: "google_te",
    texto: "Cherche sur Google « ton service + ta ville » comme le ferait un client. Tu apparais ?",
    opciones: [
      { texto: "Oui, parmi les premiers", puntos: 3 },
      { texto: "J'apparais, mais enterré", puntos: 1, marca: "je suis enterré sur Google" },
      { texto: "Même pas en troisième page", puntos: 0, marca: "je suis invisible sur Google" },
      { texto: "Je n'ai jamais essayé", puntos: 1, marca: "je ne me suis jamais cherché" },
    ],
  },

  // ── Branche SANS site ──
  ficha: {
    id: "ficha",
    texto: "Parlons de ta fiche Google : est-elle revendiquée et soignée ?",
    sub: "Horaires réels, photos à toi, avis avec réponse.",
    opciones: [
      { texto: "Oui, je la soigne avec amour", puntos: 3 },
      { texto: "Elle existe, mais je l'ai laissée à l'abandon", puntos: 1, marca: "la fiche Google est abandonnée" },
      { texto: "Je ne sais même pas si j'en ai une", puntos: 0, marca: "je ne maîtrise pas ma fiche Google" },
    ],
  },
  preguntan_web: {
    id: "preguntan_web",
    texto: "Un client t'a déjà demandé « vous avez un site web ? »",
    opciones: [
      { texto: "Oui, plus d'une fois", puntos: 0, marca: "les clients me demandent un site et je n'en ai pas" },
      { texto: "Une fois ou deux", puntos: 1, marca: "on m'a déjà demandé un site quelques fois" },
      { texto: "Pas que je me souvienne", puntos: 2 },
    ],
  },
  como_llegan: {
    id: "como_llegan",
    texto: "Aujourd'hui, comment arrivent tes nouveaux clients ?",
    opciones: [
      { texto: "Le bouche à oreille, presque tout", puntos: 2, marca: "je vis du bouche à oreille" },
      { texto: "Les réseaux sociaux", puntos: 2, marca: "je vis d'Instagram/des réseaux" },
      { texto: "Ils passent devant la boutique", puntos: 1, marca: "je vis du passage dans la rue" },
      { texto: "Ils n'arrivent plus comme avant, honnêtement", puntos: 0, marca: "les clients n'arrivent plus comme avant" },
    ],
  },

  // ── Clôture commune ──
  competencia: {
    id: "competencia",
    texto: "Regarde le site de ton concurrent le plus direct. Il est mieux que le tien ?",
    opciones: [
      { texto: "Oui, et ça m'énerve de l'admettre", puntos: 0, marca: "ma concurrence me devance sur internet" },
      { texto: "Non, je suis devant", puntos: 3 },
      { texto: "On est à égalité dans la médiocrité, sans vouloir offenser", puntos: 1, marca: "tout mon secteur est à la traîne en ligne" },
    ],
  },
  objetivo: {
    id: "objetivo",
    texto: "Si le site ne pouvait t'apporter qu'UNE chose, laquelle ?",
    opciones: [
      { texto: "Des clients qui poussent la porte", puntos: 0, marca: "je veux plus de clients en boutique" },
      { texto: "Des rendez-vous sans décrocher le téléphone", puntos: 0, marca: "je veux des rendez-vous sans appels" },
      { texto: "Plus d'appels et de WhatsApp pour des devis", puntos: 0, marca: "je veux plus de devis" },
      { texto: "Vendre en ligne directement", puntos: 0, marca: "je veux vendre en ligne" },
      { texto: "On me demande juste d'« être là », je n'y crois pas trop", puntos: 1, marca: "je suis sceptique sur les sites web" },
    ],
  },
  tiempo: {
    id: "tiempo",
    texto: "Combien de temps RÉEL peux-tu consacrer toi-même au site chaque semaine ?",
    opciones: [
      { texto: "Zéro : qu'il fonctionne sans moi", puntos: 0, marca: "je ne peux pas y consacrer de temps" },
      { texto: "Une petite heure pour des photos ou des textes", puntos: 2 },
      { texto: "Ce qu'il faut, je m'implique", puntos: 3 },
    ],
  },
  frena: {
    id: "frena",
    texto: "Qu'est-ce qui t'a freiné jusqu'ici ?",
    opciones: [
      { texto: "L'argent et la peur de me faire plumer", puntos: 0, marca: "le prix me freine" },
      { texto: "Je ne sais pas par où commencer", puntos: 0, marca: "je ne sais pas par où commencer" },
      { texto: "On m'a déjà eu une fois", puntos: 0, marca: "on m'a déjà roulé avec un site une fois" },
      { texto: "Le manque de temps, tout simplement", puntos: 0, marca: "le temps me freine" },
    ],
  },
  idiomas: {
    id: "idiomas",
    texto: "Dans quelles langues te parlent tes clients ?",
    opciones: [
      { texto: "L'espagnol, essentiellement", puntos: 2 },
      { texto: "Espagnol et catalan, selon la personne", puntos: 3 },
      { texto: "De tout, touristes compris", puntos: 3, marca: "j'ai besoin de langues" },
    ],
  },
  resenas: {
    id: "resenas",
    texto: "Tu en es où niveau avis Google ?",
    opciones: [
      { texto: "Bien : plus de 20 et une bonne note", puntos: 3 },
      { texto: "Quelques-uns, mais pas beaucoup", puntos: 2 },
      { texto: "Quasiment aucun / aucun", puntos: 1, marca: "je n'ai pas d'avis" },
      { texto: "J'en ai un mauvais sans réponse", puntos: 1, marca: "j'ai des avis négatifs sans réponse" },
    ],
  },
  urgencia: {
    id: "urgencia",
    texto: "Tu le veux pour quand ?",
    opciones: [
      { texto: "Pour hier : je perds des clients", puntos: 0, marca: "il m'en faut tout de suite" },
      { texto: "Ce trimestre, ça me va", puntos: 2 },
      { texto: "Je me renseigne, sans me presser", puntos: 3, marca: "j'explore sans me presser" },
    ],
  },
  inversion: {
    id: "inversion",
    texto: "Et une dernière, inconfortable mais nécessaire : quel investissement te semble raisonnable ?",
    sub: "Sans engagement : juste pour savoir ce qui a du sens de te proposer et ce qui n'en a pas.",
    opciones: [
      { texto: "Le moins possible, on verra bien", puntos: 1, marca: "budget minimal" },
      { texto: "Entre 600€ et 1.500€ si c'est clair", puntos: 2, marca: "fourchette 600-1.500€" },
      { texto: "Ce que ça coûte de le faire bien", puntos: 3, marca: "je veux le faire bien" },
      { texto: "Je préfère une mensualité à un gros paiement", puntos: 2, marca: "je préfère une mensualité" },
    ],
  },
};

export const PERFILES_FR: Record<string, Perfil> = {
  invisible: {
    id: "invisible",
    titulo: "Tu es",
    em: "invisible.",
    descripcion:
      "Ton travail existe, mais sur internet il n'en reste presque aucune trace. Ça veut dire que chaque client qui te cherche et ne te trouve pas finit par appeler quelqu'un d'autre — et personne ne te prévient que c'est arrivé. La bonne nouvelle : partir de zéro est un avantage, car il n'y a rien à défaire et c'est le premier saut qui se remarque le plus.",
    consejos: [
      "Revendique AUJOURD'HUI ta fiche Google Business avec horaires, photos réelles et avis : c'est gratuit et c'est ta première vitrine.",
      "N'achète pas un site « de présence » : achètes-en un qui amène des appels. La différence tient au numéro cliquable, à la vitesse et au fait de proposer quelque chose.",
      "Commence petit mais bien : une landing honnête avec ton adresse, tes services et ton WhatsApp rend mieux qu'un gros site abandonné.",
    ],
    herramienta: { href: "/presupuesto", nombre: "la calculette", por: "pour voir ce que coûterait de commencer, sans engagement" },
  },
  fugas: {
    id: "fugas",
    titulo: "Ton site a des",
    em: "fuites.",
    descripcion:
      "Tu as un site — c'est la moitié du chemin — mais d'après tes réponses, des clients s'échappent par des trous précis : des gens qui n'arrivent pas à t'appeler, qui se lassent d'attendre le chargement ou qui ne trouvent pas comment te demander quoi que ce soit. Ce sont des fuites silencieuses : personne ne te dit « j'ai failli t'appeler ».",
    consejos: [
      "Rends ton téléphone et ton WhatsApp cliquables depuis le mobile. La réparation de 10 minutes au meilleur retour qui existe.",
      "Mesure ta vitesse réelle avec la radiographie ci-dessous : si tu charges en plus de 3 secondes, une partie de tes visites part là.",
      "Mets quelque chose à jour cette semaine — n'importe quoi de visible. Un site vivant, ça se voit ; un site figé en 2021 aussi.",
    ],
    herramienta: { href: "/analiza", nombre: "la radiographie", por: "pour voir les fuites mesurées avec des données, une par une" },
  },
  desaprovechada: {
    id: "desaprovechada",
    titulo: "Ça marche… mais",
    em: "ça reste court.",
    descripcion:
      "Ton site est présentable et fait son travail de carte de visite. Le problème, c'est qu'il dort quand tu dors : les messages hors horaires refroidissent, il ne propose pas de rendez-vous et il laisse sur la table ceux qui décident à 23h47. Il n'a pas besoin d'être refait : il a besoin d'un moteur dedans.",
    consejos: [
      "Mets des rendez-vous ou réservations en ligne si ton activité vit d'agenda : les gens prennent rendez-vous quand ça les démange, pas quand tu ouvres.",
      "Un système qui répond la nuit aux questions répétées (horaires, prix, disponibilité) transforme l'envie en agenda.",
      "Renforce d'abord ce qui marche déjà : avis actifs et fiche Google à jour sont des multiplicateurs gratuits.",
    ],
    herramienta: { href: "/#motor", nombre: "Aurora", por: "pour voir en direct comment ton site répondrait à 23h47" },
  },
  solido: {
    id: "solido",
    titulo: "Tu joues dans",
    em: "une autre cour.",
    descripcion:
      "Tes réponses sont celles d'une activité soignée : site à jour, contact clair, présence correcte. La question pour toi n'est plus « est-ce que ça marche ? » mais « combien de plus ça peut donner ? ». Le niveau suivant, ce n'est pas du marketing enfumé : c'est le GEO (que les IA te comprennent et te recommandent) et des systèmes qui travaillent pendant que toi non.",
    consejos: [
      "Vérifie ton score GEO avec la radiographie : c'est le terrain où presque personne de ta zone ne travaille encore.",
      "Structure tes données pour les machines (ce que tu es, où tu es, quand tu ouvres) : c'est ce qui fait que ChatGPT et Google te nomment avec assurance.",
      "Documente ce qui marche (avis, cas réels) — c'est ce que les IA citent quand elles te recommandent.",
    ],
    herramienta: { href: "/analiza", nombre: "la radiographie", por: "pour mesurer ta note réelle et confirmer que tu es en haut" },
  },
};

export const MENSAJES_FR: MensajeWA[] = [
  { id: "resultado-directo", titulo: "Direct, comme si tu me connaissais",
    cuerpo: "Salut Gerard, je m'appelle {n}. Je viens de faire le diagnostic de webprodev.eu avec mon cas ({m}) et j'ai eu « {p} ». Je te raconte : " },
  { id: "resultado-curioso", titulo: "Le curieux qui veut des chiffres",
    cuerpo: "Salut Gerard, je suis {n}. J'ai fait le diagnostic de webprodev.eu avec mon activité ({m}) et il sort « {p} ». J'aimerais savoir ce que ça implique en chiffres réels pour moi." },
  { id: "radiografia-pedir", titulo: "Je veux voir mon rapport",
    cuerpo: "Salut Gerard, je suis {n}. J'ai fait le diagnostic ({p}) et je veux commenter ce que la radiographie a mesuré sur mon site. On regarde ?" },
  { id: "presupuesto-franco", titulo: "Parlons argent sans détours",
    cuerpo: "Salut Gerard, je suis {n}, mon cas c'est {m} et selon le diagnostic je suis « {p} ». Je veux savoir combien coûterait de réparer — vos prix publics me donnent une idée, mais je préfère un chiffre ferme." },
  { id: "sin-web-arrancar", titulo: "Je pars de zéro",
    cuerpo: "Salut Gerard, je suis {n} et je n'ai pas de site web (secteur {m}). Le diagnostic a été clair : « {p} ». Je veux commencer par quelque chose de petit mais bien fait. Par où ?" },
  { id: "web-vieja-renovar", titulo: "Mon site a vieilli",
    cuerpo: "Salut Gerard, je suis {n}, j'ai un site qui a des années ({m}) et le diagnostic le confirme : « {p} ». J'hésite entre le refaire entièrement ou en monter un nouveau. Tu m'orientes ?" },
  { id: "motor-citas", titulo: "Je veux des rendez-vous sans appels",
    cuerpo: "Salut Gerard, je suis {n}, de {m}. Le diagnostic confirme que je perds les messages hors horaires. Comment marcheraient les rendez-vous automatiques dans mon cas ?" },
  { id: "esceptico-sano", titulo: "Sceptique, mais j'écoute",
    cuerpo: "Salut Gerard, je suis {n} et je serai honnête : je ne fais pas trop confiance à cette histoire de sites web (je suis de {m}), mais le diagnostic m'a touché là où ça fait mal (« {p} »). Convaincs-moi avec des faits, pas des promesses." },
  { id: "competencia-duele", titulo: "Ma concurrence me double",
    cuerpo: "Salut Gerard, je suis {n}, de {m}, et ma concurrence directe est meilleure que moi sur internet. Le diagnostic me sort « {p} ». Comment on les double sans devenir fou ?" },
  { id: "nosotros-dos", titulo: "Pour en parler avec mon/ma associé(e)",
    cuerpo: "Salut Gerard, je suis {n} et je t'écris de la part d'une activité de {m}. On a fait le diagnostic à deux et on obtient « {p} », mais on veut en parler avant de décider. Quand est-ce qu'un petit appel t'arrange ?" },
  { id: "solo-precio", titulo: "Je veux juste le prix, sans réunion",
    cuerpo: "Salut Gerard, je suis {n}. Sans détours : activité de {m}, diagnostic « {p} ». Tu m'envoies un devis indicatif par ici et les conditions par écrit ?" },
  { id: "argelagues", titulo: "Une connaissance m'a parlé de toi",
    cuerpo: "Salut Gerard, je suis {n} et une connaissance m'a recommandé. Je suis de {m} et au diagnostic il me sort « {p} ». Tu as un moment cette semaine ?" },
];

export const PERFIL_PLATA_FR: Record<string, string> = {
  invisible: "je suis invisible sur internet",
  fugas: "mon site a des fuites",
  desaprovechada: "le site me reste court",
  solido: "ça roule mais j'en veux plus",
};
