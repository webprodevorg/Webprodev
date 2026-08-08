// ══ El test — banco de preguntas con bifurcaciones ════════════════════════
import { PREGUNTAS_CA, PERFILES_CA, MENSAJES_CA } from "./test.ca";
import { PREGUNTAS_EN, PERFILES_EN, MENSAJES_EN } from "./test.en";
import { PREGUNTAS_IT, PERFILES_IT, MENSAJES_IT } from "./test.it";
import { PREGUNTAS_DE, PERFILES_DE, MENSAJES_DE } from "./test.de";
import { PREGUNTAS_FR, PERFILES_FR, MENSAJES_FR } from "./test.fr";
import type { Lang } from "./i18n";

/** v3.22: el banco completo en el idioma de la ruta (×6). */
export function getPreguntas(lang: Lang = "es"): Record<string, Pregunta> {
  if (lang === "ca") return PREGUNTAS_CA;
  if (lang === "en") return PREGUNTAS_EN;
  if (lang === "it") return PREGUNTAS_IT;
  if (lang === "de") return PREGUNTAS_DE;
  if (lang === "fr") return PREGUNTAS_FR;
  return PREGUNTAS;
}
export function getPerfiles(lang: Lang = "es"): Record<string, Perfil> {
  if (lang === "ca") return PERFILES_CA;
  if (lang === "en") return PERFILES_EN;
  if (lang === "it") return PERFILES_IT;
  if (lang === "de") return PERFILES_DE;
  if (lang === "fr") return PERFILES_FR;
  return PERFILES;
}
export function getMensajes(lang: Lang = "es"): MensajeWA[] {
  if (lang === "ca") return MENSAJES_CA;
  if (lang === "en") return MENSAJES_EN;
  if (lang === "it") return MENSAJES_IT;
  if (lang === "de") return MENSAJES_DE;
  if (lang === "fr") return MENSAJES_FR;
  return MENSAJES;
}
// 20 preguntas en el pool; cada sesión recorre 7-9 según las ramas que toma
// (no es lo mismo tener web que no tenerla). Cada respuesta puede desviar el
// camino (`siguiente`) y deja una `marca` que personaliza el mensaje de
// WhatsApp final. Cero datos salen del navegador: todo se calcula aquí.

export type Opcion = {
  texto: string;
  puntos: number; // 0 (frena clientes) … 3 (hecho como debe)
  marca?: string; // etiqueta del dolor para el WhatsApp ("me preocupa la velocidad")
  siguiente?: string; // id de la pregunta a la que salta
};

export type Pregunta = {
  id: string;
  texto: string;
  sub?: string;
  opciones: Opcion[];
};

/** Orden por defecto cuando una opción no define salto.
    La rama (con/sin web) la decide la PREGUNTA DE DATOS (URL dada o no):
    ya no hace falta preguntar "¿tienes web?" — la propia URL lo dice. */
export const ORDEN = [
  "sector",
  "movil", "telefono", "carga", "actualiza", "contactos", "fuera_horario", "google_te",
  "preguntan_web", "ficha", "como_llegan",
  "competencia", "objetivo", "tiempo", "frena", "idiomas", "resenas", "urgencia", "inversion",
];

