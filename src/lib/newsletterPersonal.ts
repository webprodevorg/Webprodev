// ══ newsletterPersonal — el bloque PERSONAL de cada lead (v3.94.26) ═══
// v3.94.26 (Gerard): TODO TEXTO PLANO y conversacional — nada de plantilla
// HTML bonita. Cada suscriptor recibe un correo que parece escrito a mano:
//   · si hizo el DIAGNÓSTICO → su score real, su punto flojo, el dato del
//     sector y la cuenta del valor percibido (estimación honesta);
//   · si hizo la CALCULADORA → su plan, lo que me contó, el dato del sector
//     y si entra en su presupuesto;
//   · sin datos → recordatorio de fidelización honesto.
// Los números de ticket/pacientes son ESTIMACIÓN («tú conoces tu ticket
// real mejor que yo») — nunca se afirman como sus datos.
import { tr, type Lang } from "./i18n";

type Lead = Record<string, unknown>;

function rangoPresupuesto(marcas: string[]): string | null {
  for (const m of marcas) {
    const r = m.match(/(\d[\d.]*)\s*[-–]\s*(\d[\d.]*)\s*€/);
    if (r) return `${r[1]}–${r[2]}€`;
  }
  return null;
}

function peorCategoria(scores: Record<string, unknown>): { clave: string; score: number } | null {
  const cats: [string, number][] = (["rendimiento", "seo", "accesibilidad", "contenido"] as const)
    .map((c) => [c, Number(scores[c] ?? NaN)] as [string, number])
    .filter(([, v]) => !Number.isNaN(v));
  if (!cats.length) return null;
  cats.sort((a, b) => a[1] - b[1]);
  return { clave: cats[0][0], score: cats[0][1] };
}

function nombreCategoria(lang: Lang, clave: string): string {
  const map: Record<string, [string, string, string, string, string, string]> = {
    rendimiento: ["la velocidad", "la velocitat", "speed", "la velocità", "die Geschwindigkeit", "la vitesse"],
    seo: ["que te encuentren en Google", "que et trobin a Google", "being found on Google", "farsi trovare su Google", "das Gefundenwerden bei Google", "le fait d'être trouvé sur Google"],
    accesibilidad: ["el uso en el móvil", "l'ús al mòbil", "mobile usability", "l'uso sul telefono", "die Handy-Nutzung", "l'usage sur mobile"],
    contenido: ["el contenido", "el contingut", "the content", "il contenuto", "der Inhalt", "le contenu"],
  };
  return tr(lang, ...(map[clave] ?? map.contenido));
}

