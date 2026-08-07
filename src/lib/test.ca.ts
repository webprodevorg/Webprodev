// v3.21 — El test en català (traducció 1:1 de test.ts: preguntes, perfils,
// missatges de WhatsApp). Mateixos ids, punts, marques i bifurcacions:
// la lògica no es toca — només el que llegeix el visitant.
import type { Pregunta, Perfil, MensajeWA } from "./test";

export const PREGUNTAS_CA: Record<string, Pregunta> = {
  sector: {
    id: "sector",
    texto: "De què va el teu negoci?",
    sub: "Per posar-te exemples del teu món, no generals.",
    opciones: [
      { texto: "Botiga o comerç local", puntos: 0, marca: "botiga" },
      { texto: "Restaurant, bar o hostaleria", puntos: 0, marca: "hostaleria" },
      { texto: "Clínica, salut o benestar", puntos: 0, marca: "clínica" },
      { texto: "Reformes, obra o serveis tècnics", puntos: 0, marca: "reformes" },
      { texto: "Despatx o serveis (assessoria, immobiliària…)", puntos: 0, marca: "serveis" },
      { texto: "Una altra cosa", puntos: 0, marca: "negoci local" },
    ],
  },

  // ── Branca AMB web ──
  movil: {
    id: "movil",
    texto: "Obre't la web des del teu mòbil ara mateix. Com s'hi veu?",
    sub: "La majoria dels teus clients et mira des de la butxaca, no des d'un ordinador.",
    opciones: [
      { texto: "Perfecta: es llegeix i s'usa sense esforç", puntos: 3 },
      { texto: "S'empatlla, però cal fer zoom", puntos: 1, marca: "al mòbil es veu regular" },
      { texto: "Malament: botons impossibles, lletra nana", puntos: 0, marca: "al mòbil es veu fatal" },
      { texto: "Doncs no ho havia mirat mai", puntos: 1, marca: "mai havia mirat la meva web al mòbil" },
    ],
  },
  telefono: {
    id: "telefono",
    texto: "En aquesta mateixa vista de mòbil: et pots trucar a tu mateix amb UN toc?",
    opciones: [
      { texto: "Sí, toco el número i truca", puntos: 3 },
      { texto: "No: cal memoritzar i teclejar", puntos: 0, marca: "el meu telèfon no és clicable" },
      { texto: "Ni tan sols el telèfon està a la vista", puntos: 0, marca: "el telèfon està amagat" },
    ],
  },
  carga: {
    id: "carga",
    texto: "Quant triga a obrir? Compta mentalment: «mil u, mil dos…»",
    opciones: [
      { texto: "Obre gairebé a l'instant", puntos: 3 },
      { texto: "Tres segons o més, amb paciència", puntos: 0, marca: "la meva web carrega lenta" },
      { texto: "Ni idea — me l'heu de mesurar", puntos: 2, marca: "no sé si carrega ràpida" },
    ],
  },
  actualiza: {
    id: "actualiza",
    texto: "Quan va ser l'última vegada que vas canviar alguna cosa de la web?",
    sub: "Un text, una foto, un horari. Qualsevol cosa.",
    opciones: [
      { texto: "Aquest mes", puntos: 3 },
      { texto: "Fa uns mesos", puntos: 2 },
      { texto: "Fa més d'un any", puntos: 0, marca: "la web fa més d'un any que no es toca" },
      { texto: "Ho hauria de demanar a algú i em fa mandra el tràmit", puntos: 1, marca: "canviar alguna cosa de la meva web és un tràmit" },
    ],
  },
  contactos: {
    id: "contactos",
    texto: "Sigues sincer: quanta gent et contacta a la setmana PER la web?",
    opciones: [
      { texto: "Varis, setmana sí setmana també", puntos: 3 },
      { texto: "Algú cau", puntos: 2 },
      { texto: "Quasi ningú, la veritat", puntos: 1, marca: "la web no m'aporta gairebé contactes" },
      { texto: "Ningú. La web és una despesa, no una eina", puntos: 0, marca: "la web no m'aporta ningú" },
    ],
  },
  fuera_horario: {
    id: "fuera_horario",
    texto: "Són les 23:47 d'un diumenge i algú t'escriu demanant preu. Què passa?",
    opciones: [
      { texto: "Té resposta a l'instant (sistema automàtic)", puntos: 3 },
      { texto: "Res, fins que obro dilluns — si és que recordo contestar", puntos: 1, marca: "els missatges fora d'horari es refreden" },
      { texto: "Ni tan sols sé si m'escriuen fora d'horari", puntos: 1, marca: "ni sé si m'escriuen de nit" },
    ],
  },
  google_te: {
    id: "google_te",
    texto: "Cerca a Google «el teu servei + la teva ciutat» com faria un client. Hi surts?",
    opciones: [
      { texto: "Sí, entre els primers", puntos: 3 },
      { texto: "Hi surto, però enterrat", puntos: 1, marca: "surto enterrat a Google" },
      { texto: "No hi apareixo ni a la tercera pàgina", puntos: 0, marca: "sóc invisible a Google" },
      { texto: "Mai no ho he provat", puntos: 1, marca: "mai m'he cercat" },
    ],
  },

  // ── Branca SENSE web ──
  ficha: {
    id: "ficha",
    texto: "Parlem de la teva fitxa de Google: està reclamada i cuidada?",
    sub: "Horaris reals, fotos teves, ressenyes respostes.",
    opciones: [
      { texto: "Sí, la cuido amb mimo", puntos: 3 },
      { texto: "Existeix, però la tengo deixada", puntos: 1, marca: "la fitxa de Google està abandonada" },
      { texto: "Ni tan sols sé si en tinc", puntos: 0, marca: "no controlo la meva fitxa de Google" },
    ],
  },
  preguntan_web: {
    id: "preguntan_web",
    texto: "Alguna vegada un client t'ha preguntat «teniu web?»",
    opciones: [
      { texto: "Sí, més d'una vegada", puntos: 0, marca: "els clients em demanen web i no en tinc" },
      { texto: "Alguna vegada", puntos: 1, marca: "alguna vegada m'han demanat web" },
      { texto: "Que jo recordi, mai", puntos: 2 },
    ],
  },
  como_llegan: {
    id: "como_llegan",
    texto: "Avui per avui, com arriben els teus clients nous?",
    opciones: [
      { texto: "Boca a boca, gairebé tot", puntos: 2, marca: "visc del boca a boca" },
      { texto: "Xarxes socials", puntos: 2, marca: "visc de l'Instagram/xarxes" },
      { texto: "Passen per davant del local", puntos: 1, marca: "visc del pas pel carrer" },
      { texto: "Ja no arriben com abans, la veritat", puntos: 0, marca: "els clients ja no arriben com abans" },
    ],
  },

  // ── Tancament comú ──
  competencia: {
    id: "competencia",
    texto: "Mira la web de la teva competència més directa. Està millor que la teva?",
    opciones: [
      { texto: "Sí, i em fastidia admetre-ho", puntos: 0, marca: "la meva competència m'avança a internet" },
      { texto: "No, vaig per davant", puntos: 3 },
      { texto: "Estem igual de malament, amb perdó de tots dos", puntos: 1, marca: "tot el meu sector està verd online" },
    ],
  },
  objetivo: {
    id: "objetivo",
    texto: "Si la web només et pogués aconseguir UNA cosa, quina?",
    opciones: [
      { texto: "Que entrin clients per la porta", puntos: 0, marca: "vull més clients a la botiga" },
      { texto: "Cites sense penjar el telèfon", puntos: 0, marca: "vull cites sense trucades" },
      { texto: "Més trucades i WhatsApps de pressupost", puntos: 0, marca: "vull més pressupostos" },
      { texto: "Vendre online directament", puntos: 0, marca: "vull vendre online" },
      { texto: "Només em demanen «ser-hi», no me'n fio gaire d'això", puntos: 1, marca: "sóc escèptic amb les webs" },
    ],
  },
  tiempo: {
    id: "tiempo",
    texto: "Quant de temps REAL hi pots dedicar tu a la web cada setmana?",
    opciones: [
      { texto: "Zero: que funcioni sense mi", puntos: 0, marca: "no hi puc dedicar temps" },
      { texto: "Una horeta per a fotos o textos", puntos: 2 },
      { texto: "El que calgui, m'hi implico", puntos: 3 },
    ],
  },
  frena: {
    id: "frena",
    texto: "Què t'ha frenat fins ara?",
    opciones: [
      { texto: "Els diners i la por a la clavada", puntos: 0, marca: "em frena el preu" },
      { texto: "No sé per on es comença", puntos: 0, marca: "no sé per on començar" },
      { texto: "Ja m'ho van liar una vegada", puntos: 0, marca: "m'ho van liar amb una web una vegada" },
      { texto: "Falta de temps, pura i dura", puntos: 0, marca: "em frena el temps" },
    ],
  },
  idiomas: {
    id: "idiomas",
    texto: "En quins idiomes et parlen els teus clients?",
    opciones: [
      { texto: "Castellà, bàsicament", puntos: 2 },
      { texto: "Castellà i català, segons qui", puntos: 3 },
      { texto: "De tot, amb turistes inclosos", puntos: 3, marca: "necessito idiomes" },
    ],
  },
  resenas: {
    id: "resenas",
    texto: "Com vas de ressenyes a Google?",
    opciones: [
      { texto: "Bé: més de 20 i bona nota", puntos: 3 },
      { texto: "Algunes, però poques", puntos: 2 },
      { texto: "Quasi cap / cap", puntos: 1, marca: "no tinc ressenyes" },
      { texto: "En tinc alguna de dolenta sense contestar", puntos: 1, marca: "tinc ressenyes dolentes sense contestar" },
    ],
  },
  urgencia: {
    id: "urgencia",
    texto: "Per a quan ho vols?",
    opciones: [
      { texto: "Per ahir: estic perdent clients", puntos: 0, marca: "ho necessito ja" },
      { texto: "Aquest trimestre està bé", puntos: 2 },
      { texto: "Estic mirant, sense pressa", puntos: 3, marca: "estic explorant sense pressa" },
    ],
  },
  inversion: {
    id: "inversion",
    texto: "I una última, incòmoda però necessària: quina inversió et sona raonable?",
    sub: "Sense compromís: per saber què té sentit proposar-te i què no.",
    opciones: [
      { texto: "El mínim possible, a veure què passa", puntos: 1, marca: "pressupost mínim" },
      { texto: "Entre 600€ i 1.500€ si ho veig clar", puntos: 2, marca: "rang 600-1.500€" },
      { texto: "El que costi fer-ho bé", puntos: 3, marca: "ho vull fer bé" },
      { texto: "Prefereixo una quota mensual que un pagament gran", puntos: 2, marca: "prefereixo quota mensual" },
    ],
  },
};

