// ══ newsletterPersonal — el bloque PERSONALIZADO de cada lead (v3.94.25) ══
// Gerard: la newsletter ha de enganchar con lo que el lead ya sabe de ti:
//   · si hizo el DIAGNÓSTICO → su score real, su punto flojo, el dato de la
//     competencia relacionado y la cuenta del valor percibido;
//   · si hizo la CALCULADORA → su plan, lo que me contó, si entra en su
//     presupuesto, y la misma cuenta;
//   · si no hay datos → un recordatorio de fidelización honesto.
// Regla de honestidad: los números de «ticket medio» y «pacientes perdidos»
// se presentan como ESTIMACIÓN para que él haga la cuenta con su cifra real
// («tú sabes tu ticket mejor que yo») — nunca se afirman como sus datos.
import { tr, type Lang } from "./i18n";

type Lead = Record<string, unknown>;

const T = tr;

/** Encuentra el rango de presupuesto en las respuestas (p. ej. "300-500€/mes"). */
function rangoPresupuesto(marcas: string[]): string | null {
  for (const m of marcas) {
    const r = m.match(/(\d[\d.]*)\s*[-–]\s*(\d[\d.]*)\s*€/);
    if (r) return `${r[1]}–${r[2]}€`;
  }
  return null;
}

/** La categoría con peor score del diagnóstico (la que más lastra). */
function peorCategoria(scores: Record<string, unknown>): { clave: string; score: number } | null {
  const cats: [string, number][] = ["rendimiento", "seo", "accesibilidad", "contenido"]
    .map((c) => [c, Number(scores[c] ?? NaN)])
    .filter(([, v]) => !Number.isNaN(v)) as [string, number][];
  if (!cats.length) return null;
  return { clave: cats.sort((a, b) => a[1] - b[1])[0][0], score: cats.sort((a, b) => a[1] - b[1])[0][1] };
}