export const PREGUNTAS: Record<string, Pregunta> = {
  sector: {
    id: "sector",
    texto: "¿De qué va tu negocio?",
    sub: "Para ponerte ejemplos de tu mundo, no generales.",
    opciones: [
      { texto: "Tienda o comercio local", puntos: 0, marca: "tienda" },
      { texto: "Restaurante, bar u hostelería", puntos: 0, marca: "hostelería" },
      { texto: "Clínica, salud o bienestar", puntos: 0, marca: "clínica" },
      { texto: "Reformas, obra o servicios técnicos", puntos: 0, marca: "reformas" },
      { texto: "Despacho o servicios (asesoría, inmobiliaria…)", puntos: 0, marca: "servicios" },
      { texto: "Otra cosa", puntos: 0, marca: "negocio local" },
    ],
  },
  // (La antigua pregunta "web" ya no se usa: la URL del paso de datos decide la rama.)

  // ── Rama CON web ──
  movil: {
    id: "movil",
    texto: "Ábrete la web desde tu móvil ahora mismo. ¿Qué tal se ve?",
    sub: "La mayoría de tus clientes te mira desde el bolsillo, no desde un ordenador.",
    opciones: [
      { texto: "Perfecta: se lee y se usa sin esfuerzo", puntos: 3 },
      { texto: "Se apaña, pero hay que hacer zoom", puntos: 1, marca: "en móvil se ve regular" },
      { texto: "Mal: botones imposibles, letra enana", puntos: 0, marca: "en móvil se ve fatal" },
      { texto: "Pues no lo había mirado nunca", puntos: 1, marca: "nunca había mirado mi web en móvil" },
    ],
  },
  telefono: {
    id: "telefono",
    texto: "En esa misma vista de móvil: ¿puedes llamarte a ti mismo con UN toque?",
    opciones: [
      { texto: "Sí, toco el número y llama", puntos: 3 },
      { texto: "No: hay que memorizar y teclear", puntos: 0, marca: "mi teléfono no es clicable" },
      { texto: "Ni siquiera está el teléfono a la vista", puntos: 0, marca: "el teléfono está escondido" },
    ],
  },
  carga: {
    id: "carga",
    texto: "¿Cuánto tarda en abrir? Cuenta mentalmente: «mil uno, mil dos…»",
    opciones: [
      { texto: "Abre casi al instante", puntos: 3 },
      { texto: "Tres segundos o más, con paciencia", puntos: 0, marca: "mi web carga lenta" },
      { texto: "Ni idea — me lo tenéis que medir", puntos: 2, marca: "no sé si carga rápido" },
    ],
  },
  actualiza: {
    id: "actualiza",
    texto: "¿Cuándo fue la última vez que cambiaste algo de la web?",
    sub: "Un texto, una foto, un horario. Cualquier cosa.",
    opciones: [
      { texto: "Este mes", puntos: 3 },
      { texto: "Hace unos meses", puntos: 2 },
      { texto: "Hace más de un año", puntos: 0, marca: "la web lleva más de un año sin tocarse" },
      { texto: "Tendría que pedírselo a alguien y me da pereza el trámite", puntos: 1, marca: "cambiar algo de mi web es un trámite" },
    ],
  },
  contactos: {
    id: "contactos",
    texto: "Sé sincero: ¿cuánta gente te contacta a la semana POR la web?",
    opciones: [
      { texto: "Varios, semana sí semana también", puntos: 3 },
      { texto: "Alguno cae", puntos: 2 },
      { texto: "Casi ninguno, la verdad", puntos: 1, marca: "la web no me trae casi contactos" },
      { texto: "Ninguno. La web es un gasto, no una herramienta", puntos: 0, marca: "la web no me trae nadie" },
    ],
  },
  fuera_horario: {
    id: "fuera_horario",
    texto: "Son las 23:47 de un domingo y alguien te escribe preguntando precio. ¿Qué pasa?",
    opciones: [
      { texto: "Tiene respuesta al momento (sistema automático)", puntos: 3 },
      { texto: "Nada, hasta que abro el lunes — si es que recuerdo contestar", puntos: 1, marca: "los mensajes fuera de horario se enfrían" },
      { texto: "Ni siquiera sé si me escriben fuera de horario", puntos: 1, marca: "ni sé si me escriben de noche" },
    ],
  },
  google_te: {
    id: "google_te",
    texto: "Busca en Google «tu servicio + tu ciudad» como haría un cliente. ¿Sales?",
    opciones: [
      { texto: "Sí, entre los primeros", puntos: 3 },
      { texto: "Salgo, pero enterrado", puntos: 1, marca: "salgo enterrado en Google" },
      { texto: "No aparezco ni en la tercera página", puntos: 0, marca: "soy invisible en Google" },
      { texto: "Nunca lo he probado", puntos: 1, marca: "nunca me he buscado" },
    ],
  },

  // ── Rama SIN web ──
  ficha: {
    id: "ficha",
    texto: "Hablemos de tu ficha de Google: ¿está reclamada y cuidada?",
    sub: "Horarios reales, fotos tuyas, reseñas respondidas.",
    opciones: [
      { texto: "Sí, la cuido con mimo", puntos: 3 },
      { texto: "Existe, pero la tengo dejada", puntos: 1, marca: "la ficha de Google está abandonada" },
      { texto: "Ni siquiera sé si tengo", puntos: 0, marca: "no controlo mi ficha de Google" },
    ],
  },
  preguntan_web: {
    id: "preguntan_web",
    texto: "¿Alguna vez un cliente te ha preguntado «¿tenéis web?»",
    opciones: [
      { texto: "Sí, más de una vez", puntos: 0, marca: "los clientes me preguntan por la web y no tengo" },
      { texto: "Alguna vez", puntos: 1, marca: "alguna vez me han pedido web" },
      { texto: "Que yo recuerde, nunca", puntos: 2 },
    ],
  },
  como_llegan: {
    id: "como_llegan",
    texto: "Hoy por hoy, ¿cómo llegan tus clientes nuevos?",
    opciones: [
      { texto: "Boca a boca, casi todo", puntos: 2, marca: "vivo del boca a boca" },
      { texto: "Redes sociales", puntos: 2, marca: "vivo de Instagram/redes" },
      { texto: "Pasan por delante del local", puntos: 1, marca: "vivo del paso por la calle" },
      { texto: "Ya no llegan como antes, la verdad", puntos: 0, marca: "los clientes ya no llegan como antes" },
    ],
  },

  // ── Cierre común ──
  competencia: {
    id: "competencia",
    texto: "Mira la web de tu competencia más directa. ¿Está mejor que la tuya?",
    opciones: [
      { texto: "Sí, y me fastidia admitirlo", puntos: 0, marca: "mi competencia me adelanta en internet" },
      { texto: "No, estoy por delante", puntos: 3 },
      { texto: "Estamos igual de mal, con perdón de ambos", puntos: 1, marca: "mi sector entero está verde online" },
    ],
  },
  objetivo: {
    id: "objetivo",
    texto: "Si la web solo pudiera conseguirte UNA cosa, ¿cuál?",
    opciones: [
      { texto: "Que entren clientes por la puerta", puntos: 0, marca: "quiero más clientes en tienda" },
      { texto: "Citas sin descolgar el teléfono", puntos: 0, marca: "quiero citas sin llamadas" },
      { texto: "Más llamadas y WhatsApps de presupuesto", puntos: 0, marca: "quiero más presupuestos" },
      { texto: "Vender online directamente", puntos: 0, marca: "quiero vender online" },
      { texto: "Solo me piden «estar», no me fío mucho de esto", puntos: 1, marca: "soy escéptico con las webs" },
    ],
  },
  tiempo: {
    id: "tiempo",
    texto: "¿Cuánto tiempo REAL puedes dedicarle tú a la web cada semana?",
    opciones: [
      { texto: "Cero: que funcione sin mí", puntos: 0, marca: "no puedo dedicarle tiempo" },
      { texto: "Una horita para fotos o textos", puntos: 2 },
      { texto: "El que haga falta, me implico", puntos: 3 },
    ],
  },
  frena: {
    id: "frena",
    texto: "¿Qué te ha frenado hasta ahora?",
    opciones: [
      { texto: "El dinero y el miedo al sablazo", puntos: 0, marca: "me frena el precio" },
      { texto: "No sé por dónde se empieza", puntos: 0, marca: "no sé por dónde empezar" },
      { texto: "Ya me la liaron una vez", puntos: 0, marca: "me la liaron con una web una vez" },
      { texto: "Falta de tiempo, pura y dura", puntos: 0, marca: "me frena el tiempo" },
    ],
  },
  idiomas: {
    id: "idiomas",
    texto: "¿En qué idiomas te hablan tus clientes?",
    opciones: [
      { texto: "Castellano, básicamente", puntos: 2 },
      { texto: "Castellano y catalán, según quién", puntos: 3 },
      { texto: "De todo, con turistas incluidos", puntos: 3, marca: "necesito idiomas" },
    ],
  },
  resenas: {
    id: "resenas",
    texto: "¿Cómo andas de reseñas en Google?",
    opciones: [
      { texto: "Bien: más de 20 y buena nota", puntos: 3 },
      { texto: "Algunas, pero pocas", puntos: 2 },
      { texto: "Casi ninguna / ninguna", puntos: 1, marca: "no tengo reseñas" },
      { texto: "Tengo alguna mala sin contestar", puntos: 1, marca: "tengo reseñas malas sin contestar" },
    ],
  },
  urgencia: {
    id: "urgencia",
    texto: "¿Para cuándo lo quieres?",
    opciones: [
      { texto: "Para ayer: estoy perdiendo clientes", puntos: 0, marca: "lo necesito ya" },
      { texto: "Este trimestre está bien", puntos: 2 },
      { texto: "Estoy mirando, sin prisa", puntos: 3, marca: "estoy explorando sin prisa" },
    ],
  },
  inversion: {
    id: "inversion",
    texto: "Y una última, incómoda pero necesaria: ¿qué inversión te suena razonable?",
    sub: "Sin compromiso: para saber qué tiene sentido proponerte y qué no.",
    opciones: [
      { texto: "Lo mínimo posible, a ver qué pasa", puntos: 1, marca: "presupuesto mínimo" },
      { texto: "Entre 600€ y 1.500€ si lo veo claro", puntos: 2, marca: "rango 600-1.500€" },
      { texto: "Lo que cueste hacerlo bien", puntos: 3, marca: "quiero hacerlo bien" },
      { texto: "Prefiero una cuota mensual que un pago grande", puntos: 2, marca: "prefiero cuota mensual" },
    ],
  },
};

