/* ─────────────────────────────────────────────────────────────
   LA PARED — datos de la galería.
   Gerard: para añadir una pieza nueva copia un bloque {…} y cambia
   src (pon primero el archivo en /public/galeria/ o reutiliza rutas
   de /public/img/ y /public/video/), video (si es mp4) y aspect:
     "v" → vertical 3/4 · "c" → cuadrada · "h" → apaisada · "n" → su altura natural
   tag: BROLL_IA si la generaste con IA · el resto se explican solos.
   El pie y la etiqueta se traducen solos a los 6 idiomas.
   ───────────────────────────────────────────────────────────── */
import type { Tup6 } from "@/lib/i18n";
const t6 = (es: string, ca: string, en: string, it: string, de: string, fr: string): Tup6 =>
  [es, ca, en, it, de, fr] as const;
const B = t6;

// v3.35: MUESTRA_IA = pieza de muestra del taller (ni «caso real» ni b-roll genérico)
export type PiezaTag = "BROLL_IA" | "CASO_REAL" | "MUESTRA_IA" | "VIDEO" | "PIEZA" | "BITACORA" | "TALLER";
export type Pieza = {
  src?: string;           // imagen; si es vídeo, póster (sin póster: se usa el 1er frame)
  video?: string;         // mp4 opcional
  aspect: "v" | "c" | "h" | "n";
  tag: PiezaTag;
  pie: Tup6;              // pie de foto
};