export const PERFILES_CA: Record<string, Perfil> = {
  invisible: {
    id: "invisible",
    titulo: "Ets",
    em: "invisible.",
    descripcion:
      "La teva feina existeix, però a internet gairebé no hi ha rastre d'ella. Això vol dir que cada client que et busca i no et troba acaba trucant un altre — i ningú no t'avisa que ha passat. La bona notícia: partir de zero és un avantatge, perquè no hi ha res a desfer i el primer salt és el que més es nota.",
    consejos: [
      "Reclama AVUI la teva fitxa de Google Business amb horaris, fotos reals i ressenyes: és gratis i és el teu primer aparador.",
      "No compris una web «de presència»: compra-la perquè porti trucades. La diferència està en el telèfon clicable, la velocitat i que proposi alguna cosa.",
      "Comença petit però bé: una landing honesta amb la teva adreça, serveis i WhatsApp rendeix més que una web gran abandonada.",
    ],
    herramienta: { href: "/presupuesto", nombre: "la calculadora", por: "per veure quant costaria començar, sense compromís" },
  },
  fugas: {
    id: "fugas",
    titulo: "La teva web té",
    em: "fuites.",
    descripcion:
      "Tens web — això és mig camí — però per les teves respostes s'hi escapen clients per forats concrets: gent que no aconsegueix trucar-te, que es cansa d'esperar que carregui o que no troba com demanar-te res. Són fuites silencioses: ningú no et diu «quasi et truco».",
    consejos: [
      "Fes clicable el teu telèfon i el teu WhatsApp des del mòbil. És la reparació de 10 minuts amb més retorn que existeix.",
      "Mesura la teva velocitat real amb la radiografia d'avall: si carregues en més de 3 segons, allà va una part de les teves visites.",
      "Actualitza alguna cosa aquesta setmana — qualsevol cosa visible. Una web viva es nota; una congelada el 2021 també.",
    ],
    herramienta: { href: "/analiza", nombre: "la radiografia", por: "per veure les fuites mesurades amb dades, una a una" },
  },
  desaprovechada: {
    id: "desaprovechada",
    titulo: "Funciona… però",
    em: "es queda curta.",
    descripcion:
      "La teva web és presentable i fa el seu paper de targeta de visita. El problema és que dorm quan tu dorms: els missatges de fora d'horari es refreden, no proposa cites, i deixa a la taula la gent que decideix a les 23:47. No necessita refer-se: necessita un motor a dins.",
    consejos: [
      "Posa cites o reserves online si el teu negoci viu d'agenda: la gent demana cita quan li fa mal, no quan tu obres.",
      "Un sistema que contesti els dubtes repetits a la nit (horaris, preus, disponibilitat) converteix ganes en agenda.",
      "Reforça el que ja et funciona abans de tocar res més: ressenyes actives i fitxa de Google al dia són multiplicadors gratis.",
    ],
    herramienta: { href: "/#motor", nombre: "l'Aurora", por: "per veure en directe com atendria la teva web a les 23:47" },
  },
  solido: {
    id: "solido",
    titulo: "Jugues en",
    em: "una altra lliga.",
    descripcion:
      "Les teves respostes són les d'un negoci cuidat: web al dia, contacte clar, presència decent. La pregunta per a tu ja no és «funciona?» sinó «quant més pot donar?». El nivell següent no és màrqueting de fum: és GEO (que les IA t'entenguin i et recomanin) i sistemes que treballin mentre tu no.",
    consejos: [
      "Comprova la teva puntuació GEO amb la radiografia: és el terreny on gairebé ningú de la teva zona no hi treballa encara.",
      "Estructura les teves dades per a màquines (què ets, on ets, quan obres): és el que fa que el ChatGPT i Google et nominin amb seguretat.",
      "Documenta el que funciona (ressenyes, casos reals) — això és el que les IA citen quan et recomanen.",
    ],
    herramienta: { href: "/analiza", nombre: "la radiografia", por: "per mesurar la teva nota real i confirmar que ets a dalt" },
  },
};

