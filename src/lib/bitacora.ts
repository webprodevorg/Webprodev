// La bitácora — piezas para dueños de negocio, no para programadores.
// Sin humo, sin palabrotas de gurú, siempre con algo accionable al final.
//
// AUTOPUBLICACIÓN: cada artículo tiene `fechaISO`. Hasta que llega esa fecha
// (09:00 Europe/Madrid) el artículo NO aparece ni en la portada de la sección,
// ni en su URL, ni en el sitemap, ni en el RSS. Las páginas se regeneran con
// ISR (revalidate diario en bitacora/[slug]), así que el martes que toca,
// el artículo "se publica solo" sin tocar nada. Calendario: un martes cada
// semana durante el otoño de 2026 — cadencia constante, que es lo que los
// buscadores premian.
import { BITACORA_CA } from "./bitacora.ca";
import { BITACORA_EN } from "./bitacora.en";
import { BITACORA_IT } from "./bitacora.it";
import { BITACORA_DE } from "./bitacora.de";
import { BITACORA_FR } from "./bitacora.fr";
import type { Lang } from "./i18n";

export type Bloque =
  | { tipo: "p" | "h" | "cita"; texto: string }
  | { tipo: "cta"; href: string; texto: string; boton: string }
  /* v3.47 (Gerard): la bitácora deja de ser un libro — componentes
     editoriales variados, con el mismo tono y la estética de la casa.
     Todo lo que se pinta sigue siendo HTML con texto real (Google lo lee
     igual; el humano lo absorbe de un vistazo). */
  | { tipo: "stats"; titulo?: string; items: { n: string; l: string }[]; pie?: string }
  | { tipo: "barras"; titulo?: string; items: { l: string; v: number; n?: string; mio?: boolean }[]; pie?: string }
  | { tipo: "callout"; titulo?: string; texto: string }
  | { tipo: "check"; titulo?: string; items: { ok: boolean; fuerte: string; resto?: string }[] }
  | { tipo: "pasos"; titulo?: string; items: { fuerte: string; resto?: string }[] };

export type Articulo = {
  slug: string;
  titulo: string;
  categoria: string;
  minutos: number;
  fecha: string; // texto humano mostrado ("ago 2026")
  fechaISO: string; // "2026-08-11" — día de autopublicación
  portada?: string; // si falta, se dibuja portada editorial por categoría
  intro: string;
  bloques: Bloque[];
};

const DIA_MS = 86400000;

/** Instant exacte de publicación (martes 09:00 Europe/Madrid). */
export function publicacionTs(a: Articulo): number {
  return Date.parse(`${a.fechaISO}T09:00:00+02:00`);
}

/** Publicado si hoy (Europe/Madrid) ya pasó la fechaISO. */
export function estaPublicado(a: Articulo, ahora = Date.now()): boolean {
  return ahora >= publicacionTs(a);
}

/* v3.34 (Gerard): las ventanas de expectación de la bitácora.
   · 2 días antes de publicar aparece la CUENTA ATRÁS viva.
   · 1 día antes se DESVELA el tema (título + categoría); antes de ese
     momento la portada de la sección solo anuncia la fecha y la categoría,
     el título queda guardado (sorpresa de verdad, no spoiler).
   Nota técnica, honesta: la web es estática, así que el texto vive en el
   paquete de la página; no prometemos secreto de estado — prometemos que
   la portada no lo chiva hasta su día. */
export const CUENTA_ATRAS_MS = 2 * DIA_MS; // desde -48 h hasta publicar
export const DESVELO_MS = 1 * DIA_MS; // desde -24 h hasta publicar

/** ¿Está la pieza dentro de la ventana de cuenta atrás (2 días)? */
export function enCuentaAtras(a: Articulo, ahora: number): boolean {
  const p = publicacionTs(a);
  return ahora >= p - CUENTA_ATRAS_MS && ahora < p;
}

/** ¿Ya se puede enseñar el tema (1 día antes)? */
export function temaDesvelado(a: Articulo, ahora: number): boolean {
  const p = publicacionTs(a);
  return ahora >= p - DESVELO_MS && ahora < p;
}

/** v3.22: la bitácora íntegra en los 6 idiomas (mismos 16 artículos, mismos slugs). */
export function getBitacora(lang: Lang = "es"): Articulo[] {
  switch (lang) {
    case "ca": return BITACORA_CA;
    case "en": return BITACORA_EN;
    case "it": return BITACORA_IT;
    case "de": return BITACORA_DE;
    case "fr": return BITACORA_FR;
    default:  return BITACORA;
  }
}

export function articulosPublicados(ahora = Date.now(), lang: Lang = "es"): Articulo[] {
  return getBitacora(lang).filter((a) => estaPublicado(a, ahora));
}

/** Próximos artículos programados (transparencia: el plan es público). */
export function articulosProgramados(ahora = Date.now(), lang: Lang = "es"): Articulo[] {
  return getBitacora(lang).filter((a) => !estaPublicado(a, ahora)).sort((x, y) =>
    x.fechaISO.localeCompare(y.fechaISO),
  );
}

