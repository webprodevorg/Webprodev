"use client";
/* Dental — v3.86 (Gerard): el copy ORIENTADO al nicho de clínicas dentales,
   con métricas reales verificadas y enlazadas a sus fuentes (nada de humo).
   Sistema de la casa: inseguridad → solución → autoridad → artesanal.
   Datos (verificados 14-ago-2026):
   · 3.675 clínicas dentales autorizadas en Cataluña (Generalitat, 2026);
     el 100% de las auditadas falla en botones táctiles de móvil; score
     medio 71,6/100. (GGC, censo 2026)
   · Solo el 52% de la población va al dentista de forma periódica; el 43%
     de los adultos no ha ido en el último año. (Proclinic/INE + Consejo
     General de Dentistas)
   · El 40% de los españoles busca en internet el tratamiento dental antes
     de ir («Doctor Google»). (Estudio Sanitas)
   · El 19% de las búsquedas de dentista en Google Maps son urgencias:
     quien busca no compara, necesita resolver YA. (Estudio de 100 clínicas)
   · Responder a las reseñas: 80% de las clínicas del top 10 lo hace vs
     65% en las que no aparecen. (Ídem)
   Regla del taller: se cita la fuente y la fecha; si algo cambia, se corrige. */
import Link from "next/link";
import { Reveal, WordReveal } from "./fx";
import { useLang, useLocalized } from "@/lib/useLang";
import { tr, pick6, type Tup6 } from "@/lib/i18n";

const PASOS = [
  {
    n: "01",
    t: ["La urgencia que llama a las 23h", "L'urgència que truca a les 23h", "The emergency that calls at 11pm", "L'urgenza che chiama alle 23", "Der Notfall, der um 23 Uhr anruft", "L'urgence qui appelle à 23 h"],
    pasa: ["El 19% de las búsquedas de dentista en Google Maps son urgencias: quien busca no compara, necesita resolver hoy.", "El 19% de les cerques de dentista a Google Maps són urgències: qui busca no compara, necessita resoldre avui.", "19% of dentist searches on Google Maps are emergencies: people aren't comparing, they need to solve it today.", "Il 19% delle ricerche di dentista su Google Maps sono urgenze: chi cerca non confronta, deve risolvere oggi.", "19 % der Zahnarzt-Suchen auf Google Maps sind Notfälle: Wer sucht, vergleicht nicht, sondern muss heute lösen.", "19 % des recherches de dentiste sur Google Maps sont des urgences : celui qui cherche ne compare pas, il doit résoudre aujourd'hui."],
    cuesta: ["Si tu web no contesta a las 23h, el paciente con dolor no espera a mañana: llama al siguiente de la lista. Y ese no eres tú.", "Si el teu web no contesta a les 23h, el pacient amb dolor no espera a demà: truca al següent de la llista. I aquest no ets tu.", "If your website doesn't answer at 11pm, the patient in pain won't wait until morning: they call the next one on the list. And that isn't you.", "Se il tuo sito non risponde alle 23, il paziente con dolore non aspetta domani: chiama il prossimo in lista. E quel prossimo non sei tu.", "Wenn deine Website um 23 Uhr nicht antwortet, wartet der Patient mit Schmerzen nicht bis morgen: Er ruft den Nächsten auf der Liste an. Und der bist nicht du.", "Si ton site ne répond pas à 23 h, le patient qui souffre n'attend pas demain : il appelle le suivant sur la liste. Et ce suivant, ce n'est pas toi."],
  },
  {
    n: "02",
    t: ["El paciente busca antes de venir", "El pacient busca abans de venir", "Patients search before they come", "Il paziente cerca prima di venire", "Patienten suchen, bevor sie kommen", "Le patient cherche avant de venir"],
    pasa: ["El 40% de los españoles busca en internet el tratamiento dental antes de ir a la clínica.", "El 40% dels espanyols busca a internet el tractament dental abans d'anar a la clínica.", "40% of Spaniards search online for their dental treatment before going to the clinic.", "Il 40% degli spagnoli cerca su internet il trattamento dentale prima di andare in clinica.", "40 % der Spanier suchen vor dem Klinikbesuch online nach ihrer Zahnbehandlung.", "40 % des Espagnols cherchent en ligne leur traitement dentaire avant d'aller en clinique."],
    cuesta: ["Lo que encuentren — o no — sobre tu clínica decide si el teléfono te suena a ti o a tu competencia. Así de simple.", "El que trobin — o no — sobre la teva clínica decideix si el telèfon et sona a tu o a la teva competència. Així de simple.", "What people find — or don't — about your clinic decides whether your phone rings or your competitor's. Simple as that.", "Quello che trovano — o no — sulla tua clinica decide se squilla il tuo telefono o quello del tuo concorrente. Tutto qui.", "Was sie über deine Praxis finden — oder nicht — entscheidet, ob dein Telefon klingelt oder das deines Wettbewerbers. So einfach ist das.", "Ce que les gens trouvent — ou pas — sur ta clinique décide si ton téléphone sonne ou celui de ton concurrent. C'est aussi simple que ça."],
  },
  {
    n: "03",
    t: ["La web que falla justo en el móvil", "El web que falla just al mòbil", "The website that fails on mobile", "Il sito che fallisce proprio sul mobile", "Die Website, die genau am Handy scheitert", "Le site qui échoue justement sur mobile"],
    pasa: ["El 100% de las clínicas dentales auditadas falla en los botones táctiles de móvil. Score medio: 71,6/100.", "El 100% de les clíniques dentals auditades falla en els botons tàctils de mòbil. Puntuació mitjana: 71,6/100.", "100% of audited dental clinics fail on mobile touch targets. Average score: 71.6/100.", "Il 100% delle cliniche dentistiche verificate fallisce sui pulsanti touch del mobile. Punteggio medio: 71,6/100.", "100 % der geprüften Zahnarztpraxen scheitern an den Touch-Zielen am Handy. Durchschnitt: 71,6/100.", "100 % des cliniques dentaires auditées échouent sur les cibles tactiles du mobile. Score moyen : 71,6/100."],
    cuesta: ["Tus pacientes buscan y reservan desde el móvil. Si pedir cita no se hace con un dedo, el que sí lo permite se lleva al paciente.", "Els teus pacients busquen i reserven des del mòbil. Si demanar cita no es fa amb un dit, el que sí que ho permet s'emporta el pacient.", "Your patients search and book from their phone. If booking an appointment can't be done with one finger, whoever allows it takes the patient.", "I tuoi pazienti cercano e prenotano dal telefono. Se prenotare non si fa con un dito, chi lo permette si porta via il paziente.", "Deine Patienten suchen und buchen am Handy. Wenn man den Termin nicht mit einem Finger buchen kann, nimmt der, der es erlaubt, den Patienten mit.", "Tes patients cherchent et réservent depuis leur mobile. Si la prise de rendez-vous ne se fait pas d'un doigt, celui qui le permet emmène le patient."],
  },
] as const;

