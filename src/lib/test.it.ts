// v3.22 — Il test in italiano (traduzione 1:1 di test.ts: domande, profili,
// messaggi WhatsApp). Stessi id, punti, marche e diramazioni: la logica non
// si tocca — cambia solo ciò che legge il visitatore.
import type { Pregunta, Perfil, MensajeWA } from "./test";

export const PREGUNTAS_IT: Record<string, Pregunta> = {
  sector: {
    id: "sector",
    texto: "Di cosa si occupa la tua attività?",
    sub: "Così ti faccio esempi del tuo mondo, non generici.",
    opciones: [
      { texto: "Negozio o commercio locale", puntos: 0, marca: "negozio" },
      { texto: "Ristorante, bar o ospitalità", puntos: 0, marca: "ristorazione" },
      { texto: "Clinica, salute o benessere", puntos: 0, marca: "clinica" },
      { texto: "Ristrutturazioni, edilizia o servizi tecnici", puntos: 0, marca: "ristrutturazioni" },
      { texto: "Studio o servizi (consulenza, immobiliare…)", puntos: 0, marca: "servizi" },
      { texto: "Qualcos'altro", puntos: 0, marca: "attività locale" },
    ],
  },

  // ── Ramo CON sito web ──
  movil: {
    id: "movil",
    texto: "Apri il tuo sito dal telefono adesso. Come si vede?",
    sub: "La maggior parte dei tuoi clienti ti guarda dalla tasca, non da un computer.",
    opciones: [
      { texto: "Perfetto: si legge e si usa senza sforzo", puntos: 3 },
      { texto: "Si arrangia, ma bisogna fare zoom", puntos: 1, marca: "su mobile si vede così così" },
      { texto: "Male: bottoni impossibili, testo minuscolo", puntos: 0, marca: "su mobile si vede malissimo" },
      { texto: "In realtà non l'avevo mai guardato", puntos: 1, marca: "non avevo mai visto il mio sito su mobile" },
    ],
  },
  telefono: {
    id: "telefono",
    texto: "Su quella stessa vista mobile: puoi chiamarti da solo con UN tocco?",
    opciones: [
      { texto: "Sì, tocco il numero e parte la chiamata", puntos: 3 },
      { texto: "No: bisogna memorizzarlo e digitarlo", puntos: 0, marca: "il mio numero non è cliccabile" },
      { texto: "Il numero di telefono non è nemmeno visibile", puntos: 0, marca: "il telefono è nascosto" },
    ],
  },
  carga: {
    id: "carga",
    texto: "Quanto ci mette ad aprirsi? Conta mentalmente: «mille uno, mille due…»",
    opciones: [
      { texto: "Si apre quasi all'istante", puntos: 3 },
      { texto: "Tre secondi o più, con pazienza", puntos: 0, marca: "il mio sito carica lentamente" },
      { texto: "Non ne ho idea — dovete misurarlo voi", puntos: 2, marca: "non so se carica velocemente" },
    ],
  },
  actualiza: {
    id: "actualiza",
    texto: "Quando hai cambiato l'ultima volta qualcosa sul sito?",
    sub: "Un testo, una foto, un orario. Qualsiasi cosa.",
    opciones: [
      { texto: "Questo mese", puntos: 3 },
      { texto: "Qualche mese fa", puntos: 2 },
      { texto: "Più di un anno fa", puntos: 0, marca: "il sito non viene toccato da più di un anno" },
      { texto: "Dovrei chiederlo a qualcuno e la trafila mi scoraggia", puntos: 1, marca: "cambiare qualcosa sul mio sito è una trafila" },
    ],
  },
  contactos: {
    id: "contactos",
    texto: "Sii sincero: quante persone ti contattano a settimana TRAMITE il sito?",
    opciones: [
      { texto: "Diverse, settimana dopo settimana", puntos: 3 },
      { texto: "Qualcuna arriva", puntos: 2 },
      { texto: "Quasi nessuna, a dire il vero", puntos: 1, marca: "il sito non mi porta quasi contatti" },
      { texto: "Nessuna. Il sito è una spesa, non uno strumento", puntos: 0, marca: "il sito non mi porta nessuno" },
    ],
  },
  fuera_horario: {
    id: "fuera_horario",
    texto: "Sono le 23:47 di domenica e qualcuno ti scrive per chiedere un prezzo. Cosa succede?",
    opciones: [
      { texto: "Riceve risposta subito (sistema automatico)", puntos: 3 },
      { texto: "Niente, finché apro lunedì — se poi mi ricordo di rispondere", puntos: 1, marca: "i messaggi fuori orario si raffreddano" },
      { texto: "Non so nemmeno se mi scrivono fuori orario", puntos: 1, marca: "non so se mi scrivono di notte" },
    ],
  },
  google_te: {
    id: "google_te",
    texto: "Cerca su Google «il tuo servizio + la tua città» come farebbe un cliente. Ci sei?",
    opciones: [
      { texto: "Sì, tra i primi", puntos: 3 },
      { texto: "Ci sono, ma sepolto", puntos: 1, marca: "sono sepolto su Google" },
      { texto: "Non compaio nemmeno in terza pagina", puntos: 0, marca: "sono invisibile su Google" },
      { texto: "Non l'ho mai provato", puntos: 1, marca: "non mi sono mai cercato" },
    ],
  },

  // ── Ramo SENZA sito web ──
  ficha: {
    id: "ficha",
    texto: "Parliamo della tua scheda Google: è rivendicata e curata?",
    sub: "Orari reali, foto tue, recensioni con risposta.",
    opciones: [
      { texto: "Sì, la curo con attenzione", puntos: 3 },
      { texto: "Esiste, ma è trascurata", puntos: 1, marca: "la scheda Google è abbandonata" },
      { texto: "Non so nemmeno se ce l'ho", puntos: 0, marca: "non controllo la mia scheda Google" },
    ],
  },
  preguntan_web: {
    id: "preguntan_web",
    texto: "Un cliente ti ha mai chiesto «avete un sito web?»",
    opciones: [
      { texto: "Sì, più di una volta", puntos: 0, marca: "i clienti mi chiedono del sito e non ce l'ho" },
      { texto: "Qualche volta", puntos: 1, marca: "qualche volta mi hanno chiesto il sito" },
      { texto: "Che io ricordi, mai", puntos: 2 },
    ],
  },
  como_llegan: {
    id: "como_llegan",
    texto: "Oggi come oggi, come arrivano i tuoi nuovi clienti?",
    opciones: [
      { texto: "Passaparola, quasi tutto", puntos: 2, marca: "vivo di passaparola" },
      { texto: "Social network", puntos: 2, marca: "vivo di Instagram/social" },
      { texto: "Passano davanti al negozio", puntos: 1, marca: "vivo del passaggio in strada" },
      { texto: "Non arrivano più come prima, a dire il vero", puntos: 0, marca: "i clienti non arrivano più come prima" },
    ],
  },

  // ── Chiusura comune ──
  competencia: {
    id: "competencia",
    texto: "Guarda il sito del tuo concorrente più diretto. È meglio del tuo?",
    opciones: [
      { texto: "Sì, e mi secca ammetterlo", puntos: 0, marca: "la mia concorrenza mi supera online" },
      { texto: "No, sono io davanti", puntos: 3 },
      { texto: "Siamo messi male entrambi, con rispetto per tutti e due", puntos: 1, marca: "tutto il mio settore è indietro online" },
    ],
  },
  objetivo: {
    id: "objetivo",
    texto: "Se il sito potesse procurarti UNA sola cosa, quale sarebbe?",
    opciones: [
      { texto: "Clienti che entrano dalla porta", puntos: 0, marca: "voglio più clienti in negozio" },
      { texto: "Appuntamenti senza alzare il telefono", puntos: 0, marca: "voglio appuntamenti senza chiamate" },
      { texto: "Più chiamate e WhatsApp per preventivi", puntos: 0, marca: "voglio più preventivi" },
      { texto: "Vendere online direttamente", puntos: 0, marca: "voglio vendere online" },
      { texto: "Mi chiedono solo di «esserci», non mi fido molto", puntos: 1, marca: "sono scettico sui siti web" },
    ],
  },
  tiempo: {
    id: "tiempo",
    texto: "Quanto tempo REALE puoi dedicare tu al sito ogni settimana?",
    opciones: [
      { texto: "Zero: deve funzionare senza di me", puntos: 0, marca: "non posso dedicargli tempo" },
      { texto: "Un'oretta per foto o testi", puntos: 2 },
      { texto: "Quello che serve, mi impegno", puntos: 3 },
    ],
  },
  frena: {
    id: "frena",
    texto: "Cosa ti ha fermato fino ad ora?",
    opciones: [
      { texto: "I soldi e la paura della fregatura", puntos: 0, marca: "mi ferma il prezzo" },
      { texto: "Non so da dove si comincia", puntos: 0, marca: "non so da dove cominciare" },
      { texto: "Mi hanno già fregato una volta", puntos: 0, marca: "mi hanno fregato con un sito una volta" },
      { texto: "Mancanza di tempo, pura e semplice", puntos: 0, marca: "mi ferma il tempo" },
    ],
  },
  idiomas: {
    id: "idiomas",
    texto: "In quali lingue ti parlano i tuoi clienti?",
    opciones: [
      { texto: "Spagnolo, fondamentalmente", puntos: 2 },
      { texto: "Spagnolo e catalano, dipende da chi", puntos: 3 },
      { texto: "Di tutto, turisti compresi", puntos: 3, marca: "ho bisogno di lingue" },
    ],
  },
  resenas: {
    id: "resenas",
    texto: "Come sei messo a recensioni su Google?",
    opciones: [
      { texto: "Bene: più di 20 e un buon voto", puntos: 3 },
      { texto: "Qualcuna, ma poche", puntos: 2 },
      { texto: "Quasi nessuna / nessuna", puntos: 1, marca: "non ho recensioni" },
      { texto: "Ne ho qualcuna negativa senza risposta", puntos: 1, marca: "ho recensioni negative senza risposta" },
    ],
  },
  urgencia: {
    id: "urgencia",
    texto: "Per quando lo vuoi?",
    opciones: [
      { texto: "Per ieri: sto perdendo clienti", puntos: 0, marca: "mi serve subito" },
      { texto: "Questo trimestre va bene", puntos: 2 },
      { texto: "Sto guardando, senza fretta", puntos: 3, marca: "sto esplorando senza fretta" },
    ],
  },
  inversion: {
    id: "inversion",
    texto: "E un'ultima, scomoda ma necessaria: quale investimento ti sembra ragionevole?",
    sub: "Senza impegno: per capire cosa ha senso proporti e cosa no.",
    opciones: [
      { texto: "Il minimo possibile, vediamo che succede", puntos: 1, marca: "budget minimo" },
      { texto: "Tra 600€ e 1.500€ se lo vedo chiaro", puntos: 2, marca: "fascia 600-1.500€" },
      { texto: "Quello che costa farlo bene", puntos: 3, marca: "voglio farlo bene" },
      { texto: "Preferisco una rata mensile a un pagamento unico", puntos: 2, marca: "preferisco una rata mensile" },
    ],
  },
};