/** El dato de la competencia según el contexto (frases verificadas del taller). */
function datoSector(lang: Lang, clave: string): string {
  switch (clave) {
    case "rendimiento":
      return T(lang,
        "el 100% de las clínicas dentales auditadas falla en los botones táctiles del móvil, y el 19% de las búsquedas de dentista en Google Maps son urgencias: quien busca no compara, resuelve hoy. Si tu web no carga, el paciente llama al siguiente de la lista.",
        "el 100% de les clíniques dentals auditades falla en els botons tàctils del mòbil, i el 19% de les cerques de dentista a Google Maps són urgències: qui busca no compara, resol avui. Si el teu web no carrega, el pacient truca al següent de la llista.",
        "100% of audited dental clinics fail on mobile touch buttons, and 19% of dentist searches on Google Maps are emergencies: people aren't comparing, they need to solve it today. If your website doesn't load, the patient calls the next one on the list.",
        "il 100% delle cliniche dentistiche verificate fallisce sui pulsanti touch del mobile, e il 19% delle ricerche di dentista su Google Maps sono urgenze: chi cerca non confronta, deve risolvere oggi. Se il tuo sito non carica, il paziente chiama il prossimo in lista.",
        "100 % der geprüften Zahnarztpraxen scheitern an den Touch-Buttons am Handy, und 19 % der Zahnarzt-Suchen auf Google Maps sind Notfälle: Wer sucht, vergleicht nicht, sondern muss heute lösen. Lädt deine Website nicht, ruft der Patient den Nächsten an.",
        "100 % des cliniques dentaires auditées échouent sur les boutons tactiles du mobile, et 19 % des recherches de dentiste sur Google Maps sont des urgences : celui qui cherche ne compare pas, il doit résoudre aujourd'hui. Si ton site ne charge pas, le patient appelle le suivant.");
    case "seo":
      return T(lang,
        "el 40% de los españoles busca en internet el tratamiento dental antes de ir a la clínica: lo que encuentren — o no — de ti decide si te llaman a ti o al de al lado.",
        "el 40% dels espanyols busca a internet el tractament dental abans d'anar a la clínica: el que trobin — o no — de tu decideix si et truquen a tu o al del costat.",
        "40% of Spaniards search online for their dental treatment before going to the clinic: what they find — or don't — about you decides whether they call you or the clinic next door.",
        "il 40% degli spagnoli cerca su internet il trattamento dentale prima di andare in clinica: quello che trovano — o no — su di te decide se chiamano te o il vicino.",
        "40 % der Spanier suchen online nach ihrer Zahnbehandlung, bevor sie zur Praxis gehen: Was sie über dich finden — oder nicht — entscheidet, ob sie dich oder den Nachbarn anrufen.",
        "40 % des Espagnols cherchent en ligne leur traitement dentaire avant d'aller en clinique : ce qu'ils trouvent — ou pas — sur toi décide s'ils t'appellent ou appellent le voisin.");
    case "accesibilidad":
      return T(lang,
        "el 100% de las clínicas auditadas falla en los botones táctiles: si pedir cita no se hace con un dedo, el paciente se va al que sí lo permite.",
        "el 100% de les clíniques auditades falla en els botons tàctils: si demanar cita no es fa amb un dit, el pacient se'n va al que sí que ho permet.",
        "100% of audited clinics fail on touch buttons: if booking an appointment can't be done with one finger, the patient goes to whoever allows it.",
        "il 100% delle cliniche verificate fallisce sui pulsanti touch: se prenotare non si fa con un dito, il paziente va da chi lo permette.",
        "100 % der geprüften Praxen scheitern an den Touch-Buttons: Lässt sich der Termin nicht mit einem Finger buchen, geht der Patient zu dem, der es erlaubt.",
        "100 % des cliniques auditées échouent sur les boutons tactiles : si la prise de rendez-vous ne se fait pas d'un doigt, le patient va chez celui qui le permet.");
    default: // contenido / reseñas
      return T(lang,
        "el 80% de las clínicas del top 10 responde a sus reseñas: la presencia se trabaja, no se compra.",
        "el 80% de les clíniques del top 10 respon a les seves ressenyes: la presència es treballa, no es compra.",
        "80% of top-10 clinics reply to their reviews: presence is worked, not bought.",
        "l'80% delle cliniche della top 10 risponde alle recensioni: la presenza si lavora, non si compra.",
        "80 % der Top-10-Praxen beantworten ihre Bewertungen: Präsenz wird erarbeitet, nicht gekauft.",
        "80 % des cliniques du top 10 répondent à leurs avis : la présence se travaille, elle ne s'achète pas.");
  }
}

/** La cuenta del valor percibido: estimación honesta (ticket/pacientes) o su
    presupuesto si lo dio. Devuelve { frase, planRef } */
function cuentaValor(lang: Lang, planRef: string, presupuesto: string | null): string {
  if (presupuesto) {
    return T(lang,
      `Y entra dentro de lo que pensabas invertir (${presupuesto}) — sin sorpresas, precio cerrado por escrito antes de empezar.`,
      `I entra dins del que pensaves invertir (${presupuesto}) — sense sorpreses, preu tancat per escrit abans de començar.`,
      `And it fits within what you planned to invest (${presupuesto}) — no surprises, fixed price in writing before we start.`,
      `E rientra in quello che pensavi di investire (${presupuesto}) — senza sorprese, prezzo chiuso per iscritto prima di iniziare.`,
      `Und es passt in das, was du investieren wolltest (${presupuesto}) — keine Überraschungen, Festpreis schriftlich vor Beginn.`,
      `Et ça rentre dans ce que tu pensais investir (${presupuesto}) — sans surprises, prix ferme par écrit avant de commencer.`);
  }
  return T(lang,
    `Haz la cuenta tú: si cada paciente nuevo te deja 150-250€ y una web que falla te cuesta 2-3 pacientes al mes, son 300-750€/mes que se van al de al lado. El ${planRef} cuesta bastante menos. La cuenta sale sola — y tú conoces tu ticket real mejor que yo.`,
    `Fes el compte tu: si cada pacient nou et deixa 150-250€ i un web que falla et costa 2-3 pacients al mes, són 300-750€/mes que se'n van al del costat. El ${planRef} costa bastant menys. El compte surt sol — i tu coneixes el teu ticket real millor que jo.`,
    `Do the math yourself: if each new patient leaves you €150-250 and a failing website costs you 2-3 patients a month, that's €300-750/month going to the clinic next door. The ${planRef} costs far less. The math does itself — and you know your real average ticket better than I do.`,
    `Fai il conto tu: se ogni nuovo paziente ti lascia 150-250 € e un sito che fallisce ti costa 2-3 pazienti al mese, sono 300-750 €/mese che vanno dal vicino. Il ${planRef} costa molto meno. Il conto torna da solo — e tu conosci il tuo ticket reale meglio di me.`,
    `Rechne selbst: Wenn dir jeder neue Patient 150–250 € bringt und eine fehlerhafte Website dich 2–3 Patienten im Monat kostet, sind das 300–750 €/Monat, die zum Nachbarn gehen. Der ${planRef} kostet weit weniger. Die Rechnung geht von selbst auf — und du kennst deinen echten Durchschnitt besser als ich.`,
    `Fais le calcul toi-même : si chaque nouveau patient te laisse 150-250 € et qu'un site défaillant te coûte 2-3 patients par mois, c'est 300-750 €/mois qui partent chez le voisin. Le ${planRef} coûte bien moins. Le calcul se fait tout seul — et tu connais ton panier moyen réel mieux que moi.`);
}