const FUENTES: { t: Tup6; url: string }[] = [
  {
    t: [
      "3.675 clínicas dentales autorizadas en Cataluña (Registre de centres sanitaris, Generalitat — 2026)",
      "3.675 clíniques dentals autoritzades a Catalunya (Registre de centres sanitaris, Generalitat — 2026)",
      "3,675 authorised dental clinics in Catalonia (Registre de centres sanitaris, Generalitat — 2026)",
      "3.675 cliniche dentistiche autorizzate in Catalogna (Registre de centres sanitaris, Generalitat — 2026)",
      "3.675 zugelassene Zahnarztpraxen in Katalonien (Registre de centres sanitaris, Generalitat — 2026)",
      "3 675 cliniques dentaires autorisées en Catalogne (Registre de centres sanitaris, Generalitat — 2026)",
    ],
    url: "https://administraciodigital.gencat.cat/dades-obertes/dades-obertes-registre-centres-sanitaris/",
  },
  {
    t: [
      "Solo el 52% de la población va al dentista de forma periódica (Proclinic/INE + Consejo General de Dentistas)",
      "Només el 52% de la població va al dentista de forma periòdica (Proclinic/INE + Consell General de Dentistes)",
      "Only 52% of the population visits the dentist regularly (Proclinic/INE + General Council of Dentists)",
      "Solo il 52% della popolazione va dal dentista regolarmente (Proclinic/INE + Consiglio Generale dei Dentisti)",
      "Nur 52 % der Bevölkerung gehen regelmäßig zum Zahnarzt (Proclinic/INE + Generalrat der Zahnärzte)",
      "Seuls 52 % de la population vont régulièrement chez le dentiste (Proclinic/INE + Conseil général des dentistes)",
    ],
    url: "https://isanidad.com/290305/abundancia-de-dentistas-pero-escasez-de-pacientes-en-espana-segun-un-informe-de-proclinic-group/",
  },
  {
    t: [
      "El 40% busca en internet el tratamiento dental antes de ir (Estudio Sanitas)",
      "El 40% busca a internet el tractament dental abans d'anar (Estudi Sanitas)",
      "40% search online for dental treatment before going (Sanitas study)",
      "Il 40% cerca su internet il trattamento dentale prima di andare (studio Sanitas)",
      "40 % suchen vorher online nach der Zahnbehandlung (Sanitas-Studie)",
      "40 % cherchent en ligne le traitement dentaire avant d'y aller (étude Sanitas)",
    ],
    url: "https://www.clinicadentalsimon.com/40-los-espanoles-busca-informacion-internet-tratamiento-dental-se-va-realizar/",
  },
  {
    t: [
      "El 19% de las búsquedas de dentista en Maps son urgencias; responder reseñas distingue al top 10 (estudio de 100 clínicas)",
      "El 19% de les cerques de dentista a Maps són urgències; respondre ressenyes distingeix el top 10 (estudi de 100 clíniques)",
      "19% of dentist searches on Maps are emergencies; replying to reviews sets the top 10 apart (study of 100 clinics)",
      "Il 19% delle ricerche di dentista su Maps sono urgenze; rispondere alle recensioni distingue la top 10 (studio di 100 cliniche)",
      "19 % der Zahnarzt-Suchen auf Maps sind Notfälle; das Beantworten von Bewertungen hebt die Top 10 ab (Studie von 100 Praxen)",
      "19 % des recherches de dentiste sur Maps sont des urgences ; répondre aux avis distingue le top 10 (étude de 100 cliniques)",
    ],
    url: "https://cronicaglobal.elespanol.com/recomendados/20260316/significa-aparecer-google-maps-clinicas-dentales-demuestra/1003742741803_0.html",
  },
];