export const PERFILES_IT: Record<string, Perfil> = {
  invisible: {
    id: "invisible",
    titulo: "Sei",
    em: "invisibile.",
    descripcion:
      "Il tuo lavoro esiste, ma su internet non c'è quasi traccia. Significa che ogni cliente che ti cerca e non ti trova finisce per chiamare un altro — e nessuno ti avvisa che è successo. La buona notizia: partire da zero è un vantaggio, perché non c'è niente da disfare e il primo salto è quello che si nota di più.",
    consejos: [
      "Rivendica OGGI la tua scheda Google Business con orari, foto reali e recensioni: è gratis ed è la tua prima vetrina.",
      "Non comprare un sito «di presenza»: comprane uno che porti chiamate. La differenza sta nel telefono cliccabile, nella velocità e nel proporre qualcosa.",
      "Comincia piccolo ma bene: una landing onesta con indirizzo, servizi e WhatsApp rende più di un sito grande abbandonato.",
    ],
    herramienta: { href: "/presupuesto", nombre: "la calcolatrice", por: "per vedere quanto costerebbe iniziare, senza impegno" },
  },
  fugas: {
    id: "fugas",
    titulo: "Il tuo sito ha delle",
    em: "falle.",
    descripcion:
      "Hai un sito — metà del cammino è fatta — ma dalle tue risposte i clienti scappano da buchi precisi: gente che non riesce a chiamarti, che si stanca di aspettare il caricamento o che non trova come chiederti nulla. Sono falle silenziose: nessuno ti dice «ti stavo per chiamare».",
    consejos: [
      "Rendi cliccabili telefono e WhatsApp da mobile. È la riparazione da 10 minuti con il ritorno più alto che esista.",
      "Misura la tua velocità reale con la radiografia qui sotto: se carichi in più di 3 secondi, lì va una parte delle tue visite.",
      "Aggiorna qualcosa questa settimana — qualsiasi cosa visibile. Un sito vivo si nota; uno congelato nel 2021 anche.",
    ],
    herramienta: { href: "/analiza", nombre: "la radiografia", por: "per vedere le falle misurate con i dati, una a una" },
  },
  desaprovechada: {
    id: "desaprovechada",
    titulo: "Funziona… ma",
    em: "resta corto.",
    descripcion:
      "Il tuo sito è presentabile e fa il suo lavoro di biglietto da visita. Il problema è che dorme quando dormi tu: i messaggi fuori orario si raffreddano, non propone appuntamenti e lascia sul tavolo chi decide alle 23:47. Non va rifatto: ha bisogno di un motore dentro.",
    consejos: [
      "Metti appuntamenti o prenotazioni online se la tua attività vive di agenda: la gente prenota quando ha il problema, non quando apri tu.",
      "Un sistema che di notte risponde alle domande ripetute (orari, prezzi, disponibilità) converte la voglia in agenda.",
      "Rinforza ciò che già funziona prima di toccare altro: recensioni attive e scheda Google aggiornata sono moltiplicatori gratis.",
    ],
    herramienta: { href: "/#motor", nombre: "Aurora", por: "per vedere dal vivo come il tuo sito risponderebbe alle 23:47" },
  },
  solido: {
    id: "solido",
    titulo: "Giochi in",
    em: "un'altra lega.",
    descripcion:
      "Le tue risposte sono quelle di un'attività curata: sito aggiornato, contatto chiaro, presenza decente. La domanda per te non è più «funziona?» ma «quanto di più può dare?». Il livello successivo non è marketing fumoso: è la GEO (che le IA ti capiscano e ti consiglino) e sistemi che lavorano mentre tu no.",
    consejos: [
      "Controlla il tuo punteggio GEO con la radiografia: è il terreno dove quasi nessuno della tua zona sta ancora lavorando.",
      "Struttura i tuoi dati per le macchine (cosa sei, dove sei, quando apri): è ciò che fa sì che ChatGPT e Google ti nominino con sicurezza.",
      "Documenta ciò che funziona (recensioni, casi reali) — è quello che le IA citano quando ti consigliano.",
    ],
    herramienta: { href: "/analiza", nombre: "la radiografia", por: "per misurare il tuo voto reale e confermare che sei in alto" },
  },
};