function datoSector(lang: Lang, clave: string): string {
  switch (clave) {
    case "rendimiento":
      return tr(lang,
        "el 100% de las clínicas dentales auditadas falla en los botones táctiles del móvil, y el 19% de las búsquedas de dentista en Google Maps son urgencias: quien busca no compara, resuelve hoy. Si tu web no carga, el paciente llama al siguiente de la lista.",
        "el 100% de les clíniques dentals auditades falla en els botons tàctils del mòbil, i el 19% de les cerques de dentista a Google Maps són urgències: qui busca no compara, resol avui. Si el teu web no carrega, el pacient truca al següent de la llista.",
        "100% of audited dental clinics fail on mobile touch buttons, and 19% of dentist searches on Google Maps are emergencies: people aren't comparing, they need to solve it today. If your website doesn't load, the patient calls the next one on the list.",
        "il 100% delle cliniche dentistiche verificate fallisce sui pulsanti touch del mobile, e il 19% delle ricerche di dentista su Google Maps sono urgenze: chi cerca non confronta, deve risolvere oggi. Se il tuo sito non carica, il paziente chiama il prossimo in lista.",
        "100 % der geprüften Zahnarztpraxen scheitern an den Touch-Buttons am Handy, und 19 % der Zahnarzt-Suchen auf Google Maps sind Notfälle: Wer sucht, vergleicht nicht, sondern muss heute lösen. Lädt deine Website nicht, ruft der Patient den Nächsten an.",
        "100 % des cliniques dentaires auditées échouent sur les boutons tactiles du mobile, et 19 % des recherches de dentiste sur Google Maps sont des urgences : celui qui cherche ne compare pas, il doit résoudre aujourd'hui. Si ton site ne charge pas, le patient appelle le suivant.");
    case "seo":
      return tr(lang,
        "el 40% de los españoles busca en internet el tratamiento dental antes de ir a la clínica: lo que encuentren — o no — de ti decide si te llaman a ti o al de al lado.",
        "el 40% dels espanyols busca a internet el tractament dental abans d'anar a la clínica: el que trobin — o no — de tu decideix si et truquen a tu o al del costat.",
        "40% of Spaniards search online for their dental treatment before going to the clinic: what they find — or don't — about you decides whether they call you or the clinic next door.",
        "il 40% degli spagnoli cerca su internet il trattamento dentale prima di andare in clinica: quello che trovano — o no — su di te decide se chiamano te o il vicino.",
        "40 % der Spanier suchen online nach ihrer Zahnbehandlung, bevor sie zur Praxis gehen: Was sie über dich finden — oder nicht — entscheidet, ob sie dich oder den Nachbarn anrufen.",
        "40 % des Espagnols cherchent en ligne leur traitement dentaire avant d'aller en clinique : ce qu'ils trouvent — ou pas — sur toi décide s'ils t'appellent ou appellent le voisin.");
    case "accesibilidad":
      return tr(lang,
        "el 100% de las clínicas auditadas falla en los botones táctiles: si pedir cita no se hace con un dedo, el paciente se va al que sí lo permite.",
        "el 100% de les clíniques auditades falla en els botons tàctils: si demanar cita no es fa amb un dit, el pacient se'n va al que sí que ho permet.",
        "100% of audited clinics fail on touch buttons: if booking an appointment can't be done with one finger, the patient goes to whoever allows it.",
        "il 100% delle cliniche verificate fallisce sui pulsanti touch: se prenotare non si fa con un dito, il paziente va da chi lo permette.",
        "100 % der geprüften Praxen scheitern an den Touch-Buttons: Lässt sich der Termin nicht mit einem Finger buchen, geht der Patient zu dem, der es erlaubt.",
        "100 % des cliniques auditées échouent sur les boutons tactiles : si la prise de rendez-vous ne se fait pas d'un doigt, le patient va chez celui qui le permet.");
    default:
      return tr(lang,
        "el 80% de las clínicas del top 10 responde a sus reseñas: la presencia se trabaja, no se compra.",
        "el 80% de les clíniques del top 10 respon a les seves ressenyes: la presència es treballa, no es compra.",
        "80% of top-10 clinics reply to their reviews: presence is worked, not bought.",
        "l'80% delle cliniche della top 10 risponde alle recensioni: la presenza si lavora, non si compra.",
        "80 % der Top-10-Praxen beantworten ihre Bewertungen: Präsenz wird erarbeitet, nicht gekauft.",
        "80 % des cliniques du top 10 répondent à leurs avis : la présence se travaille, elle ne s'achète pas.");
  }
}

