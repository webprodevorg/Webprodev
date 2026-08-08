// v3.23 — Le stesse 64 schede della radiografia in italiano.
// Dati misurati intatti ({var}); cambiano solo le parole.
import type { HallazgosPack } from "./audit-i18n";

export const HALLAZGOS_IT: HallazgosPack = {
  dom_caduca_roja: {
    titulo: "Il tuo dominio scade tra {dias} giorni",
    detalle: "Secondo il registro pubblico, il dominio smette di essere tuo il {fecha} se non viene rinnovato.",
    queSignifica: "È il guasto che non avvisa: se il dominio scade, sito ed e-mail si spengono da un giorno all'altro. Il rinnovo richiede cinque minuti — ma bisogna saperlo.",
  },
  dom_caduca_aviso: {
    titulo: "Il tuo dominio scade presto: {fecha}",
    queSignifica: "Da rinnovare nei prossimi mesi — che non ti colga una distrazione. Un dominio scaduto spegne sito ed e-mail di colpo.",
  },
  dom_joven: {
    titulo: "Dominio molto giovane: {meses} mesi di vita",
    detalle: "Registrato il {fecha}, secondo il registro pubblico.",
    queSignifica: "Non è una colpa, è gioventù: Google prende fiducia con i mesi. Nel frattempo, la scheda Google Business e le recensioni pesano il doppio.",
  },
  dom_ok: {
    titulo: "Dominio con curriculum: registrato dal {fecha}",
    detalle: "Tramite {registrador} · scade {caducidad}.",
    queSignifica: "Un dominio con anni aggiunge fiducia silenziosa — con Google e con chi guarda la barra degli indirizzi.",
  },
  desc_error: {
    titulo: "Il tuo sito risponde con errore {status}",
    detalle: "L'indirizzo dato finisce in un HTTP {status}{extra}.",
    queSignifica: "Per un cliente, il tuo sito è chiuso. Non brutto: chiuso. Questo ti costa clienti ogni giorno.",
  },
  desc_saltos: {
    titulo: "Il tuo indirizzo fa {n} salti prima di caricare",
    queSignifica: "Ogni salto sono decimi regalati e confusione per il cliente. Il tuo sito dovrebbe rispondere direttamente.",
  },
  ttfb_fallo: {
    titulo: "Il server impiega {ms} ms solo per iniziare a rispondere",
    detalle: "Mediana di {n} misurazioni da Barcellona ({muestras} ms), mobile. Il sano è meno di 600 ms.",
    queSignifica: "Prima ancora di mostrare qualcosa, il tuo sito fa già aspettare. Chi aspetta, se ne va — soprattutto con i dati mobili.",
  },
  ttfb_aviso: {
    titulo: "Il tuo server impiega {ms} ms a rispondere",
    detalle: "Mediana di {n} misurazioni da Barcellona ({muestras} ms). Accettabile, ma migliorabile: meno di 600 ms è il raccomandabile.",
    queSignifica: "Non spaventa nessuno, ma non aiuta nemmeno: ogni decimo conta quando il cliente sta confrontando.",
  },
  ttfb_ok: {
    titulo: "Risposta del server veloce ({ms} ms)",
    detalle: "Mediana di {n} misurazioni da Barcellona: {muestras} ms.",
    queSignifica: "Il server risponde prima che il cliente batta ciglio. Bene.",
  },
  noindex: {
    titulo: "Il tuo sito dice a Google di NON mostrarlo",
    detalle: "Il tag robots dice «{robots}» — quasi sempre è una dimenticanza di quando è stato costruito.",
    queSignifica: "È l'errore più grave che un sito possa avere: esisti, ma hai chiesto di non comparire nel motore di ricerca. Revisione urgente.",
  },
  sin_title: {
    titulo: "La tua pagina non ha titolo",
    queSignifica: "Il titolo è la tua insegna su Google. Senza, Google improvvisa — e improvvisa male.",
  },
  title_largo: {
    titulo: "Il titolo ha {n} caratteri (ideale: 15–65)",
    queSignifica: "Google lo taglierà a metà e il tuo messaggio resta zoppo.",
  },
  title_corto: {
    titulo: "Il titolo ha {n} caratteri (ideale: 15–65)",
    queSignifica: "Sprecchi spazio per dire cosa fai e dove sei.",
  },
  title_ok: {
    titulo: "Titolo corretto",
    queSignifica: "La tua insegna su Google è ben messa.",
  },
  sin_desc: {
    titulo: "Senza descrizione per Google",
    queSignifica: "È il testo grigio sotto il tuo nome nel motore di ricerca. Senza, Google riempie con qualsiasi cosa — a volte con il peggio della pagina.",
  },
  desc_len: {
    titulo: "La descrizione misura {n} caratteri (ideale: 70–170)",
    queSignifica: "È la tua vetrina su Google: conviene usarla tutta e farla vendere.",
  },
  desc_ok: {
    titulo: "Descrizione corretta",
    queSignifica: "Il testo che ti presenta su Google è lavorato.",
  },
  sin_h1: {
    titulo: "La pagina non ha un titolo principale (né dichiarato né un candidato chiaro)",
    queSignifica: "Né Google né il cliente che entra sanno di cosa parla la pagina a colpo d'occhio. È come una vetrina senza insegna.",
  },
  h1_suave: {
    titulo: "Il titolo della home non è dichiarato come H1",
    detalle: "Nel codice non c'è nessun tag H1; il titolo visibile sembra «{cand}».",
    queSignifica: "A vista l'insegna c'è, ma per Google e gli screen reader non esiste: la vedono gli occhi, non le macchine. Si sistema marcandola davvero — questione di minuti.",
  },
  multi_h1: {
    titulo: "Ci sono {n} titoli H1 e dovrebbe essercene uno",
    queSignifica: "Con diverse insegne insieme, Google non sa qual è l'importante e diluisce il tuo messaggio.",
  },
  h1_ok: {
    titulo: "Un titolo principale chiaro",
    queSignifica: "Si capisce di cosa parla la pagina a colpo d'occhio. Così sì.",
  },
  lang_ok: {
    titulo: "Lingua dichiarata ({lang})",
    queSignifica: "Google sa in che lingua parli e a chi mostrarti.",
  },
  lang_no: {
    titulo: "Lingua della pagina non dichiarata",
    queSignifica: "Google può mostrare il tuo sito a chi cerca in un'altra lingua. Piccola cosa, ma facile da sistemare.",
  },
  sin_viewport: {
    titulo: "La pagina non è pronta per il mobile (senza viewport)",
    queSignifica: "La maggior parte dei tuoi clienti ti vedrà dal telefono e la pagina uscirà minuscola. Errore di quelli che chiudono la porta.",
  },
  imgs_alt: {
    titulo: "Solo {alt} immagini su {n} hanno testo alternativo",
    queSignifica: "Le foto del tuo lavoro non ti aiutano a farti trovare se nessuno dice a Google cosa mostrano. E le persone con lettore di schermo restano fuori.",
  },
  pocas_palabras: {
    titulo: "Pochissimo testo in home (~{n} parole utili)",
    queSignifica: "Con così poco da leggere, Google non ha materiale per sapere quando consigliarti. Meno belle foto, più dire cosa fai.",
  },
  robots_ok: {
    titulo: "robots.txt presente",
    queSignifica: "I motori di ricerca hanno istruzioni chiare per leggerti.",
  },
  robots_bloquea: {
    titulo: "Il tuo robots.txt blocca TUTTO il sito ai motori di ricerca",
    queSignifica: "Stesso grave errore del noindex: il tuo sito vieta a Google di leggerlo. Revisione urgente.",
  },
  sin_robots: {
    titulo: "Non c'è robots.txt",
    queSignifica: "I motori entrano comunque, ma senza la mappa della casa. Facile da sistemare e fa professionale.",
  },
  sitemap_ok: {
    titulo: "sitemap.xml presente",
    queSignifica: "Google conosce tutte le tue pagine e non ne dimentica nessuna.",
  },
  sin_sitemap: {
    titulo: "Non c'è sitemap.xml",
    queSignifica: "Google ti trova lo stesso, ma più tardi — e rischiando di perdere pagine. Dieci minuti di sistemazione.",
  },
  sin_favicon: {
    titulo: "Senza icona (favicon)",
    detalle: "Né /favicon.ico né <link rel=\"icon\"> nel codice.",
    queSignifica: "Nella scheda del browser e nei risultati di Google esci senza il tuo marchio. Dettaglio che trasmette trascuratezza.",
  },
  git_exp: {
    titulo: "Il codice interno del tuo sito è pubblico (.git esposto)",
    detalle: "{url} risponde aperto",
    queSignifica: "Chiunque può scaricare il codice completo del tuo sito — password incluse se qualcuno ce le ha lasciate. È un errore reale di sicurezza, non uno spavento.",
  },
  wpjson: {
    titulo: "WordPress espone la sua API pubblica (/wp-json/)",
    queSignifica: "È il comportamento standard di WordPress, non un hack — ma regala informazioni (utenti, contenuti) che facilitano attacchi mirati. Si può limitare.",
  },
  negocio_ok: {
    titulo: "Dati strutturati di attività ({tipos})",
    queSignifica: "Google e le IA sanno chi sei, dove sei e cosa fai, senza interpretare a occhio. È questo che permette a un'IA di consigliarti.",
  },
  negocio_aviso: {
    titulo: "Hai dati strutturati, ma non di attività ({tipos})",
    queSignifica: "Dici alle macchine cose del tuo sito, ma non l'essenziale: chi sei, dove sei, quando apri. È ciò di cui un'IA ha bisogno per consigliarti.",
  },
  negocio_cero: {
    titulo: "Zero dati strutturati: le macchine devono indovinarti",
    queSignifica: "Né Google né ChatGPT sanno con certezza chi sei né dove sei. Ogni giorno più gente chiede a un'IA dove comprare — e a te non ti può nominare con sicurezza.",
  },
  llms_ok: {
    titulo: "Hai il llms.txt (il «leggimi» per le IA)",
    queSignifica: "Sei avanti al 95% dei siti: gli assistenti IA hanno istruzioni dirette per capirti.",
  },
  sin_llms: {
    titulo: "Senza llms.txt",
    queSignifica: "Gli assistenti IA non hanno il tuo «leggimi»: è uno standard nuovo e gratuito che dice loro chi sei e cosa conta del tuo sito. Pochi ce l'hanno ancora; è un vantaggio facile.",
  },
  faq_ok: {
    titulo: "Domande frequenti marcate per motori e IA",
    queSignifica: "Le tue risposte possono comparire citate direttamente su Google e nelle risposte delle IA.",
  },
  hreflang_ok: {
    titulo: "Lingue ben etichettate (hreflang)",
    queSignifica: "Google sa quale versione del tuo sito mostrare a ogni cliente. Le tue lingue non si pestano tra loro.",
  },
  tel_ok: {
    titulo: "Telefono cliccabile",
    queSignifica: "Un cliente col telefono ti chiama con un tocco. Così si fa.",
  },
  tel_no: {
    titulo: "Il telefono non si può toccare per chiamare",
    detalle: "Controllati home e {n} pagine interne; non compare in nessuna.",
    queSignifica: "Dal telefono, il cliente deve memorizzare il tuo numero e digitarlo. In quel gesto cade una parte delle chiamate. Sistemazione da cinque minuti che non costa nulla.",
  },
  tel_sub: {
    titulo: "Il telefono cliccabile esiste, ma non in home",
    detalle: "Si trova in: {paginas}. In home non si può toccare per chiamare.",
    queSignifica: "Meglio nascosto che assente — ma il cliente che arriva in home e vuole chiamare deve andarlo a cercare. Ogni salto di pagina costa chiamate; il telefono dovrebbe essere cliccabile ovunque.",
  },
  sin_vias: {
    titulo: "Non c'è modo di scriverti: né modulo, né WhatsApp, né email cliccabile",
    detalle: "Controllati home e {n} pagine interne; nessuna apre una porta.",
    queSignifica: "Il cliente che non vuole chiamare non ha porta. Ogni interessato timido è un cliente perso in silenzio.",
  },
  vias_sub: {
    titulo: "Per scriverti bisogna uscire dalla home",
    detalle: "In home niente modulo, WhatsApp o email cliccabile; ci sono in: {paginas}.",
    queSignifica: "La porta esiste, ma bisogna conoscere la strada. Il cliente che atterra in home e non vuole chiamare doveva avere una via a portata di vista proprio lì.",
  },
  chat_si: {
    titulo: "Assisti anche via chat ({motores})",
    queSignifica: "Il cliente che entra di notte, di fretta o senza voglia di chiamare ha una conversazione immediata. E se la chat ti consegna il contatto, è un canale in più che lavora da solo.",
  },
  vias_wa: {
    titulo: "Canali di contatto (WhatsApp incluso)",
    queSignifica: "C'è porta per chi chiama e per chi scrive.",
  },
  vias_contacto: {
    titulo: "Canali di contatto",
    queSignifica: "C'è porta per chi chiama e per chi scrive.",
  },
  sin_wa: {
    titulo: "Senza WhatsApp diretto",
    queSignifica: "WhatsApp è il canale naturale dell'attività locale: il cliente scrive senza impegno e tu rispondi quando puoi. Un link non costa nulla.",
  },
  propone_ok: {
    titulo: "Il sito propone qualcosa (appuntamento, preventivo, recensioni…)",
    queSignifica: "Non solo informa: spinge al passo successivo. È questo che trasforma le visite in clienti.",
  },
  no_propone: {
    titulo: "Il sito non propone nessun passo successivo",
    queSignifica: "Informa, ma non chiede mai nulla: né appuntamento, né preventivo, né chiamata. Un sito che non propone nulla è come un commesso che ti guarda e non ti parla.",
  },
  direccion_ok: {
    titulo: "Indirizzo visibile",
    queSignifica: "Il cliente sa dove sei — e anche Google, cosa che aiuta a comparire sulla mappa.",
  },
  sin_horario: {
    titulo: "Senza orari visibili in home",
    queSignifica: "«Saranno aperti adesso?» è una delle domande più cercate per un'attività locale. Se non è in vista, il cliente lo chiede alla concorrenza.",
  },
  sin_legal: {
    titulo: "Senza note legali/privacy visibili",
    queSignifica: "Oltre a essere un obbligo legale se raccogli dati, è un segnale di fiducia. La sua assenza insospettisce il cliente attento.",
  },
  sin_https: {
    titulo: "Il tuo sito non usa HTTPS",
    queSignifica: "Il browser lo segna come «non sicuro» davanti ai tuoi clienti, e Google lo seppellisce. Oggi non è opzionale.",
  },
  cab_fallo: {
    titulo: "Header di sicurezza incompleti (mancano: {lista})",
    queSignifica: "Il tuo sito funziona, ma viaggia senza cintura: sono impostazioni gratuite del server che rendono più difficili gli attacchi comuni. Normale in siti senza manutenzione; un tecnico lo sistema in un'ora.",
  },
  cab_menor: {
    titulo: "Mancano dettagli minori di sicurezza ({lista})",
    queSignifica: "Niente di urgente; sono gli ultimi ritocchi di un sito ben protetto.",
  },
  cab_ok: {
    titulo: "Header di sicurezza completi",
    queSignifica: "Il server viaggia con cintura e airbag. Esemplare.",
  },
  server_anuncia: {
    titulo: "Il tuo server annuncia la sua tecnologia ({tec})",
    queSignifica: "È come affiggere il modello dell'allarme sulla porta: da solo non apre nulla, ma facilita il lavoro a chi cerca fessure.",
  },
  version_anuncia: {
    titulo: "Il sito annuncia la sua versione («{version}»)",
    queSignifica: "Se quella versione ha una falla nota, l'hai appena detto a tutti. La soluzione vera è tenere il software aggiornato — e non annunciarlo.",
  },
  cert_caducado: {
    titulo: "Il certificato di sicurezza è SCADUTO!",
    detalle: "È scaduto il {caduca} ({emisor})",
    queSignifica: "I browser stanno mostrando un allarme di sicurezza gigante ai tuoi clienti ADESSO. Praticamente nessuno entra: è porta chiusa con cartello di pericolo.",
  },
  cert_pronto: {
    titulo: "Il certificato scade tra {dias} giorni ({caduca})",
    queSignifica: "Se non si rinnova, tra tre settimane il tuo sito mostrerà un allarme di sicurezza a chiunque entri. Suona da allarme perché lo è.",
  },
  cert_ok: {
    titulo: "Certificato in regola fino al {caduca}",
    queSignifica: "Il lucchetto del browser funziona e non c'è da preoccuparsi.",
  },
  sin_mx: {
    titulo: "Il dominio non dichiara server di posta (MX)",
    queSignifica: "Dove arrivano le email dei moduli? Se usi Gmail/Hotmail per l'attività, assicurati che i messaggi del sito non si perdano per strada.",
  },
  sin_spf: {
    titulo: "Senza record SPF",
    queSignifica: "Chiunque può inviare email spacciandosi per il tuo dominio, e le tue stesse email finiscono più facilmente nello spam. Sistemazione da 10 minuti nel DNS.",
  },
  sin_dmarc: {
    titulo: "Senza DMARC",
    queSignifica: "Senza DMARC, se qualcuno falsifica la tua email per truffare un tuo cliente, nessuno lo ferma. E i tuoi preventivi finiscono più spesso nello spam. È il controllo email più dimenticato dalle piccole imprese.",
  },
  correo_ok: {
    titulo: "Posta ben blindata (MX + SPF + DMARC)",
    queSignifica: "Le tue email arrivano e nessuno può spacciarsi per te. Complimenti, è raro da vedere.",
  },
  psi_fallo: {
    titulo: "Google misura la tua velocità in {perf}/100 (mobile){extraDesk}",
    queSignifica: "Per Google il tuo sito è lento davvero: il contenuto principale impiega {lcp} ad apparire. Su mobile con dati, molta gente non aspetta tanto.",
  },
  psi_aviso: {
    titulo: "Google misura la tua velocità in {perf}/100 (mobile){extraDesk}",
    queSignifica: "Non è un disastro, ma stai lasciando punti (e clienti impazienti) sul tavolo. I siti veloci vendono di più: è una delle poche cose misurate mille volte su internet.",
  },
  psi_ok: {
    titulo: "Velocità esemplare: {perf}/100 secondo Google{extraDesk}",
    queSignifica: "Il tuo sito carica come deve. È un vantaggio commerciale, non un dettaglio tecnico.",
  },
  psi_seo: {
    titulo: "Google valuta la tua SEO tecnica in {seo}/100",
    queSignifica: "Secondo lo stesso strumento di Google ci sono compiti tecnici non fatti. Esattamente ciò che la radiografia dettaglia sopra.",
  },
  psi_cuota: {
    titulo: "Oggi non abbiamo potuto misurare con il misuratore ufficiale di Google",
    detalle: "La quota giornaliera gratuita di PageSpeed è esaurita in questo momento. Il resto del report usa misurazioni proprie.",
    queSignifica: "Non è colpa tua: è il limite del servizio gratuito di Google. Riprova tra qualche ora e avrai anche il suo punteggio ufficiale.",
  },
  kb_pesada: {
    titulo: "La home pesa {kb} KB di solo codice",
    queSignifica: "Molto codice per una pagina: di solito viene da costruttori che caricano tutto anche se si mostrano solo due frasi. Si sente su mobile.",
  },
  tel_js: {
    titulo: "Il telefono cliccabile appare solo quando il browser esegue il JavaScript",
    detalle: "Nella lettura del codice base non c'era; aprendo la pagina in un vero browser remoto (la stessa vista del tuo cliente), c'è.",
    queSignifica: "Il cliente lo vedrà, ma solo quando il suo telefono avrà finito di eseguire tutto il codice. Con telefoni lenti o copertura scarsa, vuol dire aspettare — e chi aspetta, chiama un altro. I canali dovrebbero arrivare già pronti nell'HTML.",
  },
  vias_js: {
    titulo: "Per scriverti bisogna aspettare che il JavaScript si carichi",
    detalle: "Né modulo, né WhatsApp né email nel codice base; appaiono invece nella versione renderizzata (browser remoto, la stessa vista del tuo cliente).",
    queSignifica: "La porta esiste, ma è lenta ad aprirsi: ogni secondo di esecuzione del JS è gente che se ne va prima di vederla. Ciò che invita a contattare dovrebbe arrivare subito, non dopo l'idratazione.",
  },
  js_vacio: {
    titulo: "Confermato anche con un browser reale: non appare nessun canale di contatto",
    detalle: "La pagina è stata aperta renderizzata in un browser remoto (come la vede un cliente) e nemmeno così sono apparsi telefono cliccabile, modulo, WhatsApp o email.",
    queSignifica: "Non è un errore di lettura: la porta non c'è né nel codice base né in ciò che il JS disegna dopo. Va costruita.",
  },
  entrega_ok: {
    titulo: "Il server consegna il sito compresso ({via})",
    queSignifica: "Il sito viaggia piegato come deve: stessi contenuti, molti meno megabyte da scaricare. Bene.",
  },
  sin_compresion: {
    titulo: "Il sito viaggia non compresso ({kb} KB in chiaro)",
    detalle: "Abbiamo chiesto la versione compressa (br/gzip, come fa qualsiasi telefono) e il server ha risposto in chiaro.",
    queSignifica: "Lo stesso sito potrebbe pesare varie volte meno in viaggio. È un'impostazione del server — non di design — che di solito è gratis e si nota con i dati mobili.",
  },
  cache_cero: {
    titulo: "Nessuna politica di cache dichiarata",
    detalle: "Il server non invia nessun header Cache-Control sulla home.",
    queSignifica: "Niente dice al telefono cosa può riutilizzare dalla visita precedente: ogni visita scarica tutto come se fosse la prima. Fix da server — una riga messa bene.",
  },
  variantes_fallo: {
    titulo: "Il tuo sito apre su {n} indirizzi diversi",
    detalle: "Rispondono senza reindirizzare a uno solo ufficiale: {lista}.",
    queSignifica: "Per Google sei più siti che si dividono il merito — e per il cliente, riflessi della stessa attività. Un sito fatto bene risponde su UN solo indirizzo e gli altri puntano a quello.",
  },
  rescate_variante: {
    titulo: "Il tuo sito non si apre quando lo scrivono {origen}",
    detalle: "Misurato proprio ora: {origen} non risponde — il browser aspetta e finisce in errore. Il sito esiste e carica bene da {destino}; tutta questa radiografia è stata fatta da quell'indirizzo.",
    queSignifica: "Chi digita la forma breve — o segue un vecchio link salvato così — penserà che il tuo sito sia chiuso e se ne andrà senza avvisare. Si sistema nel server e nel dominio: tutte le varianti (con e senza www, via http e via https) devono sempre portare al tuo indirizzo ufficiale.",
  },
  sociales_lista: {
    titulo: "Le tue icone social portano a profili tuoi ({redes})",
    detalle: "Visti in home: {lista}.",
    queSignifica: "Chi tocca l'icona atterra sul TUO account, non sulla porta del social. È metà del cammino; l'altra metà è tenere l'account vivo.",
  },
  externa_rota: {
    titulo: "{n} link del tuo sito puntano a siti che non rispondono più",
    detalle: "Misurato dalla home (HTTP «non esiste», o nessuna risposta confermata con un secondo tentativo): {lista}.{nota}",
    queSignifica: "Il link l'hai messo tu e oggi urta un muro che sta in un altro sito: chi lo tocca dubita dell'insieme. Controllare le uscite una volta l'anno è manutenzione economica.",
  },
  externos_ok: {
    titulo: "I link verso altri siti rispondono tutti ({n})",
    queSignifica: "Ogni uscita dal tuo sito porta a una pagina viva. Sembra il minimo; non è così comune.",
  },
  osint_zona_abierta: {
    titulo: "Una zona non pensata per il pubblico è APERTA: {primero}",
    detalle: "Compare nei registri pubblici dei certificati e, chiamandola, risponde con un sito vivo (misurato): {lista}.",
    queSignifica: "Le zone di prova e i pannelli dimenticati portano spesso errori grezzi, dati finti che non erano poi così finti o copie vecchie dell'attività. Si chiudono con password o si spengono: cinque minuti.",
  },
  osint_subdominios: {
    titulo: "{n} tuoi sottodomini visibili nei registri pubblici",
    detalle: "Visti in Certificate Transparency (registro aperto dei certificati): {lista}. Nessuno sembra una zona di prova esposta.",
    queSignifica: "Chiunque lo vede senza avvisarti: è la mappa pubblica del tuo sito. È sano finché tutto ciò che contiene è voluto — per questo ora lo rivediamo con te.",
  },
  osint_wayback: {
    titulo: "Storia pubblica: internet conserva foto del tuo sito",
    detalle: "L'archivio pubblico (Wayback Machine) conserva foto del tuo sito: prima vista il {primeraTxt} · ultima trovata il {ultimaTxt}.",
    queSignifica: "Chiunque — un cliente, un concorrente — può vedere com'era il tuo sito negli anni. Una storia lunga e viva somma fiducia silenziosa; e a te serve per recuperare testi o pagine perdute.",
  },
  sin_aaaa: {
    titulo: "Il tuo sito non ha un indirizzo IPv6",
    detalle: "Il DNS risponde solo con indirizzi IPv4.",
    queSignifica: "Oggi quasi nessuno resta fuori per questo — i browser traducono — ma buona parte del traffico mobile viaggia già su IPv6, e il tuo hosting quasi certo lo attiva con un clic.",
  },
  sin_caa: {
    titulo: "Nessun record CAA: qualsiasi autorità potrebbe emettere certificati per il tuo dominio",
    detalle: "Il DNS non dichiara quali emittenti possono firmare il tuo lucchetto.",
    queSignifica: "Nel mondo ci sono circa un centinaio di autorità capaci di creare un lucchetto valido col tuo nome se qualcuno le inganna. Una riga nel DNS lo limita alle 2-3 che usi davvero. Una delle modifiche di sicurezza più economiche che esistano.",
  },
  dkim_ok: {
    titulo: "Email firmate con DKIM (selettore {sel})",
    queSignifica: "Le tue email viaggiano con firma autentica: entrano meglio nelle caselle serie e si falsificano molto peggio.",
  },
  dkim_no: {
    titulo: "Email senza firma DKIM visibile",
    detalle: "Provati i {n} selettori più comuni (google, default, k1…). Se il tuo provider ne usa uno proprio, puoi averla comunque senza che io la veda — dichiarato.",
    queSignifica: "Senza DKIM la tua posta viaggia senza firma autentica: peggiora contro lo spam e si impersona più facilmente. Con Gmail/Outlook si attiva dal loro pannello con un record TXT.",
  },
  variantes_ok: {
    titulo: "Un solo indirizzo ufficiale",
    detalle: "Con e senza www, in http e https: tutto atterra su {final}.",
    queSignifica: "Tutta la forza si concentra su un solo indirizzo. Corretto.",
  },
  og_sin_foto: {
    titulo: "Condividendo il tuo sito su WhatsApp esce senza foto",
    detalle: "Manca il tag og:image: WhatsApp, Telegram e i social non sanno quale immagine mostrare e la lasciano vuota.",
    queSignifica: "Quando un cliente passa il tuo sito a un altro, il messaggio arriva come un rettangolo grigio senza foto né presentazione. È il tuo biglietto da visita digitale — e oggi viaggia in bianco.",
  },
  og_parcial: {
    titulo: "La tua card di condivisione zoppica: ha la foto ma le manca il testo",
    detalle: "Manca {falta}: WhatsApp e i social riempiono come possono.",
    queSignifica: "La card esiste ma dice poco. Un titolo e una frase messi a mano trasformano ogni inoltro in un mini annuncio gratis.",
  },
  og_ok: {
    titulo: "Card di condivisione completa (foto, titolo e frase)",
    queSignifica: "Quando qualcuno passa il tuo sito su WhatsApp, arriva con foto e presentazione. Ogni inoltro è un mini annuncio gratis.",
  },
  social_generico: {
    titulo: "L'icona di {red} non porta a nessun tuo profilo",
    detalle: "Il link punta alla pagina principale di {red}, non a un account concreto.",
    queSignifica: "Il cliente che tocca l'icona vuole trovarti — e atterra sulla soglia di {red} senza sapere come proseguire. Un classico dei template: il link è rimasto di decorazione.",
  },
  interna_404: {
    titulo: "{n} link del tuo stesso sito portano a pagine che non esistono",
    detalle: "Seguendoli, il server risponde «non esiste» (404/410): {lista}.",
    queSignifica: "Il cliente che tocca quel bottone sbatte contro un muro — e Google ci passa ogni giorno. In un sito curato nessun bottone porta nel vuoto.",
  },
  enlaces_ok: {
    titulo: "I {n} link interni controllati rispondono",
    detalle: "{extra}",
    queSignifica: "Nessun bottone porta nel vuoto. Sembra il minimo; non lo è tanto.",
  },
  crux_lento: {
    titulo: "Gli utenti reali soffrono il tuo sito: {lista}",
    detalle: "Dati di campo di Chrome (CrUX), 75° percentile di {alcance}, ultimi 28 giorni. Non è simulazione: sono visite reali.",
    queSignifica: "Qui non c'è dibattito: gente vera, col telefono, aspetta più del sano. L'INP — il tempo finché il sito reagisce al tocco — si può misurare solo così, con utenti reali.",
  },
  crux_justo: {
    titulo: "Utenti reali: {lista} (migliorabile)",
    detalle: "Dati di campo di Chrome (CrUX), 75° percentile di {alcance}, ultimi 28 giorni.",
    queSignifica: "Non è drammatico, ma ci sono visite reali che aspettano troppo. Con un sito fatto a mano questi numeri di solito vanno in verde.",
  },
  crux_ok: {
    titulo: "Gli utenti reali si trovano bene: {lista}",
    detalle: "Dati di campo di Chrome (CrUX), 75° percentile di {alcance}, ultimi 28 giorni. Visita reale, non laboratorio.",
    queSignifica: "Chrome misura la tua gente da 28 giorni e i numeri sono in verde. Questo non si compra: si costruisce.",
  },

};