export const PIEZAS: Pieza[] = [
  {
    src: "/galeria/taller-escritorio.jpg", aspect: "h", tag: "BROLL_IA",
    pie: B("El taller, noche de build.", "El taller, nit de build.", "The workshop, build night.", "Il laboratorio, notte di build.", "Die Werkstatt, Build-Nacht.", "L'atelier, nuit de build."),
  },
  {
    src: "/galeria/pantalla-taller.jpg", aspect: "v", tag: "BROLL_IA",
    pie: B("Un build saliendo del horno.", "Un build sortint del forn.", "A build coming out of the oven.", "Una build appena sfornata.", "Ein Build frisch aus dem Ofen.", "Un build tout juste sorti du four."),
  },
  {
    src: "/img/interludio-aurora-poster.jpg", video: "/video/interludio-aurora.mp4", aspect: "v", tag: "VIDEO",
    pie: B("Aurora, la asistente del chat, funcionando de verdad.", "Aurora, l'assistent del xat, funcionant de debò.", "Aurora, the chat assistant, actually working.", "Aurora, l'assistente della chat, che funziona davvero.", "Aurora, die Chat-Assistentin, die wirklich arbeitet.", "Aurora, l'assistante du chat, qui travaille vraiment."),
  },
  {
    src: "/galeria/movil-mano.jpg", aspect: "c", tag: "BROLL_IA",
    pie: B("Hecha para el pulgar.", "Feta pel polze.", "Made for the thumb.", "Fatta per il pollice.", "Für den Daumen gemacht.", "Pensée pour le pouce."),
  },
  {
    src: "/img/caso-optica-cardedeu-poster.jpg", video: "/video/caso-optica-cardedeu.mp4", aspect: "v", tag: "MUESTRA_IA",
    pie: B("Pieza de muestra, en movimiento.", "Peça de mostra, en moviment.", "Sample piece, in motion.", "Pezzo dimostrativo, in movimento.", "Musterstück, in Bewegung.", "Pièce de démonstration, en mouvement."),
  },
  {
    src: "/galeria/planificacion-papel.jpg", aspect: "h", tag: "BROLL_IA",
    pie: B("Primero papel, luego código.", "Primer paper, després codi.", "Paper first, code later.", "Prima carta, poi codice.", "Zuerst Papier, dann Code.", "D'abord le papier, ensuite le code."),
  },
  {
    src: "/img/bitacora-aurora.jpg", aspect: "v", tag: "BITACORA",
    pie: B("La web que improvisó una tienda online y ahora puede procesar pedidos reales.", "La web que va improvisar una botiga online i ara pot processar comandes reals.", "The site that improvised an online store and can now process real orders.", "Il sito che ha improvvisato un negozio online e ora può processare ordini veri.", "Die Website, die einen Onlineshop improvisierte und jetzt echte Bestellungen verarbeiten kann.", "Le site qui a improvisé une boutique en ligne et peut désormais traiter de vraies commandes."),
  },
  {
    src: "/galeria/ventana-eixample.jpg", aspect: "c", tag: "PIEZA",
    pie: B("Eixample, primera luz.", "Eixample, primera llum.", "Eixample, first light.", "Eixample, prima luce.", "Eixample, erstes Licht.", "Eixample, première lumière."),
  },
  {
    src: "/img/bitacora-velocidad.jpg", aspect: "v", tag: "BITACORA",
    pie: B("La primera web que construí siguiendo el método ya volaba.", "La primera web que vaig construir seguint el mètode ja volava.", "The first site I built following the method was already flying.", "Il primo sito costruito seguendo il metodo già volava.", "Die erste nach der Methode gebaute Website flog bereits.", "Le premier site construit selon la méthode volait déjà."),
  },
  {
    src: "/galeria/tipografia-cafe.jpg", aspect: "h", tag: "BROLL_IA",
    pie: B("Tipografía y café: el 80% del trabajo.", "Tipografia i cafè: el 80% de la feina.", "Type and coffee: 80% of the job.", "Tipografia e caffè: l'80% del lavoro.", "Typografie und Kaffee: 80 % der Arbeit.", "Typo et café : 80 % du travail."),
  },
  {
    src: "/img/bitacora-geo.avif", aspect: "v", tag: "BITACORA",
    pie: B("Qué ve una IA cuando mira tu web y qué hacer para que te recomiende.", "Què veu una IA quan mira la teva web i què fer perquè et recomani.", "What an AI sees when it looks at your site, and how to get recommended.", "Cosa vede un'IA quando guarda il tuo sito e come farsi consigliare.", "Was eine KI sieht, wenn sie deine Website ansieht – und wie sie dich empfiehlt.", "Ce qu'une IA voit quand elle regarde votre site, et comment se faire recommander."),
  },
  {
    src: "/img/demo-ugc-poster.jpg", video: "/video/demo-ugc.mp4", aspect: "v", tag: "VIDEO",
    pie: B("Mi primer vídeo profesional asequible, estilo recomendación.", "El meu primer vídeo professional assequible, estil recomanació.", "My first affordable professional video, recommendation style.", "Il mio primo video professionale accessibile, stile raccomandazione.", "Mein erstes bezahlbares Profi-Video im Empfehlungsstil.", "Ma première vidéo pro abordable, style recommandation."),
  },
  {
    src: "/img/arnamar-cover.jpg", aspect: "h", tag: "CASO_REAL",
    pie: B("Arnamar: 1.463 visitas en un día.", "Arnamar: 1.463 visites en un dia.", "Arnamar: 1,463 visits in one day.", "Arnamar: 1.463 visite in un giorno.", "Arnamar: 1.463 Besuche an einem Tag.", "Arnamar : 1 463 visites en un jour."),
  },
  {
    src: "/galeria/pared-laminas.jpg", aspect: "v", tag: "PIEZA",
    pie: B("Láminas del taller. Las buenas y las otras.", "Làmines del taller. Les bones i les altres.", "Workshop posters. The good ones and the others.", "Poster dell'atelier. Quelli buoni e gli altri.", "Werkstatt-Poster. Die guten und die anderen.", "Affiches de l'atelier. Les bonnes et les autres."),
  },
  {
    src: "/img/aurora-machine.jpg", aspect: "v", tag: "VIDEO",
    pie: B("El motor con el corazón abierto.", "El motor amb el cor obert.", "The engine with its heart open.", "Il motore a cuore aperto.", "Der Motor mit offenem Herzen.", "Le moteur à cœur ouvert."),
  },
  {
    src: "/img/caso-trailer-poster.jpg", video: "/video/caso-trailer.mp4", aspect: "h", tag: "CASO_REAL",
    pie: B("Tráiler del caso: 90 días de cambio en 30 segundos.", "Tràiler del cas: 90 dies de canvi en 30 segons.", "Case trailer: 90 days of change in 30 seconds.", "Trailer del caso: 90 giorni di cambiamento in 30 secondi.", "Case-Trailer: 90 Tage Veränderung in 30 Sekunden.", "Bande-annonce du cas : 90 jours de changement en 30 secondes."),
  },
  {
    src: "/galeria/macro-teclado.jpg", aspect: "c", tag: "BROLL_IA",
    pie: B("Modo gremlin: ON.", "Mode gremlin: ON.", "Gremlin mode: ON.", "Modalità gremlin: ON.", "Gremlin-Modus: AN.", "Mode gremlin : ON."),
  },
  {
    src: "/img/optica-cardedeu-cover.jpg", aspect: "v", tag: "CASO_REAL",
    pie: B("La óptica de Cardedeu, portada de producción.", "L'òptica de Cardedeu, portada de producció.", "The Cardedeu optician's, production cover.", "L'ottica di Cardedeu, copertina di produzione.", "Der Optiker aus Cardedeu, Produktions-Cover.", "L'opticien de Cardedeu, couverture de production."),
  },
  {
    video: "/video/pieza-anuncio.mp4", aspect: "v", tag: "VIDEO",
    pie: B("Pieza de anuncio: hecha para frenar el pulgar.", "Peça d'anunci: feta per frenar el polze.", "Ad piece: made to stop the thumb.", "Pezzo pubblicitario: fatto per fermare il pollice.", "Werbe-Stück: gemacht, um den Daumen anzuhalten.", "Pièce publicitaire : faite pour stopper le pouce."),
  },
];