function cuentaValor(lang: Lang, planRef: string, presupuesto: string | null): string {
  if (presupuesto) {
    return tr(lang,
      `Y entra dentro de lo que pensabas invertir (${presupuesto}) — sin sorpresas, precio cerrado por escrito antes de empezar.`,
      `I entra dins del que pensaves invertir (${presupuesto}) — sense sorpreses, preu tancat per escrit abans de començar.`,
      `And it fits within what you planned to invest (${presupuesto}) — no surprises, fixed price in writing before we start.`,
      `E rientra in quello che pensavi di investire (${presupuesto}) — senza sorprese, prezzo chiuso per iscritto prima di iniziare.`,
      `Und es passt in das, was du investieren wolltest (${presupuesto}) — keine Überraschungen, Festpreis schriftlich vor Beginn.`,
      `Et ça rentre dans ce que tu pensais investir (${presupuesto}) — sans surprises, prix ferme par écrit avant de commencer.`);
  }
  return tr(lang,
    `Haz la cuenta tú: si cada paciente nuevo te deja 150-250€ y una web que falla te cuesta 2-3 pacientes al mes, son 300-750€/mes que se van al de al lado. El ${planRef} cuesta bastante menos. La cuenta sale sola — y tú conoces tu ticket real mejor que yo.`,
    `Fes el compte tu: si cada pacient nou et deixa 150-250€ i un web que falla et costa 2-3 pacients al mes, són 300-750€/mes que se'n van al del costat. El ${planRef} costa bastant menys. El compte surt sol — i tu coneixes el teu ticket real millor que jo.`,
    `Do the math yourself: if each new patient leaves you €150-250 and a failing website costs you 2-3 patients a month, that's €300-750/month going to the clinic next door. The ${planRef} costs far less. The math does itself — and you know your real average ticket better than I do.`,
    `Fai il conto tu: se ogni nuovo paziente ti lascia 150-250 € e un sito che fallisce ti costa 2-3 pazienti al mese, sono 300-750 €/mese che vanno dal vicino. Il ${planRef} costa molto meno. Il conto torna da solo — e tu conosci il tuo ticket reale meglio di me.`,
    `Rechne selbst: Wenn dir jeder neue Patient 150–250 € bringt und eine fehlerhafte Website dich 2–3 Patienten im Monat kostet, sind das 300–750 €/Monat, die zum Nachbarn gehen. Der ${planRef} kostet weit weniger. Die Rechnung geht von selbst auf — und du kennst deinen echten Durchschnitt besser als ich.`,
    `Fais le calcul toi-même : si chaque nouveau patient te laisse 150-250 € et qu'un site défaillant te coûte 2-3 patients par mois, c'est 300-750 €/mois qui partent chez le voisin. Le ${planRef} coûte bien moins. Le calcul se fait tout seul — et tu connais ton panier moyen réel mieux que moi.`);
}