export const MENSAJES_IT: MensajeWA[] = [
  { id: "resultado-directo", titulo: "Diretto, come se mi conoscessi",
    cuerpo: "Ciao Gerard, mi chiamo {n}. Ho appena fatto il test di webprodev.eu con il mio caso ({m}) ed è uscito «{p}». Ti racconto: " },
  { id: "resultado-curioso", titulo: "Il curioso che vuole i numeri",
    cuerpo: "Ciao Gerard, sono {n}. Ho fatto il test di webprodev.eu con la mia attività ({m}) ed esce «{p}». Vorrei sapere cosa significa in numeri reali per me." },
  { id: "radiografia-pedir", titulo: "Voglio vedere il mio rapporto",
    cuerpo: "Ciao Gerard, sono {n}. Ho fatto il test ({p}) e voglio commentare ciò che la radiografia ha misurato sul mio sito. Lo vediamo?" },
  { id: "presupuesto-franco", titulo: "Parliamo di soldi senza giri di parole",
    cuerpo: "Ciao Gerard, sono {n}, il mio caso è {m} e secondo il test sono «{p}». Voglio sapere quanto costerebbe sistemarlo — con i vostri prezzi pubblici mi faccio un'idea, ma preferisco una cifra chiusa." },
  { id: "sin-web-arrancar", titulo: "Parto da zero",
    cuerpo: "Ciao Gerard, sono {n} e non ho un sito web (settore {m}). Il test è stato chiaro: «{p}». Voglio iniziare con qualcosa di piccolo ma ben fatto. Da dove?" },
  { id: "web-vieja-renovar", titulo: "Il mio sito è invecchiato",
    cuerpo: "Ciao Gerard, sono {n}, ho un sito con qualche anno ({m}) e il test lo conferma: «{p}». Sono indeciso tra rinnovarlo tutto o farne uno nuovo. Mi orienti?" },
  { id: "motor-citas", titulo: "Voglio appuntamenti senza chiamate",
    cuerpo: "Ciao Gerard, sono {n}, di {m}. Il test conferma che perdo i messaggi fuori orario. Come funzionerebbero gli appuntamenti automatici nel mio caso?" },
  { id: "esceptico-sano", titulo: "Scettico, ma ascolto",
    cuerpo: "Ciao Gerard, sono {n} e sarò onesto: non mi fido molto di questa cosa dei siti web (sono di {m}), ma il test mi ha toccato dove fa male («{p}»). Convincimi con i fatti, non con le promesse." },
  { id: "competencia-duele", titulo: "La mia concorrenza mi supera",
    cuerpo: "Ciao Gerard, sono {n}, di {m}, e la mia concorrenza diretta sta meglio di me su internet. Il test mi dà «{p}». Come la si supera senza impazzire?" },
  { id: "nosotros-dos", titulo: "Per parlarne con il/la mio/a socio/a",
    cuerpo: "Ciao Gerard, sono {n} e ti scrivo per conto di un'attività di {m}. Abbiamo fatto il test in due e ci esce «{p}», ma vogliamo parlarne prima di decidere. Quando ti va bene una chiamata breve?" },
  { id: "solo-precio", titulo: "Voglio solo il prezzo, senza riunione",
    cuerpo: "Ciao Gerard, sono {n}. Senza giri: attività di {m}, test «{p}». Mi mandi un preventivo orientativo qui e le condizioni per iscritto?" },
  { id: "argelagues", titulo: "Me ne ha parlato un conoscente",
    cuerpo: "Ciao Gerard, sono {n} e un conoscente mi ha parlato di te. Sono di {m} e nel test mi esce «{p}». Hai un momento questa settimana?" },
];

export const PERFIL_PLATA_IT: Record<string, string> = {
  invisible: "sono invisibile su internet",
  fugas: "il mio sito ha delle falle",
  desaprovechada: "il sito mi resta corto",
  solido: "vado bene ma ne voglio di più",
};