export const MENSAJES_CA: MensajeWA[] = [
  { id: "resultado-directo", titulo: "Directe, com si em coneguessis",
    cuerpo: "Hola Gerard, em dic {n}. Acabo de fer el diagnòstic de webprodev.eu amb el meu cas ({m}) i m'ha sortit «{p}». T'ho explico: " },
  { id: "resultado-curioso", titulo: "El curiós que vol números",
    cuerpo: "Hola Gerard, sóc {n}. He fet el diagnòstic de webprodev.eu amb el meu negoci ({m}) i surt «{p}». M'agradaria saber què implica això en números reals per a mi." },
  { id: "radiografia-pedir", titulo: "Vull veure el meu informe",
    cuerpo: "Hola Gerard, sóc {n}. M'he fet el diagnòstic ({p}) i vull comentar el que ha mesurat la radiografia de la meva web. Ho veiem?" },
  { id: "presupuesto-franco", titulo: "Parlem de diners sense rodeos",
    cuerpo: "Hola Gerard, sóc {n}, el meu cas és {m} i segons el diagnòstic sóc «{p}». Vull saber quant costaria arranjar-ho — amb els vostres preus públics me'n faig una idea, però prefereixo xifra tancada." },
  { id: "sin-web-arrancar", titulo: "Parteixo de zero",
    cuerpo: "Hola Gerard, sóc {n} i no tinc web (sector {m}). El diagnòstic ho ha deixat clar: «{p}». Vull començar per alguna cosa petita però ben feta. Per on?" },
  { id: "web-vieja-renovar", titulo: "La meva web s'ha quedat vella",
    cuerpo: "Hola Gerard, sóc {n}, tinc una web amb anys ({m}) i el diagnòstic ho confirma: «{p}». Estic entre renovar-la sencera o muntar-ne una de nova. M'orientes?" },
  { id: "motor-citas", titulo: "Vull cites sense trucades",
    cuerpo: "Hola Gerard, sóc {n}, de {m}. El diagnòstic confirma que perdo missatges fora d'horari. Com funcionaria allò de les cites automàtiques en el meu cas?" },
  { id: "esceptico-sano", titulo: "Escèptic, però escolto",
    cuerpo: "Hola Gerard, sóc {n} i seré honest: no me'n fio gaire d'això de les webs (sóc de {m}), però el diagnòstic m'ha tocat on fa mal («{p}»). Convenç-me amb fets, no amb promeses." },
  { id: "competencia-duele", titulo: "La meva competència m'avança",
    cuerpo: "Hola Gerard, sóc {n}, de {m}, i la meva competència directa està millor que jo a internet. El diagnòstic em treu «{p}». Com se'ls avança sense tornar-se boig?" },
  { id: "nosotros-dos", titulo: "Per comentar amb el meu soci/socia",
    cuerpo: "Hola Gerard, sóc {n} i t'escric de part d'un negoci de {m}. Hem fet el diagnòstic entre tots dos i ens surt «{p}», però volem parlar-ne abans de decidir. Quan et va bé una trucada curta?" },
  { id: "solo-precio", titulo: "Només vull el preu, sense reunió",
    cuerpo: "Hola Gerard, sóc {n}. Sense voltes: negoci de {m}, diagnòstic «{p}». Em passes pressupost orientatiu per aquí i les condicions per escrit?" },
  { id: "argelagues", titulo: "Me n'ha parlat un conegut",
    cuerpo: "Hola Gerard, sóc {n} i m'han parlat de tu un conegut. Sóc de {m} i al diagnòstic em surt «{p}». Tens una estona aquesta setmana?" },
];

/** El perfil dit «en plata» per interpolar en textos (Test.tsx consumeix l'ES equivalent). */
export const PERFIL_PLATA_CA: Record<string, string> = {
  invisible: "sóc invisible a internet",
  fugas: "la meva web té fuites",
  desaprovechada: "la web se'm queda curta",
  solido: "vaig bé però en vull més",
};