/** Bloque personal EN TEXTO PLANO (conversacional, sin plantilla). */
export function bloquePersonalLead(lead: Lead, lang: Lang): { asunto: string; texto: string } {
  const nombre = String(lead.nombre ?? "").trim();
  const informe = (lead.informe ?? {}) as Record<string, unknown>;
  const tipo = String(informe.tipo ?? "");
  const scores = (lead.scores ?? {}) as Record<string, unknown>;
  const perfil = String(lead.perfil ?? "");
  const marcas = Array.isArray(lead.marcas) ? lead.marcas.map(String) : [];
  const dominio = String((informe as Record<string, unknown>).url ?? lead.web_url ?? "").replace(/^https?:\/\//, "");
  const score = typeof scores.global === "number" ? scores.global : Number(lead.nota_test ?? NaN);
  const plan = (informe.plan ?? {}) as Record<string, unknown>;
  const combo = String(perfil || (plan.combo ?? ""));
  const comboNombre = String(plan.comboNombre ?? "");
  const setup = String(plan.setup ?? "");
  const mensual = plan.mensual ? ` + ${String(plan.mensual)}` : "";
  const saludo = nombre
    ? tr(lang, `Hola ${nombre},`, `Hola ${nombre},`, `Hi ${nombre},`, `Ciao ${nombre},`, `Hallo ${nombre},`, `Salut ${nombre},`)
    : tr(lang, "Hola,", "Hola,", "Hi,", "Ciao,", "Hallo,", "Salut,");

  let asunto = "";
  let cuerpo = "";

  if (tipo === "diagnostico" || !Number.isNaN(score)) {
    const peor = peorCategoria(scores);
    const clave = peor?.clave ?? "seo";
    const nota = Number.isNaN(score) ? "—" : `${score}/100`;
    asunto = tr(lang,
      `Tu web (${dominio || "del diagnóstico"}) sacó ${nota} — la cuenta que sale`,
      `El teu web (${dominio || "del diagnòstic"}) va treure ${nota} — el compte que surt`,
      `Your website (${dominio || "from the diagnostic"}) scored ${nota} — the math that follows`,
      `Il tuo sito (${dominio || "dalla diagnosi"}) ha preso ${nota} — il conto che viene`,
      `Deine Website (${dominio || "aus der Diagnose"}) erreichte ${nota} — die Rechnung, die folgt`,
      `Ton site (${dominio || "du diagnostic"}) a obtenu ${nota} — le calcul qui suit`);
    cuerpo = tr(lang,
      `Tu web (${dominio || "la que analizamos"}) sacó ${nota} en el diagnóstico. Lo que más la lastra es ${nombreCategoria(lang, clave)}.\n\nY aquí va un dato: ${datoSector(lang, clave)}\n\n${cuentaValor(lang, "el plan B (400€ + 100€/mes)", rangoPresupuesto(marcas))}\n\nSi quieres, te lo cuento en plata por WhatsApp y vemos por dónde empezar.`,
      `El teu web (${dominio || "el que vam analitzar"}) va treure ${nota} al diagnòstic. El que més el lastra és ${nombreCategoria(lang, clave)}.\n\nI aquí va una dada: ${datoSector(lang, clave)}\n\n${cuentaValor(lang, "el pla B (400€ + 100€/mes)", rangoPresupuesto(marcas))}\n\nSi vols, t'ho explico en cristià per WhatsApp i veiem per on començar.`,
      `Your website (${dominio || "the one we analysed"}) scored ${nota} in the diagnostic. What drags it down most is ${nombreCategoria(lang, clave)}.\n\nAnd here's a fact: ${datoSector(lang, clave)}\n\n${cuentaValor(lang, "plan B (€400 + €100/month)", rangoPresupuesto(marcas))}\n\nIf you want, I'll walk you through it on WhatsApp and we'll see where to start.`,
      `Il tuo sito (${dominio || "quello che abbiamo analizzato"}) ha preso ${nota} nella diagnosi. Ciò che lo trascina di più è ${nombreCategoria(lang, clave)}.\n\nEd ecco un dato: ${datoSector(lang, clave)}\n\n${cuentaValor(lang, "il piano B (400 € + 100 €/mese)", rangoPresupuesto(marcas))}\n\nSe vuoi, te lo spiego su WhatsApp e vediamo da dove iniziare.`,
      `Deine Website (${dominio || "die wir analysiert haben"}) erreichte in der Diagnose ${nota}. Was sie am meisten bremst, ist ${nombreCategoria(lang, clave)}.\n\nUnd hier eine Zahl: ${datoSector(lang, clave)}\n\n${cuentaValor(lang, "Plan B (400 € + 100 €/Monat)", rangoPresupuesto(marcas))}\n\nWenn du willst, erkläre ich es dir auf WhatsApp und wir schauen, wo wir anfangen.`,
      `Ton site (${dominio || "celui que nous avons analysé"}) a obtenu ${nota} au diagnostic. Ce qui le freine le plus, c'est ${nombreCategoria(lang, clave)}.\n\nEt voici un chiffre : ${datoSector(lang, clave)}\n\n${cuentaValor(lang, "le plan B (400 € + 100 €/mois)", rangoPresupuesto(marcas))}\n\nSi tu veux, je te l'explique sur WhatsApp et on voit par où commencer.`);
  } else if (perfil || tipo === "calculadora") {
    asunto = tr(lang,
      `Tu plan ${combo} — la cuenta que sale`,
      `El teu pla ${combo} — el compte que surt`,
      `Your plan ${combo} — the math that follows`,
      `Il tuo piano ${combo} — il conto che viene`,
      `Dein Plan ${combo} — die Rechnung, die folgt`,
      `Ton plan ${combo} — le calcul qui suit`);
    const contado = marcas.slice(0, 2).join(", ");
    cuerpo = tr(lang,
      `Calculaste el plan ${combo}${comboNombre ? ` — ${comboNombre}` : ""} (${setup}${mensual}).${contado ? ` Me contaste que ${contado.toLowerCase()}.` : ""}\n\nPor si te sirve, un dato: ${datoSector(lang, "seo")}\n\n${cuentaValor(lang, `${combo}`, rangoPresupuesto(marcas))}\n\nSi te queda alguna duda, escríbeme por WhatsApp y te lo cuento en plata.`,
      `Vas calcular el pla ${combo}${comboNombre ? ` — ${comboNombre}` : ""} (${setup}${mensual}).${contado ? ` Em vas explicar que ${contado.toLowerCase()}.` : ""}\n\nPer si et serveix, una dada: ${datoSector(lang, "seo")}\n\n${cuentaValor(lang, `${combo}`, rangoPresupuesto(marcas))}\n\nSi et queda algun dubte, escriu-me per WhatsApp i t'ho explico en cristià.`,
      `You calculated plan ${combo}${comboNombre ? ` — ${comboNombre}` : ""} (${setup}${mensual}).${contado ? ` You told me that ${contado.toLowerCase()}.` : ""}\n\nIn case it helps, one fact: ${datoSector(lang, "seo")}\n\n${cuentaValor(lang, `${combo}`, rangoPresupuesto(marcas))}\n\nIf you have any doubt left, write to me on WhatsApp and I'll tell you in plain words.`,
      `Hai calcolato il piano ${combo}${comboNombre ? ` — ${comboNombre}` : ""} (${setup}${mensual}).${contado ? ` Mi hai raccontato che ${contado.toLowerCase()}.` : ""}\n\nNel caso ti serva, un dato: ${datoSector(lang, "seo")}\n\n${cuentaValor(lang, `${combo}`, rangoPresupuesto(marcas))}\n\nSe ti resta qualche dubbio, scrivimi su WhatsApp e te lo spiego in parole semplici.`,
      `Du hast Plan ${combo}${comboNombre ? ` — ${comboNombre}` : ""} berechnet (${setup}${mensual}).${contado ? ` Du hast mir erzählt, dass ${contado.toLowerCase()}.` : ""}\n\nFalls es hilft, eine Zahl: ${datoSector(lang, "seo")}\n\n${cuentaValor(lang, `${combo}`, rangoPresupuesto(marcas))}\n\nWenn dir eine Frage bleibt, schreib mir auf WhatsApp und ich erkläre es dir in klaren Worten.`,
      `Tu as calculé le plan ${combo}${comboNombre ? ` — ${comboNombre}` : ""} (${setup}${mensual}).${contado ? ` Tu m'as raconté que ${contado.toLowerCase()}.` : ""}\n\nAu cas où ça t'aide, un chiffre : ${datoSector(lang, "seo")}\n\n${cuentaValor(lang, `${combo}`, rangoPresupuesto(marcas))}\n\nS'il te reste un doute, écris-moi sur WhatsApp et je t'explique simplement.`);
  } else {
    asunto = tr(lang,
      `Un dato que puede servirte — WebProDev`,
      `Una dada que et pot servir — WebProDev`,
      `A fact that may help — WebProDev`,
      `Un dato che può esserti utile — WebProDev`,
      `Eine Zahl, die dir helfen kann — WebProDev`,
      `Un chiffre qui peut t'aider — WebProDev`);
    cuerpo = tr(lang,
      `Este correo te llega porque pediste información en webprodev.eu. Por si te sirve, un dato: ${datoSector(lang, "seo")}\n\nSi quieres, escríbeme por WhatsApp y vemos tu caso en plata. Sin compromiso.`,
      `Aquest correu et ve perquè vas demanar informació a webprodev.eu. Per si et serveix, una dada: ${datoSector(lang, "seo")}\n\nSi vols, escriu-me per WhatsApp i veiem el teu cas en cristià. Sense compromís.`,
      `This email reaches you because you asked for information on webprodev.eu. In case it helps, one fact: ${datoSector(lang, "seo")}\n\nIf you want, write to me on WhatsApp and we'll look at your case in plain words. No strings.`,
      `Questa e-mail ti arriva perché hai chiesto informazioni su webprodev.eu. Nel caso ti serva, un dato: ${datoSector(lang, "seo")}\n\nSe vuoi, scrivimi su WhatsApp e vediamo il tuo caso in parole semplici. Senza impegno.`,
      `Diese E-Mail erreicht dich, weil du auf webprodev.eu Informationen angefragt hast. Falls es hilft, eine Zahl: ${datoSector(lang, "seo")}\n\nWenn du willst, schreib mir auf WhatsApp und wir schauen uns deinen Fall in klaren Worten an. Unverbindlich.`,
      `Cet e-mail t'arrive parce que tu as demandé des informations sur webprodev.eu. Au cas où ça t'aide, un chiffre : ${datoSector(lang, "seo")}\n\nSi tu veux, écris-moi sur WhatsApp et on regarde ton cas simplement. Sans engagement.`);
  }

  return { asunto, texto: `${saludo} ${cuerpo}` };
}