export default function Dental() {
  const lang = useLang();
  const L = useLocalized();
  return (
    <section id="dental" className="px-6 py-24 md:px-12 md:py-40">
      <div className="mb-14 flex items-baseline justify-between gap-6 border-b border-ink/18 pb-6 md:mb-20">
        <span className="lbl text-ochre">{tr(lang, "n.01 — Para clínicas dentales", "n.01 — Per a clíniques dentals", "n.01 — For dental clinics", "n.01 — Per cliniche dentistiche", "n.01 — Für Zahnarztpraxen", "n.01 — Pour les cliniques dentaires")}</span>
        <span className="lbl hidden text-mute md:block">{tr(lang,
          "el nicho, con datos — no opiniones",
          "el nínxol, amb dades — no opinions",
          "the niche, with data — not opinions",
          "la nicchia, con dati — non opinioni",
          "die Nische, mit Daten — nicht Meinungen",
          "le créneau, avec des données — pas des opinions")}</span>
      </div>

      <h2 className="font-sans font-medium text-h2">
        <WordReveal plain as="span" text={tr(lang, "Tu clínica compite", "La teva clínica competeix", "Your clinic competes", "La tua clinica compete", "Deine Praxis konkurriert", "Ta clinique concurrence")} className="block" />
        <em className="font-serif italic">
          <WordReveal plain as="span" text={tr(lang, "con 3.600 más.", "amb 3.600 més.", "with 3,600 others.", "con altre 3.600.", "mit 3.600 anderen.", "avec 3 600 autres.")} delay={0.18} />
        </em>
      </h2>

      <div className="mt-14 grid gap-12 md:mt-20 md:grid-cols-2 md:gap-16">
        <Reveal>
          <p className="max-w-md font-mono text-[13.5px] leading-relaxed text-mute">
            {tr(lang,
              "En Cataluña hay 3.675 clínicas dentales autorizadas (dato oficial de la Generalitat) y casi todas fallan en lo mismo: el paciente con dolor llama a las 23h, busca en Google antes de venir, y desde el móvil no puede pedir cita con un dedo. El estándar del sector es bajo — cumplirlo es un diferenciador vacante.",
              "A Catalunya hi ha 3.675 clíniques dentals autoritzades (dada oficial de la Generalitat) i gairebé totes fallen en el mateix: el pacient amb dolor truca a les 23h, busca a Google abans de venir, i des del mòbil no pot demanar cita amb un dit. L'estàndard del sector és baix — complir-lo és un diferenciador vacant.",
              "Catalonia has 3,675 authorised dental clinics (official data from the Generalitat) and almost all fail at the same things: the patient in pain calls at 11pm, searches Google before coming, and can't book an appointment with one finger on mobile. The sector's standard is low — meeting it is an open differentiator.",
              "In Catalogna ci sono 3.675 cliniche dentistiche autorizzate (dato ufficiale della Generalitat) e quasi tutte falliscono sulle stesse cose: il paziente con dolore chiama alle 23, cerca su Google prima di venire, e dal telefono non può prenotare con un dito. Lo standard del settore è basso — rispettarlo è un differenziatore libero.",
              "In Katalonien gibt es 3.675 zugelassene Zahnarztpraxen (offizielle Daten der Generalitat) und fast alle scheitern am Gleichen: Der Patient mit Schmerzen ruft um 23 Uhr an, sucht vorher bei Google und kann am Handy keinen Termin mit einem Finger buchen. Der Standard der Branche ist niedrig — ihn zu erfüllen ist ein freies Unterscheidungsmerkmal.",
              "En Catalogne, il y a 3 675 cliniques dentaires autorisées (données officielles de la Generalitat) et presque toutes échouent sur les mêmes points : le patient qui souffre appelle à 23 h, cherche sur Google avant de venir, et ne peut pas prendre rendez-vous d'un doigt sur mobile. Le standard du secteur est bas — le respecter est un différenciateur vacant.")}
          </p>
        </Reveal>

        <div className="space-y-8">
          {PASOS.map((p) => (
            <Reveal key={p.n}>
              <div className="grid grid-cols-12 gap-x-4 border-b border-ink/12 pb-6">
                <span className="lbl col-span-2 pt-1 text-ochre md:col-span-1">{p.n}</span>
                <div className="col-span-10 md:col-span-11">
                  <p className="font-sans text-lg font-medium leading-snug md:text-xl">{pick6(lang, p.t)}</p>
                  <p className="mt-2 font-mono text-[12.5px] leading-relaxed text-ink/85 dark:text-nink/90">
                    <span className="text-ochre">{tr(lang, "lo que pasa · ", "què passa · ", "what happens · ", "cosa succede · ", "was passiert · ", "ce qui se passe · ")}</span>
                    {pick6(lang, p.pasa)}
                  </p>
                  <p className="mt-1 font-mono text-[12.5px] leading-relaxed text-ink/85 dark:text-nink/90">
                    <span className="text-ochre">{tr(lang, "lo que cuesta · ", "què costa · ", "what it costs · ", "cosa costa · ", "was es kostet · ", "ce que ça coûte · ")}</span>
                    {pick6(lang, p.cuesta)}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal className="mt-16 max-w-2xl border-l-2 border-ochre pl-5 md:mt-20">
        <p className="font-mono text-[13.5px] leading-relaxed text-ink/90 dark:text-nink/95">
          {tr(lang,
            "Aquí se arregla: botón de cita online que se toca con un dedo, asistente que contesta a las 23h mientras tu clínica duerme, ficha de Google trabajada y web rápida de verdad — medida con la herramienta pública de Google, delante de ti. Traducción: pacientes que piden cita solos, de noche y de día, y te encuentran a ti antes que al de al lado. El 80% de las clínicas del top 10 responde a sus reseñas; la presencia se trabaja, no se compra.",
            "Aquí s'arregla: botó de cita online que es toca amb un dit, assistent que contesta a les 23h mentre la teva clínica dorm, fitxa de Google treballada i web ràpid de veritat — mesurat amb l'eina pública de Google, davant teu. Traducció: pacients que demanen cita sols, de nit i de dia, i et troben a tu abans que al del costat. El 80% de les clíniques del top 10 respon a les seves ressenyes; la presència es treballa, no es compra.",
            "That's what I fix: a booking button you tap with one finger, an assistant that answers at 11pm while your clinic sleeps, a worked Google profile and a genuinely fast website — measured with Google's public tool, in front of you. In plain words: patients book on their own, night and day, and find you before the clinic next door. 80% of top-10 clinics reply to their reviews; presence is worked, not bought.",
            "È qui che si sistema: pulsante di prenotazione che si tocca con un dito, assistente che risponde alle 23 mentre la tua clinica dorme, scheda Google curata e sito davvero veloce — misurato con lo strumento pubblico di Google, davanti a te. In parole povere: pazienti che prenotano da soli, di notte e di giorno, e trovano te prima del vicino. L'80% delle cliniche della top 10 risponde alle recensioni; la presenza si lavora, non si compra.",
            "Das richte ich: Termin-Button für einen Finger, Assistent, der um 23 Uhr antwortet, während deine Praxis schläft, gepflegtes Google-Profil und eine wirklich schnelle Website — gemessen mit dem öffentlichen Tool von Google, vor deinen Augen. In klaren Worten: Patienten buchen von selbst, bei Tag und Nacht, und finden dich vor dem Nachbarn. 80 % der Top-10-Praxen beantworten ihre Bewertungen; Präsenz wird erarbeitet, nicht gekauft.",
            "C'est là que je le répare : un bouton de rendez-vous qui se touche d'un doigt, un assistant qui répond à 23 h pendant que ta clinique dort, une fiche Google travaillée et un site vraiment rapide — mesuré avec l'outil public de Google, sous tes yeux. En clair : des patients qui prennent rendez-vous seuls, la nuit comme le jour, et qui te trouvent avant le voisin. 80 % des cliniques du top 10 répondent à leurs avis ; la présence se travaille, elle ne s'achète pas.")}
        </p>
      </Reveal>

      {/* v3.94.32: el dato propio ya no está enterrado — enlace al estudio */}
      <Reveal className="mt-8">
        <Link href={L("/estudio/webs-clinicas-dentales-catalunya-2026")} className="group lbl text-ochre transition-colors hover:text-ink">
          {tr(lang, "el estudio completo, con metodología y datos por ciudad →", "l'estudi complet, amb metodologia i dades per ciutat →", "the full study, with methodology and city data →", "lo studio completo, con metodologia e dati per città →", "die vollständige Studie, mit Methodik und Städtedaten →", "l'étude complète, avec méthodologie et données par ville →")}{" "}
          <span className="inline-block transition-transform duration-500 group-hover:translate-x-1">→</span>
        </Link>
      </Reveal>

      <Reveal className="mt-14">
        <Link href={L("/sectores/clinicas-dentales")} className="group lbl text-ochre transition-colors hover:text-ink">
          {tr(lang, "todo sobre la web de tu clínica", "tot sobre el web de la teva clínica", "all about your clinic's website", "tutto sul sito della tua clinica", "alles über die Website deiner Praxis", "tout sur le site de ta clinique")}{" "}
          <span className="inline-block transition-transform duration-500 group-hover:translate-x-1">→</span>
        </Link>
      </Reveal>

      <Reveal className="mt-14">
        <p className="lbl text-ochre">{tr(lang, "las fuentes — compruébalo todo", "les fonts — comprova-ho tot", "the sources — check everything", "le fonti — controlla tutto", "die Quellen — prüf alles nach", "les sources — vérifie tout")}</p>
        <ul className="mt-6 grid gap-x-10 gap-y-3 md:grid-cols-2">
          {FUENTES.map((f) => (
            <li key={f.url} className="font-mono text-[12.5px] leading-relaxed">
              <a
                href={f.url}
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="text-ink underline decoration-ink/25 underline-offset-4 transition-colors hover:text-ochre hover:decoration-ochre dark:text-nink dark:decoration-nink/30"
              >
                {pick6(lang, f.t)} ↗
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-6 font-mono text-[12px] leading-relaxed text-mute">
          {tr(lang,
            "Datos verificados el 16 de agosto de 2026. Cada cifra con su fuente; si algo cambia, se corrige con la fecha al lado. Sin humo también en el nicho.",
            "Dades verificades el 14 d'agost de 2026. Cada xifra amb la seva font; si alguna cosa canvia, es corregeix amb la data al costat. Sense fum també al nínxol.",
            "Data verified on 14 August 2026. Every figure with its source; if something changes, it gets fixed with the date next to it. No smoke in the niche either.",
            "Dati verificati il 14 agosto 2026. Ogni cifra con la sua fonte; se qualcosa cambia, si corregge con la data accanto. Niente fumo nemmeno nella nicchia.",
            "Daten geprüft am 14. August 2026. Jede Zahl mit Quelle; ändert sich etwas, wird es mit Datum daneben korrigiert. Auch in der Nische kein Hype.",
            "Données vérifiées le 14 août 2026. Chaque chiffre avec sa source ; si quelque chose change, on corrige avec la date à côté. Pas de fumée non plus dans le créneau.")}
        </p>
      </Reveal>
    </section>
  );
}