/* ── Perfiles de resultado ── */
export type Perfil = {
  id: string;
  titulo: string;
  em: string; // palabra serif del titular
  descripcion: string;
  consejos: string[];
  herramienta: { href: string; nombre: string; por: string } | null;
};

export const PERFILES: Record<string, Perfil> = {
  invisible: {
    id: "invisible",
    titulo: "Eres",
    em: "invisible.",
    descripcion:
      "Tu trabajo existe, pero en internet casi no hay rastro de él. Eso significa que cada cliente que te busca y no te encuentra acaba llamando a otro — y nadie te avisa de que ha pasado. La buena noticia: partir de cero es una ventaja, porque no hay nada que deshacer y el primer salto es el que más se nota.",
    consejos: [
      "Reclama HOY tu ficha de Google Business con horarios, fotos reales y reseñas: es gratis y es tu primer escaparate.",
      "No compres una web «de presencia»: cómprala para que traiga llamadas. La diferencia está en el teléfono clicable, la velocidad y que proponga algo.",
      "Empieza pequeño pero bien: una landing honesta con tu dirección, servicios y WhatsApp rinde más que una web grande abandonada.",
    ],
    herramienta: { href: "/presupuesto", nombre: "la calculadora", por: "para ver qué costaría empezar, sin compromiso" },
  },
  fugas: {
    id: "fugas",
    titulo: "Tu web tiene",
    em: "fugas.",
    descripcion:
      "Tienes web — eso es medio camino — pero por sus respuestas se escapan clientes por agujeros concretos: gente que no consigue llamarte, que se cansa de esperar a que cargue o que no encuentra cómo pedirte nada. Son fugas silenciosas: nadie te dice «casi te llamo».",
    consejos: [
      "Haz clicable tu teléfono y tu WhatsApp desde el móvil. Es la reparación de 10 minutos con más retorno que existe.",
      "Mide tu velocidad real con la radiografía de abajo: si cargas en más de 3 segundos, ahí va una parte de tus visitas.",
      "Actualiza algo esta semana — cualquier cosa visible. Una web viva se nota; una congelada en 2021 también.",
    ],
    herramienta: { href: "/analiza", nombre: "la radiografía", por: "para ver las fugas medidas con datos, una a una" },
  },
  desaprovechada: {
    id: "desaprovechada",
    titulo: "Funciona… pero",
    em: "se queda corta.",
    descripcion:
      "Tu web está presentable y hace su papel de tarjeta de visita. El problema es que se duerme cuando tú duermes: los mensajes de fuera de horario se enfrían, no propone citas, y deja en la mesa a la gente que decide a las 23:47. No necesita rehacerse: necesita un motor dentro.",
    consejos: [
      "Pon citas o reservas online si tu negocio vive de agenda: la gente pide cita cuando le duele, no cuando tú abres.",
      "Un sistema que conteste las dudas repetidas por la noche (horarios, precios, disponibilidad) convierte ganas en agenda.",
      "Refuerza lo que ya te funciona antes de tocar nada más: reseñas activas y ficha de Google al día son multiplicadores gratis.",
    ],
    herramienta: { href: "/#motor", nombre: "Aurora", por: "para ver en directo cómo atendería tu web a las 23:47" },
  },
  solido: {
    id: "solido",
    titulo: "Juegas en",
    em: "otra liga.",
    descripcion:
      "Tus respuestas son las de un negocio cuidado: web al día, contacto claro, presencia decente. La pregunta para ti ya no es «¿funciona?» sino «¿cuánto más puede dar?». El siguiente nivel no es marketing de humo: es GEO (que las IA te entiendan y te recomienden) y sistemas que trabajen mientras tú no.",
    consejos: [
      "Comprueba tu puntuación GEO con la radiografía: es el terreno donde casi nadie de tu zona está trabajando aún.",
      "Estructura tus datos para máquinas (qué eres, dónde estás, cuándo abres): es lo que hace que ChatGPT y Google te nombren con seguridad.",
      "Documenta lo que funciona (reseñas, casos reales) — eso es lo que las IA citan cuando te recomiendan.",
    ],
    herramienta: { href: "/analiza", nombre: "la radiografía", por: "para medir tu nota real y confirmar que estás arriba" },
  },
};