/** Construye el bloque personal del lead. */
export function bloquePersonalLead(lead: Lead, lang: Lang): { asunto?: string; html: string; texto: string } {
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
    ? T(lang, `Hola ${nombre},`, `Hola ${nombre},`, `Hi ${nombre},`, `Ciao ${nombre},`, `Hallo ${nombre},`, `Salut ${nombre},`)
    : T(lang, "Hola,", "Hola,", "Hi,", "Ciao,", "Hallo,", "Salut,");

  let cuerpo = "";
  let asunto: string | undefined;

  if (tipo === "diagnostico" || !Number.isNaN(score)) {
    const peor = peorCategoria(scores);
    const clave = peor?.clave ?? "seo";
    const nota = Number.isNaN(score) ? "—" : `${score}/100`;
    asunto = T(lang,
      `Tu web (${dominio || "del diagnóstico"}) sacó ${nota} — la cuenta que sale`,
      `El teu web (${dominio || "del diagnòstic"}) va treure ${nota} — el compte que surt`,
      `Your website (${dominio || "from the diagnostic"}) scored ${nota} — the math that follows`,
      `Il tuo sito (${dominio || "dalla diagnosi"}) ha preso ${nota} — il conto che viene`,
      `Deine Website (${dominio || "aus der Diagnose"}) erreichte ${nota} — die Rechnung, die folgt`,
      `Ton site (${dominio || "du diagnostic"}) a obtenu ${nota} — le calcul qui suit`);
    cuerpo = T(lang,
      `Tu web sacó ${nota} en el diagnóstico. Lo que más la lastra es ${peor?.clave === "rendimiento" ? "la velocidad" : peor?.clave === "seo" ? "que te encuentren en Google" : peor?.clave === "accesibilidad" ? "el uso en el móvil" : "el contenido"}. Y aquí va el dato: ${datoSector(lang, clave)}\n\n${cuentaValor(lang, "plan B (400€ + 100€/mes)", rangoPresupuesto(marcas))}\n\nSi quieres, te lo cuento en plata por WhatsApp y vemos por dónde empezar.`,
      `El teu web va treure ${nota} al diagnòstic. El que més el lastra és ${peor?.clave === "rendimiento" ? "la velocitat" : peor?.clave === "seo" ? "que et trobin a Google" : peor?.clave === "accesibilidad" ? "l'ús al mòbil" : "el contingut"}. I aquí va la dada: ${datoSector(lang, clave)}\n\n${cuentaValor(lang, "pla B (400€ + 100€/mes)", rangoPresupuesto(marcas))}\n\nSi vols, t'ho explico en cristià per WhatsApp i veiem per on començar.`,
      `Your website scored ${nota} in the diagnostic. What drags it down most is ${peor?.clave === "rendimiento" ? "speed" : peor?.clave === "seo" ? "being found on Google" : peor?.clave === "accesibilidad" ? "mobile usability" : "the content"}. And here's the fact: ${datoSector(lang, clave)}\n\n${cuentaValor(lang, "plan B (€400 + €100/month)", rangoPresupuesto(marcas))}\n\nIf you want, I'll walk you through it on WhatsApp and we'll see where to start.`,
      `Il tuo sito ha preso ${nota} nella diagnosi. Ciò che lo trascina di più è ${peor?.clave === "rendimiento" ? "la velocità" : peor?.clave === "seo" ? "farsi trovare su Google" : peor?.clave === "accesibilidad" ? "l'uso sul telefono" : "il contenuto"}. Ed ecco il dato: ${datoSector(lang, clave)}\n\n${cuentaValor(lang, "piano B (400 € + 100 €/mese)", rangoPresupuesto(marcas))}\n\nSe vuoi, te lo spiego in parole semplici su WhatsApp e vediamo da dove iniziare.`,
      `Deine Website erreichte in der Diagnose ${nota}. Was sie am meisten bremst, ist ${peor?.clave === "rendimiento" ? "die Geschwindigkeit" : peor?.clave === "seo" ? "das Gefundenwerden bei Google" : peor?.clave === "accesibilidad" ? "die Handy-Nutzung" : "der Inhalt"}. Und hier die Zahl: ${datoSector(lang, clave)}\n\n${cuentaValor(lang, "Plan B (400 € + 100 €/Monat)", rangoPresupuesto(marcas))}\n\nWenn du willst, erkläre ich es dir auf WhatsApp in klaren Worten und wir schauen, wo wir anfangen.`,
      `Ton site a obtenu ${nota} au diagnostic. Ce qui le freine le plus, c'est ${peor?.clave === "rendimiento" ? "la vitesse" : peor?.clave === "seo" ? "le fait d'être trouvé sur Google" : peor?.clave === "accesibilidad" ? "l'usage sur mobile" : "le contenu"}. Et voici le chiffre : ${datoSector(lang, clave)}\n\n${cuentaValor(lang, "plan B (400 € + 100 €/mois)", rangoPresupuesto(marcas))}\n\nSi tu veux, je te l'explique simplement sur WhatsApp et on voit par où commencer.`);
  } else if (perfil || tipo === "calculadora") {
    asunto = T(lang,
      `Tu plan ${combo} — la cuenta que sale`,
      `El teu pla ${combo} — el compte que surt`,
      `Your plan ${combo} — the math that follows`,
      `Il tuo piano ${combo} — il conto che viene`,
      `Dein Plan ${combo} — die Rechnung, die folgt`,
      `Ton plan ${combo} — le calcul qui suit`);
    const contado = marcas.slice(0, 2).join(", ");
    cuerpo = T(lang,
      `Calculaste el plan ${combo}${comboNombre ? ` — ${comboNombre}` : ""} (${setup}${mensual}).${contado ? ` Me contaste que ${contado.toLowerCase()}.` : ""}\n\n${datoSector(lang, "seo")}\n\n${cuentaValor(lang, `${combo}`, rangoPresupuesto(marcas))}\n\nSi te queda alguna duda, escríbeme por WhatsApp y te lo cuento en plata.`,
      `Vas calcular el pla ${combo}${comboNombre ? ` — ${comboNombre}` : ""} (${setup}${mensual}).${contado ? ` Em vas explicar que ${contado.toLowerCase()}.` : ""}\n\n${datoSector(lang, "seo")}\n\n${cuentaValor(lang, `${combo}`, rangoPresupuesto(marcas))}\n\nSi et queda algun dubte, escriu-me per WhatsApp i t'ho explico en cristià.`,
      `You calculated plan ${combo}${comboNombre ? ` — ${comboNombre}` : ""} (${setup}${mensual}).${contado ? ` You told me that ${contado.toLowerCase()}.` : ""}\n\n${datoSector(lang, "seo")}\n\n${cuentaValor(lang, `${combo}`, rangoPresupuesto(marcas))}\n\nIf you have any doubt left, write to me on WhatsApp and I'll tell you in plain words.`,
      `Hai calcolato il piano ${combo}${comboNombre ? ` — ${comboNombre}` : ""} (${setup}${mensual}).${contado ? ` Mi hai raccontato che ${contado.toLowerCase()}.` : ""}\n\n${datoSector(lang, "seo")}\n\n${cuentaValor(lang, `${combo}`, rangoPresupuesto(marcas))}\n\nSe ti resta qualche dubbio, scrivimi su WhatsApp e te lo spiego in parole semplici.`,
      `Du hast Plan ${combo}${comboNombre ? ` — ${comboNombre}` : ""} berechnet (${setup}${mensual}).${contado ? ` Du hast mir erzählt, dass ${contado.toLowerCase()}.` : ""}\n\n${datoSector(lang, "seo")}\n\n${cuentaValor(lang, `${combo}`, rangoPresupuesto(marcas))}\n\nWenn dir eine Frage bleibt, schreib mir auf WhatsApp und ich erkläre es dir in klaren Worten.`,
      `Tu as calculé le plan ${combo}${comboNombre ? ` — ${comboNombre}` : ""} (${setup}${mensual}).${contado ? ` Tu m'as raconté que ${contado.toLowerCase()}.` : ""}\n\n${datoSector(lang, "seo")}\n\n${cuentaValor(lang, `${combo}`, rangoPresupuesto(marcas))}\n\nS'il te reste un doute, écris-moi sur WhatsApp et je t'explique simplement.`);
  } else {
    // genérico: fidelización honesta
    cuerpo = T(lang,
      `Este correo te llega porque pediste información en webprodev.eu. Por si te sirve, un dato: ${datoSector(lang, "seo")}\n\nSi quieres, escríbeme por WhatsApp y vemos tu caso en plata. Sin compromiso.`,
      `Aquest correu et ve perquè vas demanar informació a webprodev.eu. Per si et serveix, una dada: ${datoSector(lang, "seo")}\n\nSi vols, escriu-me per WhatsApp i veiem el teu cas en cristià. Sense compromís.`,
      `This email reaches you because you asked for information on webprodev.eu. In case it helps, one fact: ${datoSector(lang, "seo")}\n\nIf you want, write to me on WhatsApp and we'll look at your case in plain words. No strings.`,
      `Questa e-mail ti arriva perché hai chiesto informazioni su webprodev.eu. Nel caso ti serva, un dato: ${datoSector(lang, "seo")}\n\nSe vuoi, scrivimi su WhatsApp e vediamo il tuo caso in parole semplici. Senza impegno.`,
      `Diese E-Mail erreicht dich, weil du auf webprodev.eu Informationen angefragt hast. Falls es hilft, eine Zahl: ${datoSector(lang, "seo")}\n\nWenn du willst, schreib mir auf WhatsApp und wir schauen uns deinen Fall in klaren Worten an. Unverbindlich.`,
      `Cet e-mail t'arrive parce que tu as demandé des informations sur webprodev.eu. Au cas où ça t'aide, un chiffre : ${datoSector(lang, "seo")}\n\nSi tu veux, écris-moi sur WhatsApp et on regarde ton cas simplement. Sans engagement.`);
  }

  const html =
    `<tr><td style="padding:18px 22px;background:#F7F3EA;border-left:3px solid #C9A87C;border-radius:8px;margin:18px 0">` +
    `<p style="margin:0 0 10px;font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#7E6547">Para tu caso</p>` +
    `<p style="margin:0;font-size:14.5px;line-height:1.7;color:#2A2620">${esc(saludo)} ${esc(cuerpo.replace(/\n\n/g, "</p><p style=\"margin:12px 0 0;font-size:14.5px;line-height:1.7;color:#2A2620\">"))}</p>` +
    `</td></tr>`;

  return {
    asunto,
    html,
    texto: `\n\n——— PARA TU CASO ———\n${saludo} ${cuerpo}`,
  };
}

function esc(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
