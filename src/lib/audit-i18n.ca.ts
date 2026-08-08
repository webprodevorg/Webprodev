// v3.23 — Les Mateixes 64 targetes de la radiografia en català.
// Dades medides intactes ({var}); només canvien les paraules.
import type { HallazgosPack } from "./audit-i18n";

export const HALLAZGOS_CA: HallazgosPack = {
  dom_caduca_roja: {
    titulo: "El teu domini caduca en {dias} dies",
    detalle: "Segons el registre públic, el domini deixa de ser teu el {fecha} si no es renova.",
    queSignifica: "És l'averia que no avisa: si el domini caduca, el web i el correu s'apaguen d'un dia per l'altre. Es renova en cinc minuts — però cal saber-ho.",
  },
  dom_caduca_aviso: {
    titulo: "El teu domini caduca aviat: el {fecha}",
    queSignifica: "Toca renovar-lo en els pròxims mesos — que no l'agafi un descuit. Un domini caducat deixa web i correu fora de joc de cop.",
  },
  dom_joven: {
    titulo: "Domini molt jove: {meses} mesos de vida",
    detalle: "Registrat el {fecha}, segons el registre públic.",
    queSignifica: "No és una fallada, és joventut: Google agafa confiança amb els mesos. Mentrestant, la fitxa de Google Business i les ressenyes pesen el doble.",
  },
  dom_ok: {
    titulo: "Domini amb historial: registrat des del {fecha}",
    detalle: "Via {registrador} · caduca {caducidad}.",
    queSignifica: "Un domini amb anys suma confiança silenciosa — amb Google i amb qui mira la barra d'adreces.",
  },
  desc_error: {
    titulo: "El teu web respon amb error {status}",
    detalle: "L'adreça donada acaba en un HTTP {status}{extra}.",
    queSignifica: "Per a un client, el teu web està tancat. No és que faci nosa: està tancat. Això costa clients cada dia.",
  },
  desc_saltos: {
    titulo: "La teva adreça fa {n} salts abans de carregar",
    queSignifica: "Cada salt són dècimes regalades i desconcert per al client. El teu web hauria de respondre directament.",
  },
  ttfb_fallo: {
    titulo: "El servidor triga {ms} ms només a començar a respondre",
    detalle: "Mediana de {n} mesures des de Barcelona ({muestras} ms), mòbil. El saludable són menys de 600 ms.",
    queSignifica: "Abans d'ensenyar res, el teu web ja fa esperar. La gent que espera, se'n va — sobretot amb dades mòbils.",
  },
  ttfb_aviso: {
    titulo: "El teu servidor triga {ms} ms a respondre",
    detalle: "Mediana de {n} mesures des de Barcelona ({muestras} ms). Acceptable, però millorable: menys de 600 ms és el recomanable.",
    queSignifica: "No espanta ningú, però tampoc ajuda: cada dècima compta quan el client està comparant.",
  },
  ttfb_ok: {
    titulo: "Resposta del servidor ràpida ({ms} ms)",
    detalle: "Mediana de {n} mesures des de Barcelona: {muestras} ms.",
    queSignifica: "El servidor respon abans que el client parpadegi. Bé.",
  },
  noindex: {
    titulo: "El teu web li diu a Google que NO l'ensenyi",
    detalle: "L'etiqueta robots diu «{robots}» — gairebé sempre és un oblit de quan es va construir.",
    queSignifica: "És l'error més greu que pot tenir un web: existeixes, però has demanat no sortir al cercador. Revisió urgent.",
  },
  sin_title: {
    titulo: "La teva pàgina no té títol",
    queSignifica: "El títol és el teu rètol a Google. Sense ell, Google improvisa — i improvisa malament.",
  },
  title_largo: {
    titulo: "El títol té {n} caràcters (ideal: 15–65)",
    queSignifica: "Google el tallarà per la meitat i el teu missatge queda coix.",
  },
  title_corto: {
    titulo: "El títol té {n} caràcters (ideal: 15–65)",
    queSignifica: "Desaprofites espai per dir què fas i on ets.",
  },
  title_ok: {
    titulo: "Títol correcte",
    queSignifica: "El teu rètol a Google està ben posat.",
  },
  sin_desc: {
    titulo: "Sense descripció per a Google",
    queSignifica: "És el text gris sota el teu nom al cercador. Sense ella, Google omple amb qualsevol cosa — a voltes amb el pitjor de la pàgina.",
  },
  desc_len: {
    titulo: "La descripció fa {n} caràcters (ideal: 70–170)",
    queSignifica: "És el teu aparador a Google: convé fer-lo servir sencer i que vengui.",
  },
  desc_ok: {
    titulo: "Descripció correcta",
    queSignifica: "El text que et presenta a Google està treballat.",
  },
  sin_h1: {
    titulo: "La pàgina no té titular principal (ni declarat ni un candidat clar)",
    queSignifica: "Ni Google ni el client que entra saben de què va la pàgina a primera vista. És com un aparador sense rètol.",
  },
  h1_suave: {
    titulo: "El titular de la portada no està declarat com a H1",
    detalle: "No hi ha cap etiqueta H1 al codi; el titular visible sembla «{cand}».",
    queSignifica: "A la vista hi ha rètol, però per a Google i els lectors de pantalla no existeix: el veuen els ulls, no les màquines. S'arregla marcant-lo de debò — qüestió de minuts.",
  },
  multi_h1: {
    titulo: "Hi ha {n} titulars H1 i n'hi hauria d'haver un",
    queSignifica: "Amb diversos rètols alhora, Google no sap quin és l'important i dilueix el teu missatge.",
  },
  h1_ok: {
    titulo: "Un titular principal clar",
    queSignifica: "S'entén de què va la pàgina en un cop d'ull. Així sí.",
  },
  lang_ok: {
    titulo: "Idioma declarat ({lang})",
    queSignifica: "Google sap en quin idioma parles i a qui ensenyar-te.",
  },
  lang_no: {
    titulo: "Idioma de la pàgina no declarat",
    queSignifica: "Google pot ensenyar el teu web a qui cerca en un altre idioma. Petit, però fàcil d'arreglar.",
  },
  sin_viewport: {
    titulo: "La pàgina no està preparada per a mòbil (sense viewport)",
    queSignifica: "La majoria dels teus clients et veurà des del mòbil i la pàgina sortirà diminuta. Error dels que tanquen la porta.",
  },
  imgs_alt: {
    titulo: "Només {alt} de {n} imatges tenen text alternatiu",
    queSignifica: "Les fotos de la teva feina no t'ajuden a ser trobat si ningú li diu a Google què ensenyen. I persones amb lector de pantalla es queden fora.",
  },
  pocas_palabras: {
    titulo: "Molt poc text a la portada (~{n} paraules útils)",
    queSignifica: "Amb tan poc a llegir, Google no té material per saber quan recomanar-te. Menys fotos boniques, més dir el que fas.",
  },
  robots_ok: {
    titulo: "robots.txt present",
    queSignifica: "Els cercadors tenen instruccions clares per llegir-te.",
  },
  robots_bloquea: {
    titulo: "El teu robots.txt bloqueja TOT el web als cercadors",
    queSignifica: "El mateix error greu que el noindex: el teu web li prohibeix a Google llegir-lo. Revisió urgent.",
  },
  sin_robots: {
    titulo: "No hi ha robots.txt",
    queSignifica: "Els cercadors hi entren igualment, però sense mapa de la casa. Fàcil d'arreglar i queda professional.",
  },
  sitemap_ok: {
    titulo: "sitemap.xml present",
    queSignifica: "Google coneix totes les teves pàgines i no se'n deixa cap.",
  },
  sin_sitemap: {
    titulo: "No hi ha sitemap.xml",
    queSignifica: "Google t'acaba trobant igualment, però més tard i podent deixar-se pàgines. Deu minuts d'arreglo.",
  },
  sin_favicon: {
    titulo: "Sense icona (favicon)",
    detalle: "Ni /favicon.ico ni <link rel=\"icon\"> al codi.",
    queSignifica: "A la pestanya del navegador i als resultats de Google surts sense la teva marca. Detall que transmet deixadesa.",
  },
  git_exp: {
    titulo: "El codi intern del teu web és públic (.git exposat)",
    detalle: "{url} respon obert",
    queSignifica: "Qualsevol pot descarregar-se el codi complet del teu web — amb contrasenyes incloses si algú les hi va deixar. És un error real de seguretat, no un ensurt.",
  },
  wpjson: {
    titulo: "WordPress exposa la seva API pública (/wp-json/)",
    queSignifica: "És el comportament estàndard de WordPress, no un hack — però regala informació (usuaris, contingut) que facilita atacs dirigits. Es pot limitar.",
  },
  negocio_ok: {
    titulo: "Dades estructurades de negoci ({tipos})",
    queSignifica: "Google i les IA saben què ets, on ets i què fas, sense interpretar a ull. Això és el que fa que una IA et pugui recomanar.",
  },
  negocio_aviso: {
    titulo: "Tens dades estructurades, però no de negoci ({tipos})",
    queSignifica: "Li dius a les màquines coses del teu web, però no l'essencial: què ets, on ets, quan obrres. Això és el que una IA necessita per recomanar-te.",
  },
  negocio_cero: {
    titulo: "Zero dades estructurades: les màquines t'han d'endevinar",
    queSignifica: "Ni Google ni ChatGPT saben amb certesa què ets ni on ets. Cada dia més gent pregunta a una IA on comprar — i a tu no et pot anomenar amb seguretat.",
  },
  llms_ok: {
    titulo: "Tens llms.txt (el «llegeix-me» per a les IA)",
    queSignifica: "Vas per davant del 95% dels webs: els assistents amb IA tenen instruccions directes per entendre't.",
  },
  sin_llms: {
    titulo: "Sense llms.txt",
    queSignifica: "Els assistents amb IA no tenen el teu «llegeix-me»: és un estàndard nou i gratuït que els diu qui ets i què és important del teu web. Pocs el tenen encara; és avantatge fàcil.",
  },
  faq_ok: {
    titulo: "Preguntes freqüents marcades per a cercadors i IA",
    queSignifica: "Les teves respostes poden sortir citades directament a Google i en respostes d'IA.",
  },
  hreflang_ok: {
    titulo: "Idiomes ben etiquetats (hreflang)",
    queSignifica: "Google sap quina versió del teu web ensenyar a cada client. El català, el castellà i l'anglès no es trepitgen entre ells.",
  },
  tel_ok: {
    titulo: "Telèfon clicable",
    queSignifica: "Un client amb el mòbil et truca amb un toc. Així es fa.",
  },
  tel_no: {
    titulo: "El telèfon no es pot tocar per trucar",
    detalle: "Mirat a la portada i a {n} pàgines internes; no apareix en cap.",
    queSignifica: "Des del mòbil, el client ha de memoritzar el teu número i teclejar-lo. En aquest gest cau una part de les trucades. Arrreglo de cinc minuts que no costa res.",
  },
  tel_sub: {
    titulo: "El telèfon clicable existeix, però no a la portada",
    detalle: "És a: {paginas}. A la portada no es pot tocar per trucar.",
    queSignifica: "Millor amagat que inexistent — però el client que entra a la home i vol trucar l'ha d'anar a buscar. Cada salt de pàgina costa trucades; el telèfon hi hauria de ser clicable a tot arreu.",
  },
  sin_vias: {
    titulo: "No hi ha manera d'escriure't: ni formulari, ni WhatsApp, ni correu clicable",
    detalle: "Mirat a la portada i a les {n} pàgines internes; cap no obre porta.",
    queSignifica: "El client que no vol trucar no hi té porta. Cada interessat tímid és un client perdut en silenci.",
  },
  vias_sub: {
    titulo: "Per escriure't cal sortir de la portada",
    detalle: "A la portada no hi ha formulari, ni WhatsApp, ni email clicable; sí a: {paginas}.",
    queSignifica: "La porta existeix, però cal conèixer el camí. El client que aterra a la home i no vol trucar havia de tenir una via a la vista allí mateix.",
  },
  chat_si: {
    titulo: "Atens també per xat ({motores})",
    queSignifica: "El client que entra de nit, amb pressa o sense ganes de trucar té conversa immediata. I si el xat et lliura el contacte, és una via més que treballa sola.",
  },
  vias_wa: {
    titulo: "Vies de contacte (WhatsApp inclòs)",
    queSignifica: "Hi ha porta per als que truquen i per als que escriuen.",
  },
  vias_contacto: {
    titulo: "Vies de contacte",
    queSignifica: "Hi ha porta per als que truquen i per als que escriuen.",
  },
  sin_wa: {
    titulo: "Sense WhatsApp directe",
    queSignifica: "A Catalunya el WhatsApp és el canal natural del negoci local: el client escriu sense compromís, i tu respons quan pots. Un enllaç no costa res.",
  },
  propone_ok: {
    titulo: "El web proposa alguna cosa (cita, pressupost, ressenyes…)",
    queSignifica: "No només informa: empeny al pas següent. Això és el que converteix visites en clients.",
  },
  no_propone: {
    titulo: "El web no proposa cap pas següent",
    queSignifica: "Informa, però mai no demana res: ni cita, ni pressupost, ni trucada. Un web que no proposa res és com un dependent que et mira i no et parla.",
  },
  direccion_ok: {
    titulo: "Adreça visible",
    queSignifica: "El client sap on ets — i Google també, cosa que ajuda a sortir al mapa.",
  },
  sin_horario: {
    titulo: "Sense horari visible a la portada",
    queSignifica: "«Estaran oberts ara?» és una de les preguntes més cercades en un negoci local. Si no està a la vista, el client ho pregunta a la competència.",
  },
  sin_legal: {
    titulo: "Sense avís legal/privacitat visible",
    queSignifica: "A més d'obligació legal si reculls dades, és senyal de confiança. La seva absència fa mala pinta al client atent.",
  },
  sin_https: {
    titulo: "El teu web no fa servir HTTPS",
    queSignifica: "El navegador el marca com a «no segur» davant dels teus clients, i Google l'enterra. Avui això no és opcional.",
  },
  cab_fallo: {
    titulo: "Capçaleres de seguretat incompletes (falten: {lista})",
    queSignifica: "El teu web funciona, però viatja sense cinturó: són ajustos de servidor gratis que dificulten atacs habituals. El normal en webs sense manteniment; ho arregla un tècnic en una hora.",
  },
  cab_menor: {
    titulo: "Falten detalls menors de seguretat ({lista})",
    queSignifica: "Res d'urgent; són els últims retocs d'un web ben protegit.",
  },
  cab_ok: {
    titulo: "Capçaleres de seguretat completes",
    queSignifica: "El servidor viatja amb cinturó i airbag. Exemplar.",
  },
  server_anuncia: {
    titulo: "El teu servidor anuncia la seva tecnologia ({tec})",
    queSignifica: "És com posar el model de l'alarma a la porta: no obre res per si sol, però facilita la feina a qui cerca esquerdes.",
  },
  version_anuncia: {
    titulo: "El web anuncia la seva versió («{version}»)",
    queSignifica: "Si aquesta versió té un forat conegut, acabes de dir-li a tothom. La solució real és mantenir el programari al dia — i no anunciar-ho.",
  },
  cert_caducado: {
    titulo: "El certificat de seguretat està CADUCAT!",
    detalle: "Va caducar el {caduca} ({emisor})",
    queSignifica: "Els navegadors estan ensenyant una alarma de seguretat gegant als teus clients ARA MATEIX. Pràcticament ningú no hi entra: és porta tancada amb cartell de perill.",
  },
  cert_pronto: {
    titulo: "El certificat caduca en {dias} dies ({caduca})",
    queSignifica: "Si no es renova, en tres setmanes el teu web ensenyarà una alarma de seguretat a tothom qui hi entri. Sona a alarma perquè ho és.",
  },
  cert_ok: {
    titulo: "Certificat en regla fins al {caduca}",
    queSignifica: "El cadenat del navegador funciona i no toca preocupar-se.",
  },
  sin_mx: {
    titulo: "El domini no declara servidor de correu (MX)",
    queSignifica: "On arriben els correus dels formularis? Si fas servir Gmail/Hotmail per al negoci, assegura't que els missatges del web no es perden pel camí.",
  },
  sin_spf: {
    titulo: "Sense registre SPF",
    queSignifica: "Qualsevol pot enviar correus fent-se passar pel teu domini, i els teus propis correus acaben més fàcilment a l'spam. Arrreglo de 10 minuts al DNS.",
  },
  sin_dmarc: {
    titulo: "Sense DMARC",
    queSignifica: "Sense DMARC, si algú suplanta el teu correu per estafar un client teu, ningú no ho frena. I els teus pressupostos cauen més a l'spam. És la revisió de correu més oblidada de la pime.",
  },
  correo_ok: {
    titulo: "Correu ben blindat (MX + SPF + DMARC)",
    queSignifica: "Els teus correus arriben i ningú no es fa passar per tu. Enhorabona, això és rar de veure.",
  },
  psi_fallo: {
    titulo: "Google mesura la teva velocitat en {perf}/100 (mòbil){extraDesk}",
    queSignifica: "Per a Google, el teu web és lent de debò: el contingut principal triga {lcp} a aparèixer. En mòbil amb dades, molta gent no espera tant.",
  },
  psi_aviso: {
    titulo: "Google mesura la teva velocitat en {perf}/100 (mòbil){extraDesk}",
    queSignifica: "No és un desastre, però estàs deixant punts (i clients impacients) damunt la taula. Els webs ràpids venen més: és del poc mesurat mil cops a internet.",
  },
  psi_ok: {
    titulo: "Velocitat exemplar: {perf}/100 segons Google{extraDesk}",
    queSignifica: "El teu web carrega com ha de carregar. És un actiu comercial, no un detall tècnic.",
  },
  psi_seo: {
    titulo: "Google puntúa el teu SEO tècnic en {seo}/100",
    queSignifica: "Segons la pròpia eina de Google hi ha deures tècnics sense fer. Just el que la radiografia detalla a dalt.",
  },
  psi_cuota: {
    titulo: "Avui no hem pogut mesurar amb el mesurador oficial de Google",
    detalle: "La quota diària gratuïta de PageSpeed està esgotada en aquest moment. La resta de l'informe fa servir mesuraments propis.",
    queSignifica: "No és culpa teva: és la limitació del servei gratuït de Google. Torna-ho a provar en unes hores i també tindràs la seva puntuació oficial.",
  },
  kb_pesada: {
    titulo: "La portada pesa {kb} KB només de codi",
    queSignifica: "Molt codi per a una pàgina: sol venir de constructors que ho carreguen tot encara que només s'ensenyin dues frases. Es nota en mòbil.",
  },
  tel_js: {
    titulo: "El telèfon clicable només apareix quan el navegador executa el JavaScript",
    detalle: "En la lectura del codi base no hi era; en obrir la pàgina en un navegador remot real (la mateixa vista que el teu client), sí que hi és.",
    queSignifica: "El client el veurà, però només quan el seu mòbil acabi d'executar tot el codi. Amb mòbils lents o mala cobertura, això és esperar — i qui espera, truca a un altre. Els canals haurien d'arribar ja posats a l'HTML.",
  },
  vias_js: {
    titulo: "Per escriure't cal esperar que carregui el JavaScript",
    detalle: "Ni formulari, ni WhatsApp ni email al codi base; sí que apareixen en la versió renderitzada (navegador remot, la mateixa vista que el teu client).",
    queSignifica: "La porta existeix, però triga a obrir-se: cada segon d'execució del JS és gent que se'n va abans de veure-la. El que convida a contactar hauria d'arribar d'entrada, no després de la hidratació.",
  },
  js_vacio: {
    titulo: "Confirmat també amb navegador real: no apareix cap canal de contacte",
    detalle: "La pàgina s'ha obert renderitzada en un navegador remot (tal com la veu un client) i ni així han aparegut telèfon clicable, formulari, WhatsApp ni email.",
    queSignifica: "No és un error de lectura: la porta no hi és ni al codi base ni al que el JS pinta després. S'ha de construir.",
  },
  entrega_ok: {
    titulo: "El servidor lliura el web comprimit ({via})",
    queSignifica: "El web viatja plegat com cal: mateixos continguts, molts menys megues a descarregar. Bé.",
  },
  sin_compresion: {
    titulo: "El web viatja sense comprimir ({kb} KB en brut)",
    detalle: "Hem demanat la versió comprimida (br/gzip, com fa qualsevol mòbil) i el servidor ha respost en brut.",
    queSignifica: "El mateix web podria ocupar diverses vegades menys en viatjar. És un ajust del servidor — no de disseny — que sol ser gratis i es nota amb dades mòbils.",
  },
  cache_cero: {
    titulo: "Sense política de memòria cau declarada",
    detalle: "El servidor no envia cap capçalera Cache-Control a la portada.",
    queSignifica: "Res no li diu al mòbil què pot reutilitzar de la visita anterior: cada visita ho descarrega tot com si fos la primera vegada. Arreglo de servidor, una línia ben posada.",
  },
  variantes_fallo: {
    titulo: "El teu web obre en {n} adreces diferents",
    detalle: "Responen sense redirigir a una sola oficial: {lista}.",
    queSignifica: "Per a Google ets diversos webs repartint-se el mèrit, i per al client, reflexos del mateix negoci. Un web ben posat respon en UNA adreça i les altres hi senyalen.",
  },
  rescate_variante: {
    titulo: "El teu web no s'obre quan l'escriuen {origen}",
    detalle: "Mesurat ara mateix: {origen} no respon — el navegador espera i acaba en error. El web existeix i sí que carrega bé des de {destino}; des d'aquesta adreça s'ha fet tota aquesta radiografia.",
    queSignifica: "Qui escrigui la forma curta — o segueixi un enllaç antic desat així — creurà que el teu web està tancat i se n'anirà sense avisar. S'arregla al servidor i al domini: totes les variants (amb i sense www, per http i per https) han d'acabar sempre a la teva adreça oficial.",
  },
  sociales_lista: {
    titulo: "Les teves icones socials porten a perfils teus ({redes})",
    detalle: "Vistos a la portada: {lista}.",
    queSignifica: "Qui toca la icona aterra al TEU compte, no a la porta de la xarxa. Aquesta és la meitat del camí; l'altra meitat és tenir el compte viu.",
  },
  externa_rota: {
    titulo: "{n} enllaços del teu web assenyalen webs que ja no responen",
    detalle: "Mesurat des de la portada (HTTP «no existeix», o sense resposta confirmada amb reintent): {lista}.{nota}",
    queSignifica: "L'enllaç l'has posat tu i avui xoca amb una paret que és en un altre web: qui el toca dubta del conjunt. Revisar les sortides un cop l'any és manteniment barat.",
  },
  externos_ok: {
    titulo: "Els enllaços cap a altres webs responen ({n})",
    queSignifica: "Cada sortida del teu web porta a una pàgina viva. Sembla el mínim; no és tan comú.",
  },
  osint_zona_abierta: {
    titulo: "Una zona no feta per a públic està OBERTA: {primero}",
    detalle: "Apareix als registres públics de certificats i, en trucar, respon amb web viva (mesurat): {lista}.",
    queSignifica: "Les zones de proves i panells oblidats solen portar errors sense polit, dades de mentida que no eren tan de mentida o còpies antigues del negoci. Es tanquen amb contrasenya o s'apaguen: cinc minuts.",
  },
  osint_subdominios: {
    titulo: "{n} subdominis teus visibles en registres públics",
    detalle: "Vistos a Certificate Transparency (registre obert de certificats): {lista}. Cap no sembla una zona de proves exposada.",
    queSignifica: "Això ho veu qualsevol sense avisar-te: és el mapa públic del teu web. Està sa mentre tot el que hi hagi sigui deliberat — per això ara ho revisem amb tu.",
  },
  osint_wayback: {
    titulo: "Historial públic: internet guarda fotos del teu web",
    detalle: "L'arxiu públic (Wayback Machine) guarda fotos del teu web: primera vista el {primeraTxt} · última trobada el {ultimaTxt}.",
    queSignifica: "Qualsevol —un client, un competidor— pot veure com era el teu web cada any. Un historial llarg i viu suma confiança silenciosa; i a tu et serveix per recuperar textos o pàgines perdudes.",
  },
  sin_aaaa: {
    titulo: "El teu web no té adreça IPv6",
    detalle: "El DNS només respon amb adreces IPv4.",
    queSignifica: "Avui gairebé ningú no es queda fora per això —els navegadors tradueixen—, però bona part del trànsit mòbil ja viatja per IPv6, i el teu hosting gairebé segur l'activa amb un clic.",
  },
  sin_caa: {
    titulo: "Sense registre CAA: qualsevol autoritat podria emetre certificats del teu domini",
    detalle: "El DNS no declara quins emissors poden signar el teu cadenat.",
    queSignifica: "Hi ha al voltant d'un centenar d'autoritats al món capaces de crear un cadenat vàlid amb el teu nom si algú les enganya. Una línia al DNS ho limita a les 2-3 que fas servir de veritat. Dels ajustos de seguretat més barats que existeixen.",
  },
  dkim_ok: {
    titulo: "Correus signats amb DKIM (selector {sel})",
    queSignifica: "Els teus correus viatgen amb signatura autèntica: entren millor a safates serioses i es falsifiquen molt pitjor.",
  },
  dkim_no: {
    titulo: "Correus sense signatura DKIM visible",
    detalle: "Provats els {n} selectors més habituals (google, default, k1…). Si el teu proveïdor en fa servir un de propi, pots tenir-la igualment sense que jo la vegi — declarat.",
    queSignifica: "Sense DKIM, el teu correu viatja sense signatura autèntica: puntúa pitjor contra l'spam i se suplanta més fàcil. Amb Gmail/Outlook s'activa des del seu panell amb un registre TXT.",
  },
  variantes_ok: {
    titulo: "Una sola adreça oficial",
    detalle: "Amb i sense www, en http i en https: tot aterra a {final}.",
    queSignifica: "Tota la força es concentra en una sola adreça. Correcte.",
  },
  og_sin_foto: {
    titulo: "En compartir el teu web per WhatsApp surt sense foto",
    detalle: "No hi ha etiqueta og:image: WhatsApp, Telegram i les xarxes no saben quina imatge ensenyar i la deixen buida.",
    queSignifica: "Quan un client passa el teu web a un altre, el missatge arriba com un rectangle gris sense foto ni presentació. És la teva targeta de visita digital — i avui viatja en blanc.",
  },
  og_parcial: {
    titulo: "La teva targeta en compartir va coixa: té foto però li falta text",
    detalle: "Falta {falta}: WhatsApp i les xarxes omplen com poden.",
    queSignifica: "La targeta existeix però parla poc. Un titular i una frase posats a mà converteixen cada reenviament en un mini anunci gratis.",
  },
  og_ok: {
    titulo: "Targeta en compartir completa (foto, titular i frase)",
    queSignifica: "Quan algú passa el teu web per WhatsApp, arriba amb foto i presentació. Cada reenviament és un mini anunci gratis.",
  },
  social_generico: {
    titulo: "La icona de {red} no porta a cap perfil teu",
    detalle: "L'enllaç apunta a la portada de {red}, no a un compte concret.",
    queSignifica: "El client que toca la icona et vol trobar — i aterra a la porta de {red} sense saber per on seguir. És un clàssic de les plantilles: l'enllaç va quedar de guarniment.",
  },
  interna_404: {
    titulo: "{n} enllaços del teu propi web porten a pàgines que no existeixen",
    detalle: "En seguir-los, el servidor respon «no existeix» (404/410): {lista}.",
    queSignifica: "El client que toca aquest botó topa amb una paret — i Google hi passa cada dia. En un web cuidat cap botó porta al buit.",
  },
  enlaces_ok: {
    titulo: "Els {n} enllaços interns provats responen",
    detalle: "{extra}",
    queSignifica: "Cap botó porta al buit. Sembla el mínim; no ho és tant.",
  },
  crux_lento: {
    titulo: "Els usuaris reals pateixen el teu web: {lista}",
    detalle: "Dades de camp de Chrome (CrUX), percentil 75 de {alcance}, últims 28 dies. No és simulació: són visites reals.",
    queSignifica: "Aquí no hi ha debat: gent de veritat, amb el mòbil, espera més del saludable. L'INP — el temps fins que el web reacciona quan el touches — només es pot mesurar així, amb usuaris reals.",
  },
  crux_justo: {
    titulo: "Usuaris reals: {lista} (millorable)",
    detalle: "Dades de camp de Chrome (CrUX), percentil 75 de {alcance}, últims 28 dies.",
    queSignifica: "No és dramàtic, però hi ha visites reals que esperen de més. Amb un web fet a mà aquests números solen quedar en verd.",
  },
  crux_ok: {
    titulo: "Els usuaris reals s'hi troben bé: {lista}",
    detalle: "Dades de camp de Chrome (CrUX), percentil 75 de {alcance}, últims 28 dies. Visita real, no laboratori.",
    queSignifica: "Chrome porta 28 dies mesurant la teva gent i els números estan en verd. Això no es compra: es construeix.",
  },

};