export const BITACORA: Articulo[] = [
  // ══ Publicadas (julio 2026) ══════════════════════════════════════════════
  {
    slug: "por-que-tarda-cuatro-segundos",
    titulo: "Por qué tu web tarda cuatro segundos (y qué hago yo distinto)",
    categoria: "Ingeniería",
    minutos: 5,
    fecha: "jul 2026",
    fechaISO: "2026-07-07",
    portada: "/img/bitacora-velocidad.jpg",
    intro: "La mayoría de webs de negocios locales cargan como una carreta. No es mala suerte: es cómo están construidas.",
    bloques: [
      { tipo: "p", texto: "Abre la web de cualquier negocio de tu ciudad con el móvil y cuenta: uno, dos, tres… Si pasas de dos segundos y medio, la mitad de la gente ya no está mirando. Y la mayoría de webs locales tardan cuatro o más. No es maldición, son causas muy concretas — y todas tienen arreglo." },
      { tipo: "stats", titulo: "la paciencia del que te busca, medida", items: [
        { n: "2,5 s", l: "el listón de paciencia" },
        { n: "50 %", l: "se va si tardas más" },
        { n: "4 s+", l: "lo que tarda la mayoría" },
        { n: "< 2,5 s", l: "el listón del taller" },
      ]},
      { tipo: "h", texto: "Las tres causas de siempre" },
      { tipo: "check", items: [
        { ok: false, fuerte: "Hosting compartido barato", resto: "tu web convive con miles de páginas en el mismo ordenador y sufre los atascos de todos tus vecinos." },
        { ok: false, fuerte: "Constructores visuales", resto: "cargan el mundo entero aunque la página solo enseñe dos frases — megas de código para mostrar un horario." },
        { ok: false, fuerte: "Fotos tal como salen del móvil", resto: "pesadas como piedras, sin redimensionar ni comprimir." },
      ]},
      { tipo: "h", texto: "Lo que hago yo en su lugar" },
      { tipo: "pasos", items: [
        { fuerte: "Construir a mano", resto: "solo con lo que la página necesita — nada de arrastrar el constructor entero." },
        { fuerte: "Pre-renderizar", resto: "el servidor no piensa en cada visita: la página ya existe y viaja desde el punto de la red más cercano al visitante." },
        { fuerte: "Imágenes al tamaño exacto", resto: "cada pantalla recibe solo lo que puede enseñar." },
        { fuerte: "Interacción al mínimo necesario", resto: "que la experiencia sea viva sin pagarla en segundos." },
      ]},
      { tipo: "cita", texto: "La velocidad no es estética. Es respeto por el tiempo del que te busca — y el primer factor por el que Google decide si te enseña o te entierra." },
      { tipo: "cta", href: "/test", texto: "¿Quieres saber cuánto tarda exactamente tu web, medido con el medidor de Google?", boton: "Pasársela la radiografía — gratis ↗" },
    ],
  },
  {
    slug: "la-maquina-que-contesta-a-las-23-47",
    titulo: "La máquina que contesta a las 23:47 (IA sin humo)",
    categoria: "IA aplicada",
    minutos: 5,
    fecha: "jul 2026",
    fechaISO: "2026-07-14",
    portada: "/img/bitacora-aurora.jpg",
    intro: "Lo que una centralita con IA hace de verdad por un negocio local — y lo que jamás debería hacer.",
    bloques: [
      { tipo: "p", texto: "Son las 23:47 de un domingo. Alguien tiene un dolor de muelas, unas gafas rotas o una duda sobre tu precio. Tu negocio duerme; tu competencia también. La diferencia es qué pasa con ese mensaje: se enfría hasta el lunes (y a lo mejor se pierde) o recibe respuesta en el momento." },
      { tipo: "h", texto: "Lo que sí hace" },
      { tipo: "check", items: [
        { ok: true, fuerte: "Contesta con TU información", resto: "horarios, precios y servicios reales — los que tú has dado, no los genéricos de internet." },
        { ok: true, fuerte: "Propone citas dentro de tu agenda", resto: "sin tocarte el descanso ni inventarse huecos." },
        { ok: true, fuerte: "Responde en castellano, catalán o inglés", resto: "según quién escriba — la vecina y el turista, bien atendidos los dos." },
        { ok: true, fuerte: "Te deja el resumen en WhatsApp", resto: "por la mañana miras una lista, no peleas con un buzón." },
      ]},
      { tipo: "p", texto: "Las dudas repetidas —sí abrís los sábados, dónde aparco, cuánto cuesta una limpieza— son una parte enorme de los mensajes de cualquier negocio local. Que una máquina las resuelva al momento no es ciencia ficción: es el caso de uso más aburrido y más rentable de la IA actual." },
      { tipo: "h", texto: "Lo que jamás debería hacer" },
      { tipo: "callout", titulo: "Inventar.", texto: "Un sistema serio contesta con tus datos o deriva a un humano. La IA que se inventa horarios, precios o promesas no es una empleada: es un problema con sueldo." },
      { tipo: "pasos", titulo: "las reglas del taller", items: [
        { fuerte: "Responde solo lo que tú has confirmado", resto: "tu catálogo real, ni uno más ni uno menos." },
        { fuerte: "Marca cuándo algo se escapa de su terreno", resto: "en vez de disimular o improvisar." },
        { fuerte: "Te pasa el testigo", resto: "y tú decides. Sin teatro de «inteligencia artificial revolucionaria»: una empleada nocturna que hace bien tres cosas y no toca las demás." },
      ]},
      { tipo: "cta", href: "/#motor", texto: "En esta misma página puedes hablar con Aurora, la versión del taller. Pregúntale lo que le preguntaría un cliente tuyo.", boton: "Probar a Aurora ↗" },
    ],
  },
  {
    slug: "cuando-quien-recomienda-tu-negocio-ya-no-es-google",
    titulo: "Cuando quien recomienda tu negocio ya no es Google",
    categoria: "Posicionamiento",
    minutos: 6,
    fecha: "jul 2026",
    fechaISO: "2026-07-21",
    portada: "/img/bitacora-geo.avif",
    intro: "Cada vez más gente no busca: pregunta. Y quien responde es un asistente con IA. GEO es aprender a ser la respuesta.",
    bloques: [
      { tipo: "p", texto: "Durante veinte años, «estar en internet» significaba salir en Google. Eso sigue contando, pero hay un giro silencioso: cada vez más gente no teclea «óptica Torroella» en un buscador — se lo pregunta a un asistente con IA. Y el asistente no enseña diez enlaces: recomienda uno o dos." },
      { tipo: "h", texto: "Qué mira una IA para recomendarte" },
      { tipo: "cita", texto: "No lee tu web como una persona: la digiere como datos. A esto se le ha dado en llamar GEO — optimizar para que te entiendan las máquinas que aconsejan a las personas." },
      { tipo: "check", items: [
        { ok: true, fuerte: "Datos inequívocos", resto: "qué eres, dónde estás, qué haces, cuándo abres — estructurados para máquinas, no escondidos en un PDF o una foto." },
        { ok: true, fuerte: "Identidad consistente", resto: "el mismo negocio con los mismos datos en toda la red, sin contradicciones." },
        { ok: true, fuerte: "Contenido claro", resto: "escrito para entenderse — nada de párrafos de relleno para «posicionar»." },
      ]},
      { tipo: "callout", titulo: "Aquí el tamaño importa menos que la claridad.", texto: "Una óptica pequeña con datos limpios y dirección verificable puede ser la recomendación de su comarca antes que una cadena con web confusa. Es la mejor noticia que ha recibido el negocio local en años." },
      { tipo: "cita", texto: "SEO era que Google te encontrara. GEO es que una IA te entienda, confíe y te nombre. Se hace igual que casi todo en este taller: con orden, datos reales y cero trucos." },
      { tipo: "pasos", titulo: "lo que cada web del taller lleva por defecto", items: [
        { fuerte: "Datos estructurados", resto: "tu ficha técnica legible para Google y para cualquier asistente." },
        { fuerte: "Identidad local clara", resto: "qué eres y dónde estás, dicho en el lenguaje que las máquinas verifican." },
        { fuerte: "Velocidad medida", resto: "una web que los rastreadores agradecen y las personas no abandonan." },
      ]},
      { tipo: "p", texto: "No es un extra de marketing: es que tu negocio sea legible para quien recomienda, sea humano o máquina." },
      { tipo: "cta", href: "/test", texto: "La radiografía mide también esto: si una IA puede entender qué es tu negocio y recomendarlo.", boton: "Ver mi informe ↗" },
    ],
  },

  // ══ Autoprogramadas — un martes por semana, otoño 2026 ═══════════════════
  {
    slug: "cuanto-cuesta-una-pagina-web-en-2026",
    titulo: "Cuánto cuesta una página web en 2026 (precios reales, sin letra pequeña)",
    categoria: "Dinero",
    minutos: 6,
    fecha: "ago 2026",
    fechaISO: "2026-07-28",
    intro: "La pregunta más buscada — y la peor contestada — de internet español. Aquí van los números con nombre y apellido.",
    bloques: [
      { tipo: "p", texto: "Pregunta en Google «cuánto cuesta una página web» y encontrarás catorce artículos que dicen «depende» y ninguna cifra. Como yo también cobro por webs, te voy a dar los números dos veces: los del mercado y los míos. Si los míos no te convencen, al menos sales sabiendo qué es caro y qué no." },
      { tipo: "stats", titulo: "lo que cobra el mercado en España, 2026 — guías de precios públicas", items: [
        { n: "300–800€", l: "landing sencilla" },
        { n: "800–3.500€", l: "web corporativa" },
        { n: "1.500€ +", l: "tienda online" },
        { n: "3.000–15.000€", l: "IA a medida" },
      ], pie: "En Barcelona, las agencias se mueven en la parte alta de cada horquilla. Y el mantenimiento suele ser otra factura aparte: 30–100€ al mes, cuando existe." },
      { tipo: "barras", titulo: "mercado vs taller — mismos servicios, y los precios del taller publicados en esta misma web", items: [
        { l: "landing · mercado", v: 0.23, n: "300–800€" },
        { l: "landing · taller", v: 0.17, n: "desde 600€", mio: true },
        { l: "web con funciones · mercado", v: 1, n: "800–3.500€" },
        { l: "web con funciones · taller", v: 0.34, n: "1.200€", mio: true },
        { l: "IA a medida · mercado", v: 0.86, n: "desde 3.000€" },
        { l: "IA a medida · taller", v: 0.71, n: "desde 2.500€", mio: true },
        { l: "mantenimiento · mercado", v: 0.1, n: "30–100€/mes" },
        { l: "mantenimiento · taller", v: 0.1, n: "100€/mes", mio: true },
      ]},
      { tipo: "callout", titulo: "Precio cerrado, por escrito, antes de empezar.", texto: "Precio cerrado por escrito antes de empezar, sin sorpresas. Estoy en la parte baja del mercado no por calidad sino por costes: no hay agencia, ni comerciales, ni oficina con futbolín que pagar entre todos. Y el mantenimiento incluye hosting, seguridad y soporte por WhatsApp." },
      { tipo: "cita", texto: "Desconfía de quien no publica sus precios: la mayoría de las veces significa que el precio depende de cuánto cree que puedes pagar." },
      { tipo: "check", titulo: "qué encarece un presupuesto de verdad — y qué no debería", items: [
        { ok: true, fuerte: "Muchas páginas distintas", resto: "no es lo mismo una que quince." },
        { ok: true, fuerte: "Funciones a medida", resto: "reservas, tienda, área de cliente." },
        { ok: true, fuerte: "Idiomas", resto: "cada uno multiplica textos, SEO y mantenimiento." },
        { ok: false, fuerte: "«El SEO»", resto: "títulos correctos, velocidad y datos estructurados deberían venir incluidos en cualquier web seria — no vendidos como extra." },
      ]},
      { tipo: "cta", href: "/presupuesto", texto: "He montado una calculadora que trabaja con estos precios congelados: en un minuto te da una horquilla honesta para tu caso.", boton: "Calcular mi horquilla ↗" },
    ],
  },
  {
    slug: "mi-negocio-no-tiene-web",
    titulo: "Mi negocio no tiene web: esto es lo que pierde cada mes",
    categoria: "Negocio",
    minutos: 5,
    fecha: "ago 2026",
    fechaISO: "2026-08-04",
    intro: "No una charla de marketing: una cuenta de la vieja con lo que pasa cuando alguien te busca y no te encuentra.",
    bloques: [
      { tipo: "p", texto: "Si tu negocio va bien sin web, te diré algo incómodo: precisamente por eso es difícil ver lo que estás perdiendo. Nadie te llama para decirte «hoy he buscado tu servicio y he terminado en tu competencia». La pérdida es invisible, silenciosa y diaria." },
      { tipo: "h", texto: "Lo que hace un cliente antes de llamarte" },
      { tipo: "pasos", items: [
        { fuerte: "Busca tu nombre en Google", resto: "hoy casi nadie entra por la puerta de frío." },
        { fuerte: "Mira horarios, fotos y reseñas", resto: "la promesa que haces antes de hablar." },
        { fuerte: "Te compara con dos o tres más", resto: "siempre hay banquillo." },
        { fuerte: "Decide", resto: "sin haberte oído ni una palabra todavía." },
      ]},
      { tipo: "callout", titulo: "Si en ese camino no hay web — o hay una que da vergüenza", texto: "…el mensaje que recibe es «este negocio no se cuida», aunque tu trabajo sea impecable. La web actual no es un folleto: es el escaparate donde se toma la decisión." },
      { tipo: "h", texto: "«Pero es que el boca a boca…»" },
      { tipo: "p", texto: "El boca a boca sigue funcionando — lo que ha cambiado es lo que hace la gente con la recomendación. Antes llamaban directamente; ahora escriben tu nombre en el buscador. Si ahí no aparece nada sólido, la recomendación de tu mejor cliente compite en igualdad de condiciones con el anuncio de tu competidor. El boca a boca necesita un sitio donde aterrizar." },
      { tipo: "cita", texto: "No tener web no cuesta dinero una vez: cuesta un poquito cada día, sin que llegue ninguna factura que lo haga visible." },
      { tipo: "p", texto: "¿Cuánto pierdes? No hay cifra honesta universal: depende de tu sector y tu ciudad. Lo que sí puedes medir hoy, gratis, es tu situación real:" },
      { tipo: "check", titulo: "tu autodiagnóstico en tres movimientos", items: [
        { ok: true, fuerte: "Busca tu servicio + tu pueblo", resto: "exactamente como lo haría un cliente con prisa." },
        { ok: true, fuerte: "Cuenta en qué posición sales", resto: "si es que sales." },
        { ok: true, fuerte: "Mírate como un desconocido", resto: "horarios y teléfono a la vista, o toca buscarlos." },
      ]},
      { tipo: "cta", href: "/test", texto: "El test del taller hace exactamente esa cuenta contigo en 90 segundos — con web o sin ella.", boton: "Hacer el test ↗" },
    ],
  },
  {
    slug: "tu-web-no-trae-clientes-siete-motivos",
    titulo: "Tu web no te trae clientes: los siete motivos de siempre",
    categoria: "Negocio",
    minutos: 6,
    fecha: "ago 2026",
    fechaISO: "2026-08-11",
    intro: "Tener web y que no sirva es casi peor que no tenerla: pagas dominio, hosting y decepción. Estos son los fallos que me encuentro una y otra vez.",
    bloques: [
      { tipo: "p", texto: "Una web puede estar «bien hecha» y aun así no traer ni un cliente. Después de auditar webs de negocios locales, los motivos se repiten tanto que se pueden contar con los dedos. Aquí van, del más común al menos." },
      { tipo: "check", titulo: "los siete motivos, del más común al menos", items: [
        { ok: false, fuerte: "No se entiende qué haces en tres segundos", resto: "si al abrir tu web alguien tiene que pensar si le sirves, ya está comparando con el siguiente." },
        { ok: false, fuerte: "El teléfono no se puede tocar para llamar", resto: "suena absurdo y es epidemia." },
        { ok: false, fuerte: "Tarda más de tres segundos en abrir", resto: "desde un móvil con datos, que es como entra tu cliente." },
        { ok: false, fuerte: "No hay ni una llamada a la acción clara", resto: "«pide cita», «pide presupuesto»: la web informa, pero nunca propone nada." },
        { ok: false, fuerte: "Textos escritos para la empresa", resto: "«somos líderes en soluciones» en lugar de «te arreglo la caldera hoy»." },
        { ok: false, fuerte: "Google no sabe dónde estás ni qué eres", resto: "sin datos estructurados ni SEO local, eres invisible en tu propia ciudad." },
        { ok: false, fuerte: "La web lleva muerta años", resto: "un «última noticia: 2019» espanta más que atrae: si no cuidan su web, ¿cuidarán mi pedido?" },
      ]},
      { tipo: "cita", texto: "Una web que no propone nada es como un dependiente que te mira y no te habla. Está, pero no vende." },
      { tipo: "h", texto: "Cómo saber cuáles te tocan a ti" },
      { tipo: "pasos", items: [
        { fuerte: "Los que ves con los ojos", resto: "motivos 1, 2 y 4 — abre tu web desde el móvil y sé tu propio cliente, sin piedad." },
        { fuerte: "Los que piden medidor", resto: "motivos 3 y 6 — aquí sirve la herramienta oficial de Google." },
        { fuerte: "La versión automática", resto: "la radiografía del taller mide precisamente estos siete puntos… y te los ordena por gravedad." },
      ]},
      { tipo: "cta", href: "/test", texto: "Gratis y sin registro: pega tu dirección y recibe el informe con los siete puntos medidos.", boton: "Radiografiar mi web ↗" },
    ],
  },
  {
    slug: "la-ficha-de-google-no-es-tu-web",
    titulo: "«Ya estoy en Google Maps»: por qué la ficha no es una web",
    categoria: "Posicionamiento",
    minutos: 4,
    fecha: "sep 2026",
    fechaISO: "2026-08-18",
    intro: "La ficha de Google es gratis y útil — pero es terreno alquilado. Esto es lo que puede y lo que no puede hacer por ti.",
    bloques: [
      { tipo: "p", texto: "La ficha de Google Business es probablemente lo más rentable que tiene un negocio local por euro invertido (cero euros). Si no la tienes reclamada, deja esta lectura aquí mismo y hazlo hoy. Pero hay un error muy extendido: creer que con la ficha ya está todo el trabajo hecho." },
      { tipo: "h", texto: "Lo que la ficha hace bien" },
      { tipo: "p", texto: "Te pone en el mapa — literalmente. Horarios, fotos, reseñas, llamadas con un toque. Para búsquedas de «cerca de mí» es insustituible. Y las reseñas que acumulas ahí son tu reputación pública: cuídalas y respóndelas todas." },
      { tipo: "h", texto: "Lo que no puede hacer" },
      { tipo: "p", texto: "No cuenta tu historia, no explica tus servicios con detalle, no propone citas por sí misma, no posiciona por los servicios que ofreces (solo por tu categoría y tu nombre) y, sobre todo, no es tuya: Google cambia las reglas cuando quiere y la ficha vive en su casa. En el momento en que alguien quiere saber más — comparar precios, ver trabajos, entender el proceso — la ficha se queda corta y el cliente salta… a la web del siguiente." },
      { tipo: "cita", texto: "La ficha de Google es tu señal luminosa en la calle. La web es tu local. Una señal sin local detrás no cierra ventas." },
      { tipo: "p", texto: "La combinación que funciona: ficha cuidada (reseñas activas, fotos reales, horarios exactos) + web propia a donde la ficha apunta. Una alimenta a la otra: la ficha trae al cliente con intención caliente y la web acaba de convencerlo. Cada una sola hace medio trabajo." },
      { tipo: "cta", href: "/test", texto: "El test incluye precisamente esta pregunta: ¿dónde aterriza tu cliente cuando decide que quiere saber más?", boton: "Comprobar mi caso ↗" },
    ],
  },
  {
    slug: "como-te-encuentran-en-google-tu-ciudad",
    titulo: "Cómo te encuentran en Google en tu ciudad (SEO local para negocios, en plata)",
    categoria: "Posicionamiento",
    minutos: 6,
    fecha: "sep 2026",
    fechaISO: "2026-08-25",
    intro: "El SEO local no es brujería ni un contrato de 600€/mes. Es una lista de deberes concretos — aquí está, completa.",
    bloques: [
      { tipo: "p", texto: "«SEO» suena a humo caro porque durante años se vendió así: informes mensuales incomprensibles para justificar facturas. La realidad es más aburrida y más amable: para un negocio local, posicionar es hacer bien una lista de deberes concretos. No garantiza el primer puesto — nadie honesto garantiza posiciones — pero te pone en el partido." },
      { tipo: "h", texto: "La lista de deberes (de verdad)" },
      { tipo: "p", texto: "Uno: ficha de Google reclamada, completa y con reseñas respondidas. Dos: tu web dice claramente QUÉ haces y DÓNDE — «óptica en Cardedeu», no «soluciones visuales integrales». Tres: títulos y descripciones de cada página escritos para eso. Cuatro: datos estructurados de negocio local (el formato en que Google lee dirección, horario y teléfono sin equivocarse). Cinco: velocidad decente en móvil. Seis: tu nombre, dirección y teléfono iguales en todos los sitios donde aparezcas (web, ficha, directorios, redes)." },
      { tipo: "p", texto: "Siete, el más olvidado: algo de contenido útil de tu zona. Una clínica que explica sus tratamientos en su blog responde búsquedas que su competencia ni sabe que existen. No hace falta escribir cada semana: hace falta escribir bien de vez en cuando." },
      { tipo: "cita", texto: "El SEO local no consiste en engañar a Google: consiste en ponerle fácil a Google decir la verdad sobre ti." },
      { tipo: "p", texto: "¿Cuánto tarda en notarse? Meses, no días — quien prometa resultados en una semana está vendiendo otra cosa. La buena noticia: tus competidores de barrio casi nunca hacen ni la mitad de esta lista. Con hacerla entera ya juegas otra liga." },
      { tipo: "cta", href: "/test", texto: "Los puntos dos, tres, cuatro y cinco de la lista los mide la radiografía automáticamente.", boton: "Ver qué me falta ↗" },
    ],
  },
  {
    slug: "citas-online-sin-descolgar-el-telefono",
    titulo: "Citas online sin descolgar el teléfono: lo que gana un negocio que reserva solo",
    categoria: "Negocio",
    minutos: 5,
    fecha: "sep 2026",
    fechaISO: "2026-09-01",
    intro: "Cada llamada para pedir cita son dos minutos de alguien. Cada llamada que no coges es una cita que se va a otro.",
    bloques: [
      { tipo: "p", texto: "Haz la cuenta de tu semana: cuántas llamadas eran para pedir, cambiar o anular una cita. En clínicas, ópticas, peluquerías o asesorías es habitual que sea la mayoría del teléfono. Eso son horas de tu equipo al mes haciendo de agenda humana — y llamadas perdidas en horas puntas que nadie contabiliza." },
      { tipo: "h", texto: "Qué cambia con la reserva online" },
      { tipo: "p", texto: "El cliente elige hueco mirando tu agenda real, a la hora que le viene bien a él — que sorprendentemente suele ser cuando tú estás cerrado. Recibe confirmación y recordatorio (los no-presentados bajan mucho con un simple recordatorio automático). Y tu teléfono queda libre para las conversaciones que sí necesitan humano: dudas, presupuestos, urgencias." },
      { tipo: "h", texto: "Lo que hay que montar bien" },
      { tipo: "p", texto: "Tres reglas del taller: la agenda que ve el cliente es la de verdad (si prometes huecos que no existen, es peor que no tenerlo), reservar cuesta dos toques y no un formulario de once campos, y siempre queda la puerta humana abierta — hay gente que quiere llamar y tiene derecho. La reserva online suma; no sustituye a la fuerza." },
      { tipo: "cita", texto: "La gente quiere cita cuando le duele — a las 23h —, no cuando tú abres. Un sistema que reserva solo convierte las ganas de esa hora en agenda de mañana." },
      { tipo: "p", texto: "¿Plataforma externa o integrada en tu web? Las plataformas cobran mensualidad y se llevan al cliente a su terreno; integrada en tu web, el cliente nunca sale de casa y no pagas peaje por reserva. Para la mayoría de negocios locales una agenda integrada y sencilla es suficiente — y se paga una vez." },
      { tipo: "cta", href: "/presupuesto", texto: "Las reservas entran en la web con funciones (1.200€, precio público y congelado). La calculadora te lo confirma en un minuto.", boton: "Ver mi caso ↗" },
    ],
  },
  {
    slug: "chatbot-para-un-negocio-local",
    titulo: "Chatbot en un negocio local: qué hace de verdad y qué no (sin ciencia ficción)",
    categoria: "IA aplicada",
    minutos: 5,
    fecha: "sep 2026",
    fechaISO: "2026-09-08",
    intro: "Ni robot revolucionario ni juguete inútil: el chatbot es un empleado muy bueno en tres cosas y malo en todo lo demás.",
    bloques: [
      { tipo: "p", texto: "Sobre los chatbots se dicen dos mentiras simétricas: que van a sustituir a tu equipo, y que no sirven para nada. Para un negocio local la verdad es mucho más modesta y mucho más útil: un chatbot bien montado hace tres cosas concretas mejor que cualquier humano cansado." },
      { tipo: "h", texto: "Las tres cosas que hace bien" },
      { tipo: "p", texto: "Primera: responder al momento las preguntas repetidas (horario, precios básicos, aparcamiento, si trabajas tal material). Son la mayoría de los mensajes de un negocio local y responderlas a las 23:47 un domingo marca la diferencia entre cliente ganado y cliente enfriado. Segunda: captar el contacto del interesado aunque se resista («déjame tu WhatsApp y te llamo mañana») en vez de dejarlo marchar. Tercera: proponer citas dentro de tu agenda real." },
      { tipo: "h", texto: "Lo que no debe hacer jamás" },
      { tipo: "p", texto: "Inventarse nada. Un chatbot serio responde solo con la información que tú has confirmado (tus horarios, tus precios, tus servicios) y cuando algo se sale de ese perímetro, lo dice y deriva: «esto te lo confirma mejor Gerard mañana a primera hora». La diferencia entre un empleado y un problema con sueldo es exactamente esa." },
      { tipo: "cita", texto: "Un chatbot no es inteligente: es obediente. Y para atender clientes fuera de horario, obediente es justo lo que necesitas." },
      { tipo: "p", texto: "¿Y el precio? Los widgets genéricos cuestan 15–50€/mes y hablan de todo y de nada; uno montado sobre tu web con tus datos y tu WhatsApp es obra de taller: se construye una vez, responde como tu negocio y en tres idiomas si hace falta. En esta misma web puedes hablar con uno ahora mismo — se llama Aurora y es la versión para el taller." },
      { tipo: "cta", href: "/#motor", texto: "Antes de decidir nada, habla con Aurora y juzga tú: pregúntale precios, horarios o por qué no trabaja con WordPress.", boton: "Hablar con Aurora ↗" },
    ],
  },
  {
    slug: "renovar-web-cada-cuanto-senales",
    titulo: "¿Cada cuánto hay que renovar una web? Las señales que no engañan",
    categoria: "Negocio",
    minutos: 4,
    fecha: "sep 2026",
    fechaISO: "2026-09-15",
    intro: "No hay calendario válido — hay síntomas válidos. Siete señales de que tu web se quedó atrás (y una que NO lo es).",
    bloques: [
      { tipo: "p", texto: "«Hay que renovar la web cada tres años» lo dicen quienes venden webs. La verdad: una web bien construida puede servir cinco o más con mantenimiento, y una mal construida puede estar vieja al salir. No mires el calendario: mira las señales." },
      { tipo: "h", texto: "Las siete señales reales" },
      { tipo: "p", texto: "Uno: carga lenta en móvil (más de tres segundos). Dos: se ve mal o se usa mal desde el teléfono — y hoy la mayoría te visita desde ahí. Tres: tu teléfono/email no se puede tocar para contactar. Cuatro: el contenido habla de servicios que ya no das o precios que ya no son. Cinco: Google Search Console te enseña errores que nadie arregla. Seis: da vergüenza compartirla (esta es la señal más honesta de todas). Siete: no sabes ni quién tiene las contraseñas." },
      { tipo: "h", texto: "Y la señal falsa" },
      { tipo: "p", texto: "«Se ve anticuada» sin más. El diseño envejece, sí, pero una web algo sobria que carga rápido, informa claro y convierte bien no necesita bisturí: necesita mantenimiento. No renovamos lo que funciona por aburrimiento. Regla del taller: si funciona, se cuida; si frena, se cambia." },
      { tipo: "cita", texto: "Renovar una web por fecha es como cambiar de coche porque cumple años: se cambia cuando cuesta más mantenerlo que lo que te da." },
      { tipo: "cta", href: "/test", texto: "Las señales uno, dos, tres y cinco las mide la radiografía sin tu opinión ni la mía: solo datos.", boton: "Medir mis señales ↗" },
    ],
  },
  {
    slug: "hacer-la-web-tu-mismo-lo-que-nadie-cuenta",
    titulo: "Hacer la web tú mismo (Wix, WordPress, plantillas): lo que nadie te cuenta antes",
    categoria: "Dinero",
    minutos: 5,
    fecha: "oct 2026",
    fechaISO: "2026-09-22",
    intro: "Tengo clientes que antes lo intentaron solos. No vengo a reírme del DIY: vengo a contarte su factura completa.",
    bloques: [
      { tipo: "p", texto: "Hacer tu propia web con un constructor visual es una opción legítima, y para algunos casos la correcta: validar una idea, un hobby, una asociación sin presupuesto. Lo que no es legítimo es cómo se vende: «gratis» y «en una tarde». Ambas cosas son técnicamente ciertas y prácticamente falsas. Aquí va la factura completa." },
      { tipo: "h", texto: "La factura visible y la invisible" },
      { tipo: "p", texto: "Visible: el plan que necesitas de verdad (dominio propio, sin publicidad, funciones decentes) ronda 20–40€/mes, eternos. Invisible: tu tiempo. Treinta o cuarenta horas aprendiendo la herramienta, peleando con la plantilla y escribiendo textos que no cargan con tu negocio — horas de dueño, que valen bastante más que la tarifa mensual. Y al final, la mayoría de esas webs comparten tres problemas: cargan lento (mucho código de plantilla), se parecen a todas y nadie las mantiene." },
      { tipo: "h", texto: "Cuándo hacerlo tú y cuándo no" },
      { tipo: "p", texto: "Hazlo tú si: el presupuesto es literalmente cero, la web no es tu canal de clientes, o disfrutas del proceso y tienes las horas. No lo hagas si: tu web debe traer clientes (entonces es herramienta de trabajo, no de afición), si necesitas funciones serias (reservas, idiomas, SEO local), o si tu hora vale más que el ahorro. La cuenta honesta no es «600€ versus gratis»: es «600€ versus 35 horas mías que ya no doy a mis clientes»." },
      { tipo: "cita", texto: "La pregunta no es cuánto cuesta la web: es cuánto cuesta tu hora cuando la pasas peleando con una plantilla." },
      { tipo: "cta", href: "/presupuesto", texto: "Compara con datos: la calculadora te da mi horquilla y tú la pones contra tus horas. Sin compromiso.", boton: "Hacer la cuenta ↗" },
    ],
  },
  {
    slug: "tu-web-en-catalan-castellano-e-ingles",
    titulo: "Tu web en catalán, castellano e inglés: cuándo merece la pena y cuándo no",
    categoria: "Posicionamiento",
    minutos: 4,
    fecha: "oct 2026",
    fechaISO: "2026-09-29",
    intro: "Más idiomas no siempre significa más clientes. Criterio honesto para decidir — también para decir que no.",
    bloques: [
      { tipo: "p", texto: "En Catalunya la pregunta llega siempre: ¿la web en catalán, en castellano, en ambos, y con inglés? La respuesta tipo «cuantos más idiomas mejor» es perezosa: cada idioma es contenido que mantener — y contenido medio actualizado es peor que no tenerlo. Criterio de verdad: los idiomas de tu web deben ser los de tus clientes, no los de tu mapa." },
      { tipo: "h", texto: "Catalán y castellano: la base" },
      { tipo: "p", texto: "Para un negocio local en Catalunya, ofrecer ambos es casi siempre acierto con retorno: parte de tu clientela prefiere leerte en catalán, y Google también indexa búsquedas en catalán donde hay mucha menos competencia («òptica a Cardedeu» es mucho más ganable que «óptica en Cardedeu»). No hace falta traducir cada coma del blog desde el día uno: empieza por las páginas que venden y crece después." },
      { tipo: "h", texto: "Inglés: solo si hay turista o cliente extranjero real" },
      { tipo: "p", texto: "Si tu mercado son los vecinos del barrio, el inglés es decoración. Si estás en zona turística, das servicio a expatriados o vendes online fuera, entonces sí — y bien hecho: textos nativos, no traducción automática visible, con URL limpias por idioma para que Google entienda qué versión enseñar a quién." },
      { tipo: "cita", texto: "Un idioma más en la web no es una banderita en el menú: es una promesa de que mantendrás ese contenido tan vivo como el primero." },
      { tipo: "p", texto: "Cómo se hace técnicamente marca la diferencia: rutas por idioma (/es, /ca, /en), etiquetas hreflang para que Google no los confunda, y traducciones tratadas como contenido propio. Montado así desde el principio, añadir el segundo idioma un año después no es rehacer la web: es desbloquearla." },
      { tipo: "cta", href: "/test", texto: "¿Tu web actual ya está en varios idiomas? La radiografía comprueba si los idiomas están bien etiquetados para Google.", boton: "Comprobar mi web ↗" },
    ],
  },
  {
    slug: "mantenimiento-web-como-el-del-coche",
    titulo: "El mantenimiento web es como el del coche: qué pasa si no pasas la revisión",
    categoria: "Dinero",
    minutos: 4,
    fecha: "oct 2026",
    fechaISO: "2026-10-06",
    intro: "Nadie discute el mantenimiento del coche y todo el mundo discute el de la web. La diferencia es que el coche te avisa con ruido.",
    bloques: [
      { tipo: "p", texto: "Una web sin mantenimiento no se rompe de golpe: se degrada en silencio. El certificado de seguridad caduca (y el navegador empieza a llamarte «sitio no seguro» delante de tus clientes), el software envejece y aparecen agujeros, los correos del formulario empiezan a caer en spam, algo deja de funcionar y nadie se entera hasta que un cliente avisa — si es que avisa en vez de irse." },
      { tipo: "h", texto: "Qué es mantenimiento de verdad" },
      { tipo: "p", texto: "No es «estar por si acaso»: es una lista concreta. Vigilancia de que la web está en pie (y aviso si cae), actualizaciones y parches de seguridad, copias de seguridad probadas (una copia no probada es una copia que no existe), revisión de que los correos llegan, y pequeños cambios de contenido que mantienen la señal viva ante Google. En el taller: eso es el Combo B, 100€/mes, con hosting y todo lo anterior incluido." },
      { tipo: "h", texto: "¿Y si no quiero pagar mensualidad?" },
      { tipo: "p", texto: "Opción legítima: llévalo tú a rajatabla — copias, actualizaciones y revisiones mensuales por escrito en tu calendario. Lo que no es opción es el punto medio: ni pagarlo ni hacerlo. Esa es la ruta estándar a «mi web fue hackeada y tiene anuncios en ruso», que sí que sale caro: recuperar una web comprometida cuesta mucho más que años de mantenimiento." },
      { tipo: "cita", texto: "La diferencia entre el coche y la web: el coche te avisa con ruido cuando falta mantenimiento. La web te avisa con silencio — los clientes que dejan de llegar." },
      { tipo: "cta", href: "/test", texto: "¿Hace cuánto que nadie mira tu web por dentro? La radiografía te dice su estado real de seguridad y correo en un minuto.", boton: "Ver el estado de mi web ↗" },
    ],
  },
  {
    slug: "que-chatgpt-recomiende-tu-negocio-la-lista",
    titulo: "Cómo conseguir que ChatGPT recomiende tu negocio: la lista concreta",
    categoria: "IA aplicada",
    minutos: 6,
    fecha: "oct 2026",
    fechaISO: "2026-10-13",
    intro: "La segunda parte de GEO: si la primera explicaba qué está pasando, esta es la lista de la compra, punto por punto.",
    bloques: [
      { tipo: "p", texto: "En julio conté en esta bitácora que cada vez más gente no busca en Google: le pregunta a una IA, y la IA recomienda uno o dos negocios. Quedó la pregunta en el aire: ¿cómo se consigue estar entre esos dos? No hay truco — hay lista. Esta es la que aplico en cada web del taller." },
      { tipo: "h", texto: "La lista, punto por punto" },
      { tipo: "p", texto: "Uno: que tu web diga en datos estructurados qué eres, dónde estás y qué haces (schema de negocio local, con dirección, horarios y teléfono). Las IA confían en lo que pueden verificar. Dos: identidad consistente — mismo nombre, misma dirección y mismo teléfono en web, ficha de Google, directorios y redes. Tres: contenido que responde preguntas reales con claridad («¿cuánto cuesta una revisión de la vista?» mejor respondida en tu web que en ninguna)." },
      { tipo: "p", texto: "Cuatro: velocidad y web accesible — los rastreadores de las IA premian lo que pueden leer sin pelearse. Cinco: reseñas y presencia fuera de tu web (la IA lee tu reputación, no solo tu escaparate). Seis, la nueva: un archivo llms.txt en tu dominio — el «léeme» para máquinas — diciendo quién eres y enlazando lo importante. Esta web tiene el suyo; es estándar emergente, no obligación, y cuesta diez minutos." },
      { tipo: "cita", texto: "Nadie puede prometer que una IA te va a recomendar. Pero todo lo que le facilita entenderte y confiar en ti se puede hacer — y casi nadie de tu zona lo está haciendo todavía." },
      { tipo: "p", texto: "Aviso de honestidad del taller: esto es un campo nuevo y moverse pronto da ventaja, pero ninguna lista garantiza resultado. Lo que sí garantiza es que, hagas marketing donde lo hagas, estos seis puntos mejoran también tu Google y tu web. Es raro: invertir sin posible pérdida." },
      { tipo: "cta", href: "/test", texto: "Los puntos uno, dos, cuatro y seis los comprueba la radiografía automáticamente — incluido tu llms.txt.", boton: "Ver mi puntuación GEO ↗" },
    ],
  },
  {
    slug: "web-por-sectores-restaurante-clinica-tienda",
    titulo: "Web para tu sector: restaurante, clínica o tienda — lo que cambia en cada una",
    categoria: "Negocio",
    minutos: 7,
    fecha: "nov 2026",
    fechaISO: "2026-10-20",
    intro: "Todas las webs serias se parecen en lo técnico, pero cada sector vende de una manera. Lo que una clínica necesita a las 23:47 y lo que necesita un restaurante un sábado no es lo mismo.",
    bloques: [
      { tipo: "p", texto: "Hay dos preguntas que me hacen siempre y que deberían ser la misma: «¿haces webs para restaurantes / clínicas / tiendas?» y «¿qué necesita MI web, no una cualquiera?». La primera respuesta es sí — el taller trabaja para negocios locales de Catalunya, con casos públicos de una óptica y de una constructora. La segunda merece escribirse por sectores, porque el esqueleto técnico es común y lo que cambia es el músculo." },
      { tipo: "h", texto: "Restaurante: el hambre no espera" },
      { tipo: "p", texto: "Quien busca un restaurante decide en móvil y en minutos: dónde está, qué se come, si hay sitio. Por eso la web de un restaurante vive o muere en tres cosas: la carta legible en el móvil (nada de PDF descargable como menú), la reserva sin descolgar — y ojo, sin comisión por cubierto, que los agregadores se quedan un porcentaje de cada mesa que te traen; si las reservas pasan por tu web, ese margen vuelve a casa — y la ficha de Google alimentando el mapa. Bonito posterior: la gente no comparte webs bonitas, comparte planes." },
      { tipo: "h", texto: "Clínica: confianza que se construye a solas" },
      { tipo: "p", texto: "La visita a una clínica empieza a solas, de noche, con una duda que preocupa. La web que convierte ahí es la que responde con calma y concreción: qué se trata, quién te atiende — cara y nombre, no stock —, cuánto vale la primera visita si se publica, y un canal de cita sencillo en el móvil. Las normas de salud y publicidad importan: nada de resultados prometidos, testimonios con responsabilidad. Y la IA, si la hay, da horarios y toma notas; el diagnóstico lo hace el profesional, como debe ser." },
      { tipo: "h", texto: "Tienda y comercio: el escaparate que no duerme" },
      { tipo: "p", texto: "Para una tienda el juego es de barrio y de búsqueda: que el escaparate siga vendiendo cuando la persiana baja. Los tres motores: aparecer en «cerca de mí» con ficha y web coordinadas, mostrar el producto real con fotos que competen con una cadena — rotación de novedades fácil, no un catálogo fósil — y la prueba social: reseñas visibles y respuesta rápida. Una óptica de Cardedeu partía de esta misma receta; su caso está publicado con las métricas medidas en producción y enlazadas para comprobarlas." },
      { tipo: "h", texto: "Lo que NO cambia nunca" },
      { tipo: "p", texto: "Sea cual sea el oficio: velocidad que no perezca (la paciencia del móvil se mide en segundos), una sola acción clara por página — llamar, reservar, escribir —, datos estructurados que digan a Google y a las IA qué eres y dónde, y la regla del taller: medir antes de defender. Tu sector puede medirse hoy mismo, gratis, con la radiografía." },
      { tipo: "cita", texto: "La pregunta correcta no es «¿una web para mi sector?». Es «¿qué hace mi cliente en los sesenta segundos antes de elegirme?». La web buena es la que vive dentro de esos sesenta segundos." },
      { tipo: "cta", href: "/test", texto: "El diagnóstico adapta sus preguntas y ejemplos a tu sector — y si tienes web, la mide ahora mismo.", boton: "Hacer el diagnóstico ↗" },
      { tipo: "cta", href: "/#contacto", texto: "¿Tu sector no aparece aquí? Se habla igual: cada negocio tiene sus sesenta segundos.", boton: "Contarle mi caso a Gerard →" },
    ],
  },

/* ── v3.34: diez piezas más, martes a martes, del 27 oct al 29 dic 2026 ── */
  {
    slug: "instagram-no-es-tu-web",
    titulo: "Instagram no es tu web: por qué necesitas casa propia",
    categoria: "Negocio",
    minutos: 4,
    fecha: "oct 2026",
    fechaISO: "2026-10-27",
    intro: "Instagram sirve para que te descubran; malísimo para que te decidan. La diferencia entre vivir de alquiler y tener casa.",
    bloques: [
      { tipo: "p", texto: "A Instagram se le tiene cariño merecido: enseña tu trabajo a gente que no te conocía y te pone delante de tu barrio cada semana. El problema empieza cuando la barra libre se confunde con el restaurante. Hay una pregunta incómoda que ordena toda esta pieza: cuando alguien de verdad decide contratarte, ¿dónde aterriza?" },
      { tipo: "h", texto: "Lo que Instagram hace bien (y lo que no)" },
      { tipo: "p", texto: "Bien: descubrimiento, alcance, tendencias — es la calle concurrida donde te ven pasar. Mal: la calle no es tuya. El algoritmo decide quién te ve y cambia de reglas sin avisar; no hay un sitio serio para explicar precios y condiciones con calma; y cada venta depende de un mensaje directo contestado a mano, a cualquier hora. Un corte, una caída o una mala racha y tu escaparate desaparece con ellos." },
      { tipo: "h", texto: "La web es casa propia" },
      { tipo: "p", texto: "En tu web mandas tú: qué se ve primero, tu teléfono, tus precios, cómo se pide cita. Nadie te baja el alcance porque sí. Y cuando alguien te busca por tu nombre — que es cuando de verdad se decide — encuentra una casa ordenada y no un perfil entre memes y anuncios. La ficha de ayuda: el enlace de la biografía debería llevar a tu casa, no a otra red alquilada." },
      { tipo: "cita", texto: "Instagram trae miradas; la web las convierte en clientes. Una sin otra cojea." },
      { tipo: "p", texto: "El reparto sensato: redes para que te descubran cada semana — con constancia, que es lo que el algoritmo premia — y web para que te elijan cuando ya te han descubierto. Si hoy solo tienes la red, no necesitas una web enorme: necesitas una buena. Una página honesta con lo que haces, dónde estás y cómo pedirte presupuesto ya multiplica el efecto de todo lo que publiques." },
      { tipo: "cta", href: "/por-que-redes", texto: "Si la parte de las redes te interesa, la guía del taller lo cuenta entero: qué premia el algoritmo, qué hace la mayoría y qué hacemos aquí distinto.", boton: "Leer la guía de redes ↗" },
    ],
  },
  {
    slug: "pedir-resenas-google-sin-verguenza",
    titulo: "Reseñas de Google: cómo pedirlas sin que dé vergüenza",
    categoria: "Posicionamiento",
    minutos: 4,
    fecha: "nov 2026",
    fechaISO: "2026-11-03",
    intro: "La gente confía en desconocidos que cuentan su experiencia. Aprender a pedirlas bien es de las cosas más baratas que suben ventas.",
    bloques: [
      { tipo: "p", texto: "Mira lo que haces tú cuando necesitas fontanero: abres el mapa, miras estrellas, lees dos líneas y llamas al que tiene reseñas recientes. Tu clientela hace exactamente lo mismo contigo. Las reseñas son la prueba social que más decide y menos cuesta — y sin embargo casi nadie las pide, porque da vergüenza. Vamos a quitarle la vergüenza: pedirlas bien no es pedir favores, es dar permiso para agradecer." },
      { tipo: "h", texto: "El momento justo (y el gesto que sí funciona)" },
      { tipo: "p", texto: "Se pide cuando el trabajo acaba de salir bien y el agradecimiento está caliente — al entregar, no dos semanas después. Y se pide con el enlace a mano: un «te paso el enlace de Google por WhatsApp, así tardas un minuto» convierte diez veces más que un «búscame y ponme estrellas», porque nadie va a buscarte. Mensaje preparado, enlace guardado, y una frase honesta: «si crees que lo hemos hecho bien, nos ayuda un montón». Sin chantaje y sin premios — las reseñas compradas se notan y penalizan." },
      { tipo: "h", texto: "Y cuando toca una mala" },
      { tipo: "p", texto: "Tarde o temprano llega. Las reglas: contesta siempre, nunca borres intentarlo todo y jamás discutas en público. Una respuesta amable, concreta y sin pagarle en moneda («sentimos que no quedaras contento; llámanos y lo arreglamos») le dice más a los cien que leerán después que veinte reseñas buenas. Las malas contestadas no restan: construyen." },
      { tipo: "cita", texto: "Cinco reseñas recientes ganan a cincuenta de 2019. Google — y la gente — miran la fecha antes que la nota." },
      { tipo: "p", texto: "El ritual que funciona: diez minutos cada lunes. Responder las nuevas, pedir la de la semana al último cliente contento, y listo. En tres meses tienes una ficha que trabaja sola — y te aviso: es de lo primero que mira Google para decidir a quién enseña en el mapa." },
      { tipo: "cta", href: "/test", texto: "El diagnóstico del taller revisa también tu presencia en Google — ficha, reseñas y lo que falta por ahí.", boton: "Hacer el diagnóstico ↗" },
    ],
  },
  {
    slug: "publicas-y-no-creces-algoritmo",
    titulo: "Publicas y no creces: lo que el algoritmo premia de verdad",
    categoria: "Posicionamiento",
    minutos: 5,
    fecha: "nov 2026",
    fechaISO: "2026-11-10",
    intro: "Publicas, pones los hashtags, esperas… y nada. No eres tú: es el método. Esto es exactamente lo que mira el portero antes de abrirte la puerta.",
    bloques: [
      { tipo: "p", texto: "Hay una escena que se repite en todo barrio: alguien con un buen negocio publica tres fotos una semana, dos la siguiente, ninguna un mes, y concluye que esto de las redes no funciona. Funciona — lo que no funciona es pedirle a la prisa el resultado de la constancia. El algoritmo no es un enemigo: es un portero ocupado que enseña a cada persona lo que demuestra que quiere ver. Se le complace, no se le engaña." },
      { tipo: "h", texto: "Lo que premia" },
      { tipo: "p", texto: "La constancia: una buena a la semana, todas las semanas, le gana a siete en un día y un mes de silencio — el portero confía en las casas que abren cada día. El vídeo pensado para el móvil: vertical, corto y con subtítulos, porque muchos miran sin sonido. Los sonidos y formatos de moda con cabeza: alcance prestado. La conversación: contestar comentarios y mensajes le dice que la casa está viva. Y que te vean entero: mejor quince segundos que se acaban que dos minutos que se abandonan." },
      { tipo: "h", texto: "Lo que castiga" },
      { tipo: "p", texto: "Las rachas y el silencio. El contenido reciclado de otra red con la marca de agua puesta. Publicar y desaparecer. Y el botón de «impulsar publicación» apretado en plan de pánico de fin de mes: sin una base de contenido constante debajo, el anuncio es dinero regalado al portero — enseña tu local a gente que luego no encuentra nada vivo dentro." },
      { tipo: "cita", texto: "El algoritmo no premia la mejor pieza: premia la casa que abre cada semana. La mejor pieza llega por acumulación." },
      { tipo: "p", texto: "El método que usamos en el taller cabe en una frase: una tarde al mes de rodaje en tu local sale convertida en cuatro vídeos con subtítulos, tu logo y tu tono, publicados en calendario — nunca cuando haya hueco. Tú revisas todo antes de que salga. La guía completa cuenta el sistema paso a paso, con lo que no prometemos (virales) y lo que sí (presencia semanal medible)." },
      { tipo: "cta", href: "/por-que-redes", texto: "La guía «las redes, sin humo» desarrolla todo esto: el portero, la media y nuestro sistema mes a mes.", boton: "Leer la guía completa ↗" },
    ],
  },
  {
    slug: "el-candado-de-tu-web",
    titulo: "El candado junto a tu dirección: qué es y qué pasa si te falta",
    categoria: "Ingeniería",
    minutos: 4,
    fecha: "nov 2026",
    fechaISO: "2026-11-17",
    intro: "Ese simbolito decide parte de tu confianza digital. No es decorado, y su ausencia se paga con visitas que se van sin avisar.",
    bloques: [
      { tipo: "p", texto: "Junto a la dirección de tu web hay un candado. Significa que lo que tu gente escribe ahí — su nombre, su correo, su pedido — viaja protegido hasta el servidor, y que la dirección es de quien dice ser. Cuando falta, el navegador no se calla: avisa de «sitio no seguro» justo en el momento en que alguien iba a escribirte. Una parte de esas visitas se vuelve, y jamás te cuenta por qué." },
      { tipo: "h", texto: "Lo que pasa sin él" },
      { tipo: "p", texto: "Tres cosas concretas. Una: los avisos espantan, sobre todo en webs donde se rellenan formularios. Dos: Google prefiere enseñar webs con candado, así que su ausencia te baja posiciones sin hacer ruido. Tres: los datos de tu clientela viajan legibles por el camino, que es simplemente un descuido con cosas que no son tuyas. El candado no es un extra técnico: es la versión digital de no dejar la persiana abierta con todo dentro." },
      { tipo: "h", texto: "Lo que el candado no hace" },
      { tipo: "p", texto: "Honestidad completa: el candado protege el viaje de los datos, no lo demás. No salva una contraseña débil, no desinfecta un ordenador y no convierte una tienda dudosa en fiable — de hecho las webs de estafa también llevan candado. Es necesario, no suficiente. Por eso aquí las webs salen con el candado puesto y además con avisos legales honestos, formularios que piden lo justo y los datos tratados como si fueran nuestros." },
      { tipo: "cita", texto: "La confianza no se declara: se nota en el momento justo. El candado es de esas cosas que solo se ven cuando faltan." },
      { tipo: "p", texto: "Si te preguntas por tu web: mira la barra del navegador. ¿Candado? Bien; ahora prueba a rellenar tu propio formulario y fíjate si algo avisa. ¿No hay candado? La reparación es barata y rápida en cualquier hosting serio — y es de esas reparaciones de una tarde que pagan durante años." },
      { tipo: "cta", href: "/por-que-web", texto: "La guía «la web, sin tecnicismos» cuenta completo esto: segura, rápida, sin fricción — y con el medidor de Google enlazado para comprobar la casa.", boton: "Leer la guía completa ↗" },
    ],
  },
  {
    slug: "te-miran-sin-sonido-subtitulos",
    titulo: "Te miran sin sonido: con subtítulos o no te ven",
    categoria: "Negocio",
    minutos: 4,
    fecha: "nov 2026",
    fechaISO: "2026-11-24",
    intro: "En el metro, en la sala de espera, en la cama: la mitad de tu público mira el móvil en silencio. Sin subtítulos, tu vídeo es mudo para ellos.",
    bloques: [
      { tipo: "p", texto: "Piensa en dónde ves tú los vídeos: esperando, en la cola, junto a alguien que duerme. El altavoz se queda en casa y el sonido casi nunca se enciende. Si tu vídeo necesita audio para entenderse, acabas de renunciar a la mitad de la sala. No es una opinión: es cómo se usa el móvil cuando nadie está mirando." },
      { tipo: "h", texto: "Los subtítulos no son un extra: son la mitad del mensaje" },
      { tipo: "p", texto: "Puestos como debe ser, hacen tres trabajos: cuentan tu mensaje en silencio (la base), ayudan a quien oye poco (que también es clientela tuya) y hacen que el vídeo se aguante más tiempo delante de los ojos — leer engancha. Detalles que cambian el resultado: letra grande y con contraste, dos líneas como mucho, a tiempo con la voz y en el tuyo de idioma — en Catalunya, subtitular en catalán cuando hablas en catalán es también una declaración de barrio." },
      { tipo: "h", texto: "Los tres errores de siempre" },
      { tipo: "p", texto: "Uno: poner el texto abajo del todo, donde lo tapa la interfaz de Instagram con sus botones — sube la franja al tercio inferior. Dos: subtítulo automático sin repasar; una palabra cambiada («oferta» por «ofensa») y tu mensaje dice lo contrario. Tres: letra pequeña bonita para foto fija. Regla del taller: si no se lee a un brazo de distancia en un móvil viejo, no existe." },
      { tipo: "cita", texto: "Si solo se entiende con sonido, para media audiencia no existes. Los subtítulos son tu voz cuando el volumen está a cero." },
      { tipo: "p", texto: "Y la voz: mejor la tuya real, aunque tenga acento y muletillas, que una voz de robot que suena a anuncio de telefonía. La gente compra a la gente; el texto en pantalla la ayuda a escucharte en silencio, no te sustituye. En las piezas que salen de aquí, los subtítulos se maquetan a mano uno a uno — es de esas diferencias que no se notan contadas y muchísimo vistas." },
      { tipo: "cta", href: "/por-que-redes", texto: "Formato, subtítulos, tendencias con cabeza: el sistema completo está en la guía de redes del taller.", boton: "Leer la guía de redes ↗" },
    ],
  },
  {
    slug: "correo-gmail-o-tu-dominio",
    titulo: "@gmail.com o @tunegocio.com: el correo que da confianza",
    categoria: "Negocio",
    minutos: 4,
    fecha: "dic 2026",
    fechaISO: "2026-12-01",
    intro: "Nadie te mide por tu correo… hasta que desconfía por tu correo. Un presupuesto serio no llega desde una cuenta de instituto.",
    bloques: [
      { tipo: "p", texto: "Imagina dos presupuestos iguales en tu bandeja: uno llega de pere.pintures.2011@gmail.com y otro de hola@pinturespere.cat. Mismo precio, mismo texto. ¿A cuál respondes antes? No es justo y es verdad: el correo es parte de la primera impresión, como el uniforme o la furgoneta rotulada. Y cuesta mucho menos cuidarlo que cualquiera de esas dos cosas." },
      { tipo: "h", texto: "Lo que dice cada uno" },
      { tipo: "p", texto: "Un Gmail viejo dice afición, provisionalidad, lo-montaré-cuando-toque. Un correo con tu dominio dice oficio asentado: esta casa tiene nombre propio y piensa quedarse. Hay además un motivo práctico: los fraudes suelen llegar de cuentas gratuitas recién creadas, así que tu clientela desconfía sin saber explicar por qué. Y uno operativo: si tu Gmail lo cerrara Google mañana — pasa, sin aviso — pierdes la libreta de direcciones de tu vida. Con tu dominio, el correo es tuyo." },
      { tipo: "h", texto: "Cuánto cuesta de verdad (y de quién es)" },
      { tipo: "p", texto: "Poco: el dominio se renueva una vez al año por menos de lo que cuesta una cena, y el correo profesional suele venir con él o añade un extra pequeño al mes. La regla de oro: que el dominio esté a TU nombre, con tu correo y tus claves — no a nombre de la agencia de turno, que es como poner el local a nombre del decorador. En el taller cada dominio se registra desde el primer día a nombre del negocio; es tu casa, punto." },
      { tipo: "cita", texto: "El dominio es tu nombre en internet. Registrarlo a tu nombre cuesta una cena al año; recuperarlo si no es tuyo puede costar la reputación." },
      { tipo: "p", texto: "Pasos concretos si hoy no lo tienes: registra el dominio (el de tu nombre comercial real, .es o .cat si sirves aquí), monta el correo encima, redirige el viejo para no perder a nadie y actualiza firma, ficha de Google e Instagram. Una tarde de papeleo digital, años de primera impresión mejor." },
      { tipo: "cta", href: "/#contacto", texto: "¿Te toca montarlo y no tienes la tarde? La dejamos hecha contigo en una llamada — dominio a tu nombre, correo funcionando y firma puesta.", boton: "Escribir a Gerard →" },
    ],
  },
  {
    slug: "el-cliente-fantasma-de-las-23-40",
    titulo: "El cliente fantasma de las 23:40: la fricción que no ves",
    categoria: "Negocio",
    minutos: 4,
    fecha: "dic 2026",
    fechaISO: "2026-12-08",
    intro: "Todas las noches alguien te descubre desde un sofá. Si pedirte algo cuesta trabajo, decide «ya lo haré mañana» — y mañana es nunca.",
    bloques: [
      { tipo: "p", texto: "Son las 23:40. Alguien con dolor de muelas, con una boda en junio o con ganas de cambiar de gafas ha encontrado tu web. Está en el sofá, con el pulgar a medio centímetro de decidir a tu favor. Es tu cliente perfecto y no lo verás llegar: o entra fácil, o se evapora sin dejar rastro. A esa persona la hemos bautizado en el taller como el cliente fantasma — y se gana o se pierde por algo que casi ninguna web mide: la fricción." },
      { tipo: "h", texto: "La fricción es cada paso de más" },
      { tipo: "p", texto: "Crear una cuenta para pedir cita. Descargar una aplicación. Un formulario de doce campos que pregunta el NIF antes que el nombre. Un teléfono que hay que copiar a mano porque no se puede tocar para llamar. Cada uno de esos pasos parece pequeño en la pantalla del dueño y es un muro a las 23:40: cada paso extra pierde una parte de la gente, y la que se va no protesta — simplemente elige al siguiente de la lista." },
      { tipo: "h", texto: "Tres clics, no más" },
      { tipo: "p", texto: "La regla que aplicamos aquí: pedirte algo — cita, presupuesto, pregunta — debería costar menos que calentar leche. En esta misma web son tres clics y terminas en mi WhatsApp con el mensaje medio escrito. Y si escribes fuera de horario, la empleada digital contesta al momento con lo básico (horarios, precios, primera cita) para que el fantasma no se enfríe esperando la mañana. Tú duermes; la web atiende." },
      { tipo: "cita", texto: "Si pedir cita cuesta trabajo, tu clientela decide «ya lo haré» — y ya suele ser nunca. La mejor web no es la más bonita: es la que no da trabajo." },
      { tipo: "p", texto: "Prueba la tuya esta noche, literalmente: entra desde tu móvil a las 23:40 y pídete presupuesto como si fueras un desconocido. Cronometra. Si tardas más de un minuto o tienes que pensar, el fantasma también lo nota — y ahí tienes tu lista de reparaciones, gratis y en orden." },
      { tipo: "cta", href: "/por-que-web", texto: "La guía «la web, sin tecnicismos» dedica un capítulo entero a la fricción — y otro a cómo contestar al momento sin estar despierto.", boton: "Leer la guía completa ↗" },
    ],
  },
  {
    slug: "fotos-web-las-que-venden",
    titulo: "Las fotos de tu web: las que venden y las que espantan",
    categoria: "Negocio",
    minutos: 4,
    fecha: "dic 2026",
    fechaISO: "2026-12-15",
    intro: "La foto es tu local antes de que nadie entre. No necesitas estudio: necesitas luz, verdad y cinco minutos de criterio.",
    bloques: [
      { tipo: "p", texto: "Antes de leer una línea de tu web, tu clientela ya ha visto tres fotos. Con ellas contesta en silencio a la única pregunta que importa: ¿esta casa cuida su oficio? Por eso las fotos no decoran — venden o espantan. Y la buena noticia: la diferencia casi nunca es la cámara, es el criterio." },
      { tipo: "h", texto: "Las que venden" },
      { tipo: "p", texto: "Luz natural junto a la ventana, nunca flash de morgue. El trabajo real de esta semana: el corte recién hecho, la reforma a medio pulir, el plato saliendo. Tu gente de verdad con cara y nombre — nadie confía en una clínica de fotos de banco de imágenes sonriendo con bata alquilada. Y el antes/después honesto: dos fotos del mismo sitio, misma luz, sin magia. Es la prueba más barata de que no cuentas cuentos." },
      { tipo: "h", texto: "Las que espantan (y cuestan clientes)" },
      { tipo: "p", texto: "La foto de stock de plástico — todo el mundo la ha visto mil veces, y huele a «aquí no hay nadie dentro». La oscura o movida del almacén, que dice descuido aunque el trabajo sea impecable. Y el archivo enorme subido tal cual del móvil: la foto tarda en cargar, la página se arrastra y la visita se va antes de verla siquiera. Última trampa clásica: fotos de hace cinco años. Si la web muestra un escaparate del 2021, la gente asume que el negocio está igual." },
      { tipo: "cita", texto: "La gente no compra fotos bonitas: compra pruebas de que cuidas lo tuyo. La verdad bien iluminada gana a la mentira retocada." },
      { tipo: "p", texto: "Mini-plan con el móvil que tienes ahora: una mañana, ventana, fondo ordenado y treinta fotos — trabajo, local, equipo. Elige cinco, recorta lo que sobra y sube solo esas cinco. Repite cada trimestre. Es media mañana cada tres meses y es de lo que más sube la confianza sin tocar una línea de código ni una palabra." },
      { tipo: "cta", href: "/#contacto", texto: "¿Quieres ojo profesional? En cada web del taller revisamos las fotos contigo — y las preparamos para que carguen rápido sin perder vida.", boton: "Escribir a Gerard →" },
    ],
  },
  {
    slug: "revision-de-enero-web-a-punto",
    titulo: "La revisión de enero: ocho cosas para poner la web a punto en una tarde",
    categoria: "Negocio",
    minutos: 5,
    fecha: "dic 2026",
    fechaISO: "2026-12-22",
    intro: "La web no envejece: se abandona. Una tarde de enero la pone otra vez a trabajar — esta es la lista exacta, en orden.",
    bloques: [
      { tipo: "p", texto: "Enero tiene dos semanas grandes en casi todo negocio: la gente vuelve con propósitos y busca. Es la peor época para tener la web abandonada… y la mejor para dejarla fina, porque la lista de reparación es corta, concreta y la mayoría se hace sin saber de ordenadores. Aquí está, en el orden en que yo la haría." },
      { tipo: "h", texto: "Primero, lo que tu clientela toca" },
      { tipo: "p", texto: "Uno: horario y festivos actualizados — nada espanta como un «abierto» que miente. Dos: el teléfono, tocable desde el móvil para llamar con un dedo. Tres: las reseñas pendientes de contestar, respondidas con calma — las navidades dejan siempre un montón. Cuatro: dos o tres fotos nuevas del trabajo de diciembre, que la web huela a esta semana y no a primavera." },
      { tipo: "h", texto: "Después, lo que Google mide" },
      { tipo: "p", texto: "Cinco: pasa tu dirección por el medidor público de Google y mira la nota de velocidad — si baja, averigua por qué antes de que te cueste posiciones. Seis: la ficha de Google al día (mismo horario, mismas fotos, mismo teléfono que la web). Siete: enlaces rotos — tócalos todos; un enlace muerto es una puerta que no abre. Ocho: precios y condiciones revisados. Si suben en enero, que la web no grite los antiguos: la peor reseña empieza con «en la web ponía otro precio»." },
      { tipo: "cita", texto: "Una tarde en enero no renueva la web: la pone de nuevo a trabajar. La diferencia con no hacer nada se nota en el mapa y en el teléfono." },
      { tipo: "p", texto: "Si sale algo técnico de la lista — la velocidad baja, algún aviso raro de seguridad, la ficha en guerra contigo — eso sí es oficio nuestro. Y si prefieres no tocar nada, el mantenimiento del taller hace exactamente esta revisión cada mes: tú atiendes tu negocio, la web se mantiene abierta, medida y al día." },
      { tipo: "cta", href: "/test", texto: "El diagnóstico gratuito hace media lista por ti en noventa segundos: velocidad medida, ficha, fugas y seguridad pública — sin registro.", boton: "Empezar por el diagnóstico ↗" },
    ],
  },
  {
    slug: "la-ia-en-2027-sin-miedo-ni-humo",
    titulo: "La IA en 2027: lo que cambia para tu negocio, sin miedo ni humo",
    categoria: "IA aplicada",
    minutos: 5,
    fecha: "dic 2026",
    fechaISO: "2026-12-29",
    intro: "Se acaba el año y los titulares seguirán gritando. Para tu negocio la IA no es apocalipsis ni magia: es esto, y conviene tenerlo claro.",
    bloques: [
      { tipo: "p", texto: "Cerramos año con la misma pregunta en todas las cafeterías: ¿la IA va a cambiar mi negocio? Respuesta corta y honesta: sí, pero no como dicen los titulares. Ni tu peluquería la regentará un robot ni podrás seguir compitiendo con una web de cartón. La IA de 2027 es una herramienta abaratando lo repetido — como lo fueron la impresora o el móvil — y la diferencia la hará quién la use con juicio." },
      { tipo: "h", texto: "Lo que sí cambia de verdad" },
      { tipo: "p", texto: "Tres cosas ya medibles. Primera: contestar al momento dejó de ser lujo — una empleada digital atiende horarios, citas y dudas a las 23:40 como a las 10:00, y la clientela se acostumbra pronto a esa inmediatez. Segunda: el contenido asistido — borradores, vídeos, subtítulos — deja tiempo para lo que solo tú haces, siempre que una persona revise antes de publicar. Tercera: cada vez más gente pregunta a las IA directamente («una óptica de confianza cerca»), y las IA recomiendan negocios con web clara, ficha cuidada y reseñas reales." },
      { tipo: "h", texto: "Lo que no cambia nada" },
      { tipo: "p", texto: "La confianza cara a cara. Tu oficio hecho bien. La palabra dada y cumplida. Ninguna IA cuida a tu clienta de siempre ni sabe que al señor de arriba le gusta que le llamen por su nombre. La tecnología atiende el primer minuto; tú sigues ganando en todos los demás. Quien venda otra cosa — miedo o milagro — te está vendiendo." },
      { tipo: "cita", texto: "La IA no viene a quedarse con tu clientela. Puede que lo haga quien la use para atenderla mejor que tú a las 23:40. Eso sí es decisión tuya." },
      { tipo: "p", texto: "Cómo lo hacemos aquí, por si sirve de patrón: la IA redacta, monta y contesta; una persona revisa, firma y decide — y todo lo generado va etiquetado, porque la confianza no se pide, se demuestra. Si para 2027 quieres eso en tu negocio, hablemos: sin magia, sin miedo y con los números por delante." },
      { tipo: "cta", href: "/por-que-web", texto: "La guía «la web, sin tecnicismos» tiene un capítulo entero sobre la IA sin humo — qué es, qué no es y qué hace en una web bien hecha.", boton: "Leer la guía ↗" },
    ],
  },
  {
    slug: "cuanto-cuesta-web-clinica-dental-2026",
    titulo: "Cuánto cuesta la web de una clínica dental en Cataluña — precios reales 2026",
    categoria: "Negocio",
    minutos: 6,
    fecha: "sep 2026",
    fechaISO: "2026-09-08",
    intro: "La pregunta que más me hacen los dueños de clínica, respondida con la tabla de precios públicos de verdad, verificada en agosto de 2026.",
    bloques: [
      { tipo: "p", texto: "La pregunta que más me hacen los dueños de clínica no es «¿me haces una web?». Es «¿cuánto me va a costar, de verdad?». Respuesta corta: en Cataluña, una web de clínica dental hecha como toca cuesta entre 600 y 2.000 € de entrada, más 80-200 €/mes si alguien la cuida. El rango es tan ancho que no sirve para decidir; por eso este post es la tabla completa con precios públicos, verificados este agosto." },
      { tipo: "stats", titulo: "el mercado, en cuatro números", items: [
        { n: "600-2.000 €", l: "rango real de entrada (2026)" },
        { n: "80-200 €", l: "mantenimiento mensual estándar" },
        { n: "3-8 semanas", l: "plazo de entrega típico" },
        { n: "≈ 250 €", l: "lo que cobra el más barato" },
      ]},
      { tipo: "h", texto: "La tabla real (agosto 2026)" },
      { tipo: "p", texto: "Precios públicos «desde», sacados de las webs de cada proveedor este mes. Cuando no publican, lo digo: no publicar precio también es un dato." },
      { tipo: "barras", titulo: "web de clínica dental, entrada (pago único salvo donde se indica)", items: [
        { l: "Comprarunaweb — 249 €", v: 2 },
        { l: "LocalWebStudio — desde 250 € (72 h)", v: 2 },
        { l: "WebDentalPro — 490 / 790 / 1.490 €", v: 7 },
        { l: "Updent — desde 995 €", v: 10 },
        { l: "Ilernetwork / Negoclik — desde 1.200 €", v: 12 },
        { l: "WebProDev — 1.200 €", v: 12, mio: true },
        { l: "Sayonara — desde 2.000 €", v: 20 },
      ], pie: "Fuente: precios públicos de cada web, agosto 2026. «Desde» = plan más barato. WebDentalPro añade 20 €/mes; Sayonara, SEO desde 325 €/mes." },
      { tipo: "p", texto: "Y los que no publican: DOCMEDIA, Prismadent, Aesinergy y PubliDental no enseñan precio. No es un defecto legal — es una decisión comercial: quieren que el precio salga en una llamada, no en una comparativa. Tú decides si eso te da más o menos confianza." },
      { tipo: "callout", titulo: "Sobre los «desde 249 €»:", texto: "Casi siempre significa: plantilla, sin tu contenido, sin citas online, sin asistente, sin SEO local, sin garantía medida. El precio bajo no es un plan: es un cebo." },
      { tipo: "h", texto: "Dónde queda 1.200 €" },
      { tipo: "p", texto: "1.200 € pago único es la banda media-alta del mercado español para dental (el consenso 2026 es 600-2.000 €). No es caro ni barato: es el punto donde lo que incluye deja de ser una página y empieza a ser una máquina de citas: reserva online con un dedo, asistente 24/7 con tus precios y tu agenda, SEO local de tu ciudad, ficha de Google optimizada, datos estructurados para Google y las IA. Y una garantía que ningún otro publica: si en tres semanas no saca 90/100 en la herramienta pública de Google, no la pagas." },
      { tipo: "h", texto: "El segundo número: el mantenimiento" },
      { tipo: "p", texto: "La web se entrega; la web se cuida. El estándar del mercado es 80-200 €/mes; los 100 €/mes del plan B están dentro, y por eso conviene saber qué compran: hosting, seguridad, cambios de contenido e informe mensual de cuántas citas ha traído la web. Cuando alguien te cobra 20 €/mes no te está cuidando la web: te está alquilando un hosting y olvidándose." },
      { tipo: "check", titulo: "Antes de firmar un mantenimiento, que esté por escrito que incluye:", items: [
        { ok: true, fuerte: "Medición mensual", resto: "velocidad y accesibilidad, con el medidor público de Google." },
        { ok: true, fuerte: "Cambios de contenido", resto: "horarios, precios, promociones — sin cobrarte cada toque." },
        { ok: true, fuerte: "Seguridad y copias", resto: "actualizaciones, copias y un plan si algo se rompe." },
        { ok: true, fuerte: "La salida", resto: "que tus datos y tu web se exportan si te vas. Si no, no es tuya." },
        { ok: false, fuerte: "Lo que NO es normal:", resto: "no saber quién la mantiene, ni cuándo, ni qué hace." },
      ]},
      { tipo: "cita", texto: "La web no se mide por lo que cuesta: se mide por las citas que trae. Una web que falla en el móvil te cuesta 2-3 pacientes al mes; a 150-250 € por paciente nuevo, son 300-750 €/mes de facturación que no entran." },
      { tipo: "h", texto: "El modelo alquiler (99-399 €/mes)" },
      { tipo: "p", texto: "Neuraweb (99/199/399 €/mes) y otros venden la web como suscripción: sin entrada, pagas todos los meses. No es una estafa: es un modelo legítimo con otra economía. A tres años, 99 €/mes son 3.564 € — más que 1.200 € pago único; a seis meses, el alquiler sale más barato. La pregunta no es «cuál es más barato», es «quieres que la web sea tuya o prefieres no pensar en ella». Ninguna respuesta es tonta; lo tonto es no saber cuál estás firmando." },
      { tipo: "h", texto: "Lo que nadie te dice en el presupuesto" },
      { tipo: "p", texto: "El plazo: una web de clínica en condiciones tarda 3-8 semanas; los «72 horas» existen y se notan. El contenido: quien te cobra 250 € no escribe los textos de tu clínica — te los pide a ti. Y la integración: si ya usas Gesden, Clinic Cloud o Nubimed, la web debe hablar con tu agenda — pregunta antes de firmar si el proveedor lo ha hecho alguna vez." },
      { tipo: "cta", href: "/comparativa", texto: "La comparativa completa del taller cruza estos precios con lo que incluye cada uno, con fuentes — para que decidas con la tabla, no con el eslogan.", boton: "Ver la comparativa completa ↗" },
    ],
  },
  {
    slug: "software-gestion-dental-2026",
    titulo: "Software de gestión dental 2026: Gesden, Clinic Cloud, Dentalink y Nubimed, sin humo",
    categoria: "Negocio",
    minutos: 6,
    fecha: "sep 2026",
    fechaISO: "2026-09-15",
    intro: "La comparativa que casi nadie hace bien: cuatro sistemas que usan las clínicas de Cataluña, con lo que cada uno da de sí y lo que no te cuentan.",
    bloques: [
      { tipo: "p", texto: "Si tienes clínica, tu día pasa por el software de gestión: agenda, historia clínica, presupuestos, facturación. Es la herramienta que más usas y la que menos comparas — y las SERPs de «software dental» están llenas de blogs de agencias que venden lo suyo. Este post es la comparativa que no encontré bien hecha: cuatro sistemas con presencia real en Cataluña, sin afiliaciones y con los precios que se publican (y los que no)." },
      { tipo: "stats", titulo: "el panorama, en cuatro números", items: [
        { n: "4", l: "sistemas con presencia real aquí" },
        { n: "2", l: "generaciones: escritorio y nube" },
        { n: "27-200 €/mes", l: "rango de precios en la nube" },
        { n: "14.000", l: "clínicas dice Gesden de sí mismo" },
      ]},
      { tipo: "h", texto: "Dos generaciones en el mismo mercado" },
      { tipo: "p", texto: "La veterana: programas de escritorio que llevan décadas, instalados en el ordenador de la clínica, con historia clínica profundísima. La nueva: software en la nube, sin instalaciones, desde el navegador, con precios por suscripción mensual. No es una guerra de buenos contra malos: es una decisión de clínica — y cada generación tiene su sitio." },
      { tipo: "h", texto: "Gesden — el veterano (Infomed)" },
      { tipo: "p", texto: "Más de 25 años en el mercado español y, según sus propios datos, unas 14.000 clínicas. Su fuerte es la profundidad clínica: odontograma detallado por pieza y superficie, integración con equipos de radiología, módulo de ortodoncia con cefalometría, agenda multigabinete y multicentro, y una gestión de presupuestos y finanzas muy completa. Su debilidad, la otra cara: interfaz menos moderna, actualizaciones lentas, y su modelo clásico es de pago por licencia (desembolso inicial alto) — aunque ya tiene versión en nube (Gesden ONE). El precio no se publica: hay que pedir presupuesto." },
      { tipo: "h", texto: "Clinic Cloud — la nube con marketing dentro" },
      { tipo: "p", texto: "La opción cloud pensada para clínicas pequeñas y medianas: interfaz limpia, fácil de aprender, y un CRM con marketing incluido — recordatorios, campañas, fidelización — que en otros sistemas es un extra. Planes publicados desde unos 27-29 €/mes (el odontograma completo va en planes superiores) y API documentada para integrarla con otras herramientas. Su límite: menos profundidad clínica que el veterano — suficiente para la mayoría, corto para clínicas muy especializadas." },
      { tipo: "h", texto: "Dentalink — SaaS a buen precio" },
      { tipo: "p", texto: "Modelo 100% suscripción en la nube, con buen control financiero y un plan de entrada que ronda los 49 €/mes según las guías públicas de 2026. Encaja en clínicas que empiezan o con presupuesto contenido. La contrapartida: menos recorrido demostrado en entornos complejos (grupos, multisitio) y funciones de facturación avanzada menos completas que Gesden." },
      { tipo: "h", texto: "Nubimed — cloud con precios publicados" },
      { tipo: "p", texto: "De los cuatro, el más transparente: publica sus planes — Lite 27,40 €/mes y Premium 50,10 €/mes — con usuarios de recepción ilimitados incluidos, odontograma, videoconsulta y portal del paciente. La facturación adaptada a la normativa española (Verifactu, TicketBAI) va en el plan Premium. Una opción intermedia honesta: sin humo, con lo que necesitas y sin pagar por lo que no usas." },
      { tipo: "callout", titulo: "No existe «el mejor»:", texto: "Existe el que encaja. La decisión se toma por tamaño de clínica, especialización y forma de trabajar — no por el logo. Y el precio mensual es solo la mitad: calcula el coste a 3-5 años, licencia contra suscripción." },
      { tipo: "h", texto: "Lo que importa además del software" },
      { tipo: "p", texto: "Tres cosas que nadie mira hasta que duelen. La migración: todos exportan como mínimo CSV, pero pasar la historia clínica de un sistema a otro es un proyecto — pregunta antes de cambiar. La API: Clinic Cloud la tiene documentada, Gesden trabaja con integraciones limitadas a partners, y algunos ofrecen webhooks; si quieres que la web hable con tu agenda, esto decide. Y el contrato: tu historia clínica es de tus pacientes y tuya — que quede por escrito que los datos se exportan el día que te vayas." },
      { tipo: "p", texto: "Y el punto que casi nadie conecta: el software NO hace tu web pública. Gesden, Clinic Cloud, Dentalink o Nubimed gestionan la agenda de quien ya es tu paciente; la web es lo que trae pacientes nuevos — y lo que debería escribir citas directamente en esa agenda. Una web con botón de reserva que sincroniza con tu software es la pieza que une las dos cosas: el que te encuentra en Google a las 23:00 reserva sin llamar, y la cita llega sola a tu agenda." },
      { tipo: "cita", texto: "La clínica que gana no es la que tiene el mejor software: es la que tiene la web y el software hablando entre ellos. El primero gestiona la agenda; el segundo la llena." },
      { tipo: "cta", href: "/test", texto: "¿Tu web actual ya habla con tu software? La radiografía gratuita mide si la web está trayendo citas o solo existe — velocidad, ficha, fugas y seguridad, sin registro.", boton: "Hacerle la radiografía a tu web ↗" },
    ],
  },
  {
    slug: "publicidad-sanitaria-rgpd-web-clinica-dental",
    titulo: "Publicidad sanitaria y RGPD en la web de tu clínica dental (Cataluña)",
    categoria: "Negocio",
    minutos: 6,
    fecha: "sep 2026",
    fechaISO: "2026-09-22",
    intro: "Tu web es publicidad sanitaria aunque no la sientas así. Hay una norma de 1996 que casi ninguna clínica cumple — y cuesta hasta 601.012 € no hacerlo.",
    bloques: [
      { tipo: "p", texto: "Tu web es publicidad sanitaria aunque no la sientas así: anuncias servicios de salud al público, y eso tiene un marco legal propio que casi nadie en el sector cumple — no por mala fe, sino porque nadie se lo ha explicado. Este post es esa explicación, con números, pensada para la web de una clínica dental en Cataluña." },
      { tipo: "stats", titulo: "el marco, en cuatro números", items: [
        { n: "1996", l: "el RD 1907/1996 sigue en vigor" },
        { n: "601.012 €", l: "sanción máxima (muy grave)" },
        { n: "3.675", l: "clínicas autorizadas en Cataluña" },
        { n: "1", l: "dato obligatorio en tu publicidad" },
      ]},
      { tipo: "h", texto: "La regla que casi nadie cumple" },
      { tipo: "p", texto: "El Real Decreto 1907/1996, sobre publicidad y promoción comercial con pretendida finalidad sanitaria, dice en su artículo 6 que los centros sanitarios autorizados pueden anunciarse, pero su publicidad debe ajustarse al contenido de la autorización Y consignar el número de registro otorgado por la autoridad sanitaria. En Cataluña, esa autoridad es la Generalitat y ese número es el del Registre de centres sanitaris — el mismo registro del que salen las 3.675 clínicas autorizadas que hay hoy en el territorio." },
      { tipo: "p", texto: "Traducción: si la web de tu clínica no muestra su número de registro, está incumpliendo una norma de 1996 que sigue en vigor. No es un detalle burocrático: es la primera cosa que comprueba un inspector cuando alguien se queja de tu publicidad." },
      { tipo: "h", texto: "Y las dos reglas que le siguen" },
      { tipo: "p", texto: "Primera: la publicidad que salga del contenido de tu autorización requiere autorización previa (art. 6.2). Segunda: el artículo 4 prohíbe anunciar tratamientos para enfermedades transmisibles, cáncer, diabetes, insomnio y otras — ojo con las promesas tipo «resultados garantizados en una sesión»: la garantía médica en publicidad sanitaria no se puede prometer, y menos si no está autorizada." },
      { tipo: "h", texto: "Las sanciones, con números" },
      { tipo: "p", texto: "La Ley 14/1986 General de Sanidad clasifica las infracciones en tres escalones: leves, hasta 3.005 €; graves, hasta 15.025 €; y muy graves, hasta 601.012 €. No es un riesgo teórico: las comunidades autónomas inspeccionan publicidad sanitaria de forma activa, y una denuncia de un competidor — en un sector con 3.675 clínicas en Cataluña — es más común de lo que parece." },
      { tipo: "h", texto: "RGPD: la otra mitad" },
      { tipo: "p", texto: "Los datos de salud son categoría especial (artículo 9 del RGPD): el consentimiento tiene que ser explícito, no presunto. En la práctica, para la web de una clínica esto significa: si tu formulario de contacto pregunta el motivo de la consulta, ya estás tratando un dato de salud — necesitas consentimiento marcado y una política de privacidad que lo diga. Las cookies se rigen por la guía de la AEPD (sin trackers no hay consentimiento que gestionar). Y el WhatsApp con pacientes: enviar datos de salud por canales sin garantías es una decisión que debe estar pensada, documentada y explicada al paciente." },
      { tipo: "check", titulo: "La checklist de la web de tu clínica:", items: [
        { ok: true, fuerte: "Número de registro visible", resto: "en la web y en toda publicidad (pie de página, como mínimo)." },
        { ok: true, fuerte: "Publicidad dentro de la autorización", resto: "solo servicios y tratamientos para los que tienes autorización." },
        { ok: true, fuerte: "Sin garantías médicas", resto: "«resultados garantizados» no se prometen; se demuestran con casos." },
        { ok: true, fuerte: "Formularios con lo mínimo", resto: "y consentimiento explícito si piden motivo de consulta." },
        { ok: true, fuerte: "Política de privacidad con datos de salud", resto: "que nombre la categoría especial y el consentimiento." },
        { ok: true, fuerte: "Cookies según la AEPD", resto: "la opción más limpia: cero trackers, cero avisos." },
      ]},
      { tipo: "cita", texto: "La normativa no es un trámite: es la diferencia entre que una queja se archive y que te cueste 15.000 €. Y se arregla en una tarde — cuando alguien te lo explica." },
      { tipo: "h", texto: "Lo que hago yo" },
      { tipo: "p", texto: "Cada web de clínica que sale del taller lleva esto por defecto: aviso legal con la identificación del centro, número de registro donde toca, formularios que piden lo mínimo, política de privacidad que nombra los datos de salud, y cero trackers — la web no rastrea a nadie, y eso también es marketing: «tu web no espía a tus pacientes» se puede decir en voz alta." },
      { tipo: "cta", href: "/test", texto: "¿Tu web actual cumple esto? La radiografía gratuita mira la ficha pública de tu web — velocidad, fugas y seguridad — y te dice por dónde empezar, sin registro.", boton: "Hacerle la radiografía a tu web ↗" },
    ],
  },
];