/* ── Mensajes predeterminados de WhatsApp (pool de 12) ─────────────────── */
// {d} = dominio/caso, {m} = marcas personales del test, {p} = perfil en plata.
// Gerard solo tiene que tocar "enviar": el mensaje llega con contexto, y él
// responde como quiere. Redactados en su voz: cortos, sin teatro, con fecha.
export type MensajeWA = { id: string; titulo: string; cuerpo: string };

export const MENSAJES: MensajeWA[] = [
  { id: "resultado-directo", titulo: "Directo, como si me conocieras",
    cuerpo: "Hola Gerard, me llamo {n}. Acabo de hacer el diagnóstico de webprodev.eu con mi caso ({m}) y me ha salido «{p}». Te cuento: " },
  { id: "resultado-curioso", titulo: "El curioso que quiere números",
    cuerpo: "Hola Gerard, soy {n}. He hecho el diagnóstico de webprodev.eu con mi negocio ({m}) y sale «{p}». Me gustaría saber qué implica eso en números reales para mí." },
  { id: "radiografia-pedir", titulo: "Quiero ver mi informe",
    cuerpo: "Hola Gerard, soy {n}. Me he hecho el diagnóstico ({p}) y quiero comentar lo que ha medido la radiografía de mi web. ¿Lo vemos?" },
  { id: "presupuesto-franco", titulo: "Hablemos de dinero sin rodeos",
    cuerpo: "Hola Gerard, soy {n}, mi caso es {m} y según el diagnóstico soy «{p}». Quiero saber qué costaría arreglarlo — con vuestros precios públicos me hago una idea, pero prefiero cifra cerrada." },
  { id: "sin-web-arrancar", titulo: "Parto de cero",
    cuerpo: "Hola Gerard, soy {n} y no tengo web (sector {m}). El diagnóstico lo ha dejado claro: «{p}». Quiero empezar por algo pequeño pero bien hecho. ¿Por dónde?" },
  { id: "web-vieja-renovar", titulo: "Mi web se ha quedado vieja",
    cuerpo: "Hola Gerard, soy {n}, tengo una web con años ({m}) y el diagnóstico lo confirma: «{p}». Estoy entre renovarla entera o montar una nueva. ¿Me orientas?" },
  { id: "motor-citas", titulo: "Quiero citas sin llamadas",
    cuerpo: "Hola Gerard, soy {n}, de {m}. El diagnóstico confirma que pierdo mensajes fuera de horario. ¿Cómo funcionaría lo de las citas automáticas en mi caso?" },
  { id: "esceptico-sano", titulo: "Escéptico, pero escucho",
    cuerpo: "Hola Gerard, soy {n} y seré honesto: no me fío mucho de esto de las webs (soy de {m}), pero el diagnóstico me ha tocado donde duele («{p}»). Convénceme con hechos, no con promesas." },
  { id: "competencia-duele", titulo: "Mi competencia me adelanta",
    cuerpo: "Hola Gerard, soy {n}, de {m}, y mi competencia directa está mejor que yo en internet. El diagnóstico me saca «{p}». ¿Cómo se les adelanta sin volverse loco?" },
  { id: "nosotros-dos", titulo: "Para comentar con mi socio/a",
    cuerpo: "Hola Gerard, soy {n} y te escribo de parte de un negocio de {m}. Hemos hecho el diagnóstico entre los dos y nos sale «{p}», pero queremos hablarlo antes de decidir. ¿Cuándo te va bien una llamada corta?" },
  { id: "solo-precio", titulo: "Solo quiero el precio, sin reunión",
    cuerpo: "Hola Gerard, soy {n}. Sin vueltas: negocio de {m}, diagnóstico «{p}». ¿Me mandas presupuesto orientativo por aquí y las condiciones por escrito?" },
  { id: "argelagues", titulo: "Me lo contó un conocido",
    cuerpo: "Hola Gerard, soy {n} y me han hablado de ti un conocido. Soy de {m} y en el diagnóstico me sale «{p}». ¿Tienes un rato esta semana?" },
];

/* ── Motor del test: siguiente pregunta, puntuación y perfil ── */
export type EstadoTest = {
  nombre: string; // quién responde (personaliza el informe y los WhatsApps)
  webUrl: string; // la web dada en el paso de datos ("" = no tiene / no la dice)
  conWeb: boolean; // = !!webUrl válida
  ruta: string[]; // ids de preguntas YA respondidas (en orden)
  marcas: string[]; // dolores detectados
  puntos: number[]; // alineado con `ruta`
  sectorMarca: string;
  /** v3.59 (Gerard): respuestas libres «otra cosa, te lo cuento». Puntúan 1
      (ni bien ni mal: no sabemos) y sus palabras viajan al WhatsApp final y
      al contexto de Aurora — como cita del cliente, nunca como medida. */
  libre: { q: string; texto: string }[];
};

export const ESTADO_INICIAL: EstadoTest = {
  nombre: "", webUrl: "", conWeb: false,
  ruta: [], marcas: [], puntos: [], sectorMarca: "negocio local",
  libre: [],
};

const RAMA_CON_WEB = ["movil", "telefono", "carga", "actualiza", "contactos", "fuera_horario", "google_te"];
const RAMA_SIN_WEB = ["preguntan_web", "ficha", "como_llegan"];

export function siguienteId(est: EstadoTest, actual: string, opcion: Opcion): string | null {
  if (opcion.siguiente) return opcion.siguiente;
  const i = ORDEN.indexOf(actual);
  for (let j = i + 1; j < ORDEN.length; j++) {
    const cand = ORDEN[j];
    if (RAMA_CON_WEB.includes(cand) && !est.conWeb) continue;
    if (RAMA_SIN_WEB.includes(cand) && est.conWeb) continue;
    return cand;
  }
  return null; // fin del test
}

export function resumenPerfil(est: EstadoTest, lang: Lang = "es"): { perfil: Perfil; nota: number } {
  const perfiles = getPerfiles(lang);
  const total = est.puntos.reduce((a, b) => a + b, 0);
  const nota = Math.min(100, Math.round((total / (est.puntos.length * 3)) * 100));
  let id = "solido";
  if (!est.conWeb) id = "invisible";
  else {
    // "nadie contacta por la web" es fuga segura aunque el resto vaya bien
    const idxContactos = est.ruta.indexOf("contactos");
    const ceroContactos = idxContactos >= 0 && est.puntos[idxContactos] === 0;
    if (ceroContactos || nota < 50) id = "fugas";
    else if (nota < 85) id = "desaprovechada";
  }
  return { perfil: perfiles[id], nota };
}
