"use client";

import { useId, useState } from "react";
import Link from "next/link";
import BeforeAfter from "./BeforeAfter";
import { pick6, type Tup6 } from "@/lib/i18n";
import { useLang, useLocalized } from "@/lib/useLang";

type Flow = {sector:Tup6; before:Tup6; after:Tup6; casePath?:string};
const flows: Flow[] = [
  {
    sector:["Reformas","Reformes","Renovations","Ristrutturazioni","Renovierungen","Rénovation"],
    before:["«¿Cuánto cuesta reformar un piso?»","«Quant costa reformar un pis?»","“How much to renovate a flat?”","«Quanto costa ristrutturare un appartamento?»","„Was kostet ein Wohnungsumbau?“","« Combien pour rénover un appartement ? »"],
    after:["Un presupuesto empieza con contexto.","Un pressupost comença amb context.","A quote starts with context.","Un preventivo parte dal contesto.","Ein Angebot braucht Kontext.","Un devis commence par du contexte."],
    casePath:"/casos/arnamar",
  },
  {
    sector:["Ópticas","Òptiques","Opticians","Ottici","Optiker","Opticiens"],
    before:["«¿Tengo que llamar para pedir hora?»","«He de trucar per demanar hora?»","“Do I have to call to book?”","«Devo chiamare per prenotare?»","„Muss ich für einen Termin anrufen?“","« Je dois appeler pour prendre rendez-vous ? »"],
    after:["Pedir hora sin adivinar cómo.","Demanar hora sense haver d'endevinar com.","Book without guessing how.","Prenotare senza chiedersi come.","Einen Termin buchen, ohne lange zu suchen.","Prendre rendez-vous sans chercher comment."],
    casePath:"/casos/optica-cardedeu",
  },
  {
    sector:["Comercios y talleres","Comerços i tallers","Shops and workshops","Negozi e officine","Läden und Werkstätten","Commerces et ateliers"],
    before:["«¿Abrís hoy? ¿Hacéis este arreglo?»","«Obriu avui? Feu aquest arranjament?»","“Are you open? Can you fix this?”","«Siete aperti? Fate questa riparazione?»","„Habt ihr offen? Repariert ihr das?“","« Vous êtes ouverts ? Vous faites cette réparation ? »"],
    after:["Antes de venir, ya sabe lo básico.","Abans de venir, ja sap el més important.","Know the basics before visiting.","Sa l'essenziale prima di venire.","Vor dem Besuch das Wichtigste wissen.","Connaître l'essentiel avant de venir."],
  },
  {
    sector:["Agencias","Agències","Agencies","Agenzie","Agenturen","Agences"],
    before:["«El diseño está listo, pero nadie llega a entregarlo.»","«El disseny està llest, però ningú arriba a lliurar-lo.»","“The design is ready, but nobody can ship it.”","«Il design è pronto, ma nessuno riesce a consegnarlo.»","„Das Design ist fertig, aber niemand kann es umsetzen.“","« La maquette est prête, mais personne ne peut livrer. »"],
    after:["Del diseño aprobado a una página lista para revisar.","Del disseny aprovat a una pàgina llesta per revisar.","From approved design to a page ready for review.","Dal design approvato a una pagina pronta da rivedere.","Vom freigegebenen Design zur prüfbaren Seite.","De la maquette validée à une page prête à relire."],
  },
];

type Scenario = { reveal:Tup6; label:Tup6; items:Tup6[]; evidence:Tup6; request:Tup6 };
const samples: Scenario[] = [
  {
    reveal:["Ver qué te llega","Veure què t'arriba","See what comes in","Vedi cosa ricevi","Beispielanfrage sehen","Voir la demande reçue"],
    label:["Solicitud de ejemplo","Sol·licitud d'exemple","Example enquiry","Richiesta di esempio","Beispielanfrage","Exemple de demande"],
    items:[
      ["Obra · Reforma de cocina","Obra · Reforma de cuina","Project · Kitchen renovation","Lavoro · Ristrutturazione cucina","Projekt · Küchenumbau","Travaux · Rénovation de cuisine"],
      ["Zona · Llinars del Vallès","Zona · Llinars del Vallès","Area · Llinars del Vallès","Zona · Llinars del Vallès","Ort · Llinars del Vallès","Zone · Llinars del Vallès"],
      ["Fecha orientativa · Abril; fotos opcionales","Data orientativa · Abril; fotos opcionals","Tentative date · April; photos optional","Data indicativa · Aprile; foto facoltative","Wunschtermin · April; Fotos optional","Date indicative · Avril ; photos facultatives"],
    ],
    evidence:["Arnamar muestra la visualización de la reforma. La solicitud de arriba es una demo.","Arnamar mostra la visualització de la reforma. La sol·licitud de dalt és una demostració.","Arnamar shows the renovation visualisation. The enquiry above is a demo.","Arnamar mostra la visualizzazione. La richiesta qui sopra è una demo.","Arnamar zeigt die Umbauvisualisierung. Die Anfrage oben ist ein Beispiel.","Arnamar montre la visualisation des travaux. La demande ci-dessus est une démo."],
    request:["Hola Gerard. Quiero mejorar las solicitudes de reforma de mi web. Enlace: ","Hola Gerard. Vull millorar les sol·licituds de reforma del meu web. Enllaç: ","Hi Gerard. I want to improve the renovation enquiries from my site. Link: ","Ciao Gerard. Vorrei migliorare le richieste di ristrutturazione dal mio sito. Link: ","Hallo Gerard. Ich möchte Umbauanfragen auf meiner Website verbessern. Link: ","Salut Gerard. J’aimerais améliorer les demandes de travaux sur mon site. Lien : "],
  },
  {
    reveal:["Ver cómo pedir hora","Veure com demanar hora","See how booking would work","Vedi come prenotare","Terminablauf ansehen","Voir comment prendre rendez-vous"],
    label:["Ficha de ejemplo · revisión visual","Fitxa d'exemple · revisió visual","Example card · eye exam","Scheda di esempio · controllo della vista","Beispielansicht · Sehtest","Fiche d’exemple · examen de la vue"],
    items:[
      ["Revisión visual · Ver qué incluye","Revisió visual · Veure què inclou","Eye exam · See what’s included","Controllo della vista · Vedi cosa include","Sehtest · Leistungen ansehen","Examen de la vue · Voir ce qui est inclus"],
      ["Pedir hora · Por el canal que ya uses","Demanar hora · Pel canal que ja facis servir","Book · Through your existing channel","Prenota · Tramite il tuo canale attuale","Termin · Über deinen bestehenden Kanal","Rendez-vous · Via ton canal actuel"],
      ["Cómo llegar · Dirección y horarios","Com arribar · Adreça i horaris","Getting there · Address and hours","Come arrivare · Indirizzo e orari","Anfahrt · Adresse und Öffnungszeiten","Comment venir · Adresse et horaires"],
    ],
    evidence:["Puedes ver los servicios y el contacto reales de Quatre40. La demo no reserva citas.","Pots veure els serveis i el contacte reals de Quatre40. La demostració no reserva cites.","See Quatre40’s real services and contact details. This demo doesn’t book appointments.","Vedi servizi e contatti reali di Quatre40. La demo non prenota appuntamenti.","Sieh dir die echten Leistungen und Kontaktdaten von Quatre40 an. Die Demo bucht keinen Termin.","Vois les services et le contact de Quatre40. La démo ne réserve aucun rendez-vous."],
    request:["Hola Gerard. Quiero que sea más fácil pedir hora en mi óptica. Enlace: ","Hola Gerard. Vull que sigui més fàcil demanar hora a la meva òptica. Enllaç: ","Hi Gerard. I want to make it easier to book at my optician. Link: ","Ciao Gerard. Vorrei semplificare le prenotazioni per la mia ottica. Link: ","Hallo Gerard. Ich möchte die Terminbuchung in meinem Optikgeschäft vereinfachen. Link: ","Salut Gerard. J’aimerais faciliter la prise de rendez-vous dans mon optique. Lien : "],
  },
  {
    reveal:["Ver lo que encuentra","Veure què hi troba","See what they find","Vedi cosa trova","Anzeige ansehen","Voir ce que trouve le client"],
    label:["Ficha de ejemplo · taller","Fitxa d'exemple · taller","Example card · workshop","Scheda di esempio · officina","Beispielansicht · Werkstatt","Fiche d’exemple · atelier"],
    items:[
      ["Horarios · Consulta cuándo abrirá","Horaris · Consulta quan obrirà","Hours · See when it opens","Orari · Scopri quando apre","Öffnungszeiten · Wann ist geöffnet?","Horaires · Vérifier l’ouverture"],
      ["Reparaciones · Qué acepta el taller","Reparacions · Què accepta el taller","Repairs · What the workshop handles","Riparazioni · Cosa tratta l’officina","Reparaturen · Was nimmt die Werkstatt an?","Réparations · Ce que l’atelier prend en charge"],
      ["Ubicación · Cómo llegar y cómo preguntar","Ubicació · Com arribar i com preguntar","Location · Directions and contact","Posizione · Indicazioni e contatto","Standort · Anfahrt und Kontakt","Adresse · Itinéraire et contact"],
    ],
    evidence:["No hace falta publicar stock ni gestionar reservas si no las necesitas.","No cal publicar estoc ni gestionar reserves si no et fan falta.","You don’t need to publish stock or take bookings unless you actually need to.","Non devi pubblicare lo stock o gestire prenotazioni se non ti serve.","Du brauchst weder Bestände noch Buchungen online, wenn du sie nicht benötigst.","Pas besoin d’afficher un stock ni de gérer des réservations si ce n’est pas utile."],
    request:["Hola Gerard. ¿Puedes mirar cómo se encuentra mi negocio? Web o ficha: ","Hola Gerard. Pots mirar com es troba el meu negoci? Web o fitxa: ","Hi Gerard. Could you check how customers find my business? Site or listing: ","Ciao Gerard. Puoi controllare come si trova la mia attività? Sito o scheda: ","Hallo Gerard. Kannst du prüfen, wie Kunden meinen Betrieb finden? Website oder Profil: ","Salut Gerard. Peux-tu regarder comment on trouve mon commerce ? Site ou fiche : "],
  },
  {
    reveal:["Ver qué me devuelves","Veure què em retornes","See what you get back","Vedi cosa ricevi","Ergebnis ansehen","Voir ce que je reçois"],
    label:["Entrega de ejemplo · una página","Lliurament d'exemple · una pàgina","Example handoff · one page","Consegna di esempio · una pagina","Beispielübergabe · eine Seite","Livraison d’exemple · une page"],
    items:[
      ["Me pasas diseño, plataforma y fecha objetivo.","Em passes disseny, plataforma i data objectiu.","You send the design, platform and deadline.","Mi passi design, piattaforma e scadenza.","Du schickst Design, Plattform und Termin.","Tu m’envoies la maquette, la plateforme et la date."],
      ["Te confirmo si encaja y qué entra antes de empezar.","Et confirmo si encaixa i què inclou abans de començar.","I confirm fit and scope before starting.","Confermo fattibilità e ambito prima di iniziare.","Ich bestätige Machbarkeit und Umfang vor Beginn.","Je confirme la faisabilité et le périmètre avant de commencer."],
      ["Recibes una preview revisada en móvil, sin publicar por tu cuenta.","Reps una preview revisada en mòbil, sense publicar al teu compte.","You get a mobile-checked preview before anything goes live.","Ricevi un’anteprima verificata su mobile, senza pubblicazione.","Du bekommst eine mobil geprüfte Vorschau vor der Veröffentlichung.","Tu reçois une preview testée sur mobile, sans publication."],
    ],
    evidence:["El formato de entrega y las rondas de revisión se acuerdan según tu proyecto.","El format de lliurament i les rondes de revisió s'acorden segons el teu projecte.","Delivery format and revision rounds are agreed for your project.","Formato e revisioni si concordano in base al progetto.","Übergabeformat und Korrekturrunden werden vorher vereinbart.","Le format de livraison et les allers-retours sont convenus selon ton projet."],
    request:["Hola Gerard. Tengo un diseño aprobado. Enlace / plataforma / fecha objetivo: ","Hola Gerard. Tinc un disseny aprovat. Enllaç / plataforma / data objectiu: ","Hi Gerard. I have an approved design. Link / platform / target date: ","Ciao Gerard. Ho un design approvato. Link / piattaforma / scadenza: ","Hallo Gerard. Ich habe ein freigegebenes Design. Link / Plattform / Termin: ","Salut Gerard. J’ai une maquette validée. Lien / plateforme / date cible : "],
  },
];

export default function TallerInteractivo({index,onSelect}:{index:number;onSelect:(i:number)=>void}) {
  const [after, setAfter] = useState(false);
  const lang = useLang();
  const local = useLocalized();
  const t = (s: Tup6) => pick6(lang, s);
  const item = flows[index];
  const sample = samples[index];
  const panel = useId();
  return (
    <section className="my-12 border-y border-ink/18 py-10 md:my-20 md:py-16" aria-labelledby="taller-interactivo">
      <div className="grid gap-8 xl:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] xl:items-start">
        <div className="max-w-xl">
          <p className="lbl mb-4 text-ochre">00 / {t(["prueba el recorrido","prova el recorregut","try the journey","prova il percorso","probiere den Ablauf","essaie le parcours"])}</p>
          <h2 id="taller-interactivo" className="font-sans text-[clamp(2rem,4.7vw,4rem)] font-medium leading-[1.05] tracking-tight">{t(["Entra como tu cliente.","Entra com el teu client.","Step in as your customer.","Entra come un tuo cliente.","Wechsle die Perspektive.","Mets-toi à la place du client."])}</h2>
          <p className="mt-4 max-w-[43ch] font-sans text-base leading-relaxed text-mute">{t(["Elige un negocio y mira qué puede resolver un cliente sin llamar ni salir de la página.","Tria un negoci i mira què pot resoldre un client sense trucar ni sortir del web.","Choose a business and see what a customer can do without making a call or leaving the page.","Scegli un’attività e guarda cosa può fare un cliente senza chiamare o uscire dal sito.","Wähle einen Betrieb und sieh, was Kunden ohne Anruf direkt auf der Seite machen können.","Choisis un métier et vois ce qu’un client peut faire sans appeler ni quitter la page."])}</p>
          <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label={t(["Sector","Sector","Industry","Settore","Branche","Secteur"])}>
            {flows.map((flow, i) => <button key={flow.sector[0]} type="button" aria-controls={panel} aria-pressed={i===index} onClick={() => {onSelect(i);setAfter(false)}} className={`min-h-11 rounded-full border px-3 text-left font-mono text-xs focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ochre ${i===index ? "border-ink bg-ink text-paper" : "border-ink/25 text-ink hover:border-ink"}`}>{t(flow.sector)}</button>)}
          </div>
          <p className="mt-6 max-w-[48ch] border-t border-ink/18 pt-4 font-sans text-sm leading-relaxed text-mute">{t(sample.evidence)}</p>
          {item.casePath && <Link className="inline-flex min-h-11 items-center gap-2 font-sans text-sm text-ink underline decoration-ochre/60 underline-offset-4" href={local(item.casePath)}>{t(["Ver caso real","Veure cas real","See real project","Vedi il progetto","Echtes Projekt ansehen","Voir le projet"])} <span aria-hidden="true">↗</span></Link>}
        </div>
        <div className="min-w-0 rounded-2xl border border-ink/18 bg-night p-4 text-nink sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-nink/20 pb-3">
            <p className="lbl text-brassl">{t(item.sector)} / {t(["demo","demo","demo","demo","Demo","démo"])}</p>
            <span className="font-mono text-xs tracking-widest text-nink/80" aria-hidden>01 — 02</span>
          </div>
          <div id={panel} aria-live="polite" className="min-h-[255px] pt-5">
            <p className="lbl text-brassl">{after ? t(sample.label) : t(["La pregunta que ya te hacen","La pregunta que ja et fan","The question you already get","La domanda che ti fanno già","Die Frage, die du schon kennst","La question qu’on te pose déjà"])}</p>
            <h3 className="mt-3 max-w-[25ch] font-serif text-[clamp(1.7rem,3.8vw,3rem)] italic leading-[1.1]">{t(after ? item.after : item.before)}</h3>
            {after && (
              <ol className="mt-4 divide-y divide-nink/15 rounded-lg border border-nink/20 bg-white/5 px-3">
                {sample.items.map((row,i)=><li className="flex gap-3 py-2.5 font-sans text-sm leading-relaxed" key={row[0]}><span className="font-mono text-xs leading-5 text-brassl" aria-hidden>0{i+1}</span><span>{t(row)}</span></li>)}
              </ol>
            )}
          </div>
          <button type="button" aria-controls={panel} aria-pressed={after} onClick={() => setAfter(!after)} className="mt-3 inline-flex min-h-11 items-center gap-3 rounded-full border border-brassl px-4 font-sans text-sm font-medium text-brassl hover:bg-brassl hover:text-night focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brassl">
            {after ? t(["Volver al antes","Tornar a l'abans","Back to before","Torna al prima","Zurück zum Vorher","Revenir à l’avant"]) : t(sample.reveal)} <span aria-hidden="true">{after ? "↶" : "→"}</span>
          </button>
        </div>
      </div>
      {index === 0 && (
        <details className="mt-7 rounded-xl border border-ink/18 px-4 md:px-6">
          <summary className="min-h-12 cursor-pointer py-3.5 font-sans text-sm font-medium text-ink focus-visible:outline focus-visible:outline-ochre">
            {t(["Ver cómo Arnamar enseña una reforma","Veure com Arnamar mostra una reforma","See how Arnamar shows a renovation","Vedi come Arnamar mostra una ristrutturazione","So zeigt Arnamar einen Umbau","Voir comment Arnamar présente des travaux"])}
          </summary>
          <figure className="pb-4">
            <BeforeAfter antes="/img/arnamar-antes.avif" despues="/img/arnamar-despues.avif" altAntes={t(["Antes de la reforma","Abans de la reforma","Before the renovation","Prima dei lavori","Vor dem Umbau","Avant les travaux"])} altDespues={t(["Visualización de la reforma de Arnamar","Visualització de la reforma d'Arnamar","Arnamar renovation visualisation","Visualizzazione della ristrutturazione Arnamar","Visualisierung des Arnamar-Umbaus","Visualisation de la rénovation Arnamar"])} />
            <figcaption className="mt-3 font-sans text-xs text-mute">{t(["Visualización orientativa · arrastra o usa las flechas","Visualització orientativa · arrossega o fes servir les fletxes","Illustrative visualisation · drag or use the arrow keys","Visualizzazione indicativa · trascina o usa le frecce","Beispielvisualisierung · ziehen oder Pfeiltasten nutzen","Visualisation indicative · glisse ou utilise les flèches"])}</figcaption>
          </figure>
        </details>
      )}
    </section>
  );
}

export function SiguientePasoLocal({index}:{index:number}) {
  const lang = useLang(), local = useLocalized();
  const t = (s:Tup6)=>pick6(lang,s);
  const sectorChoices:Tup6[] = [
    ["Ver qué tocarías en mi web","Veure què tocaries al meu web","Show me what you’d change","Dimmi cosa cambieresti","Zeig mir, was du ändern würdest","Voir ce que tu changerais"],
    ["Mirar cómo se piden horas","Mirar com es demanen hores","Check my booking flow","Controllare come si prenota","Meinen Terminablauf prüfen","Regarder comment on prend rendez-vous"],
    ["Mirar mi web o mi ficha","Mirar el meu web o la meva fitxa","Check my site or listing","Controllare sito o scheda","Website oder Profil prüfen","Regarder mon site ou ma fiche"],
    ["Consultar si llegamos a tiempo","Consultar si hi arribem a temps","Check if the date works","Verificare se ci stiamo nei tempi","Prüfen, ob der Termin passt","Vérifier si on tient la date"],
  ];
  const sample = samples[index];
  return (
    <section className="mt-14 border border-ink/18 p-5 md:mt-20 md:p-10" aria-labelledby="siguiente-paso-local">
      <p className="lbl mb-4 text-ochre">{t(["si te has visto ahí","si t'hi has vist","if that felt familiar","se ti ci ritrovi","wenn dir das bekannt vorkommt","si tu t’y reconnais"])} / {t(flows[index].sector)}</p>
      <h2 id="siguiente-paso-local" className="max-w-[35ch] font-sans text-3xl font-medium tracking-tight md:text-5xl">
        {index===3 ? t(["Un diseño aprobado y una fecha ya son un buen punto de partida.","Un disseny aprovat i una data ja són un bon punt de partida.","An approved design and a date are enough to get started.","Un design approvato e una data sono un buon punto di partenza.","Ein freigegebenes Design und ein Termin reichen für den Einstieg.","Une maquette validée et une date suffisent pour commencer."]) : t(["¿Ya tienes web? Puede que solo haya que tocar una cosa.","Ja tens web? Potser només cal tocar una cosa.","Already have a website? It may only need one change.","Hai già un sito? Potrebbe bastare un solo intervento.","Schon eine Website? Vielleicht reicht eine Änderung.","Tu as déjà un site ? Un seul changement peut suffire."])}
      </h2>
      <p className="mt-4 max-w-[62ch] font-sans leading-relaxed text-mute">{index===3 ? t(["Mándame el enlace, la plataforma y el día de entrega. Te digo si llego y qué entra, antes de empezar.","Envia'm l'enllaç, la plataforma i el dia de lliurament. Et dic si hi arribo i què inclou, abans de començar.","Send the link, platform and deadline. I’ll confirm if it fits and what’s included before we start.","Mandami link, piattaforma e data. Ti confermo fattibilità e ambito prima di iniziare.","Schick mir Link, Plattform und Termin. Ich kläre vorher Machbarkeit und Umfang.","Envoie-moi le lien, la plateforme et la date. Je confirme le délai et le périmètre avant de commencer."]) : t(["Pásame el enlace y dime qué quieres facilitar. Si se puede arreglar en tu web actual, te propongo solo ese cambio, con el alcance y el precio por escrito antes de tocar nada.","Passa'm l'enllaç i digues què vols facilitar. Si es pot arreglar al web actual, et proposo només aquest canvi, amb l'abast i el preu per escrit abans de tocar res.","Send the link and tell me what should be easier. If your existing site can do it, I’ll suggest just that change, with scope and price in writing before I touch anything.","Mandami il link e dimmi cosa vuoi semplificare. Se si può fare sul sito attuale, propongo solo quel cambio, con ambito e prezzo per iscritto prima di intervenire.","Schick mir den Link und sag, was einfacher werden soll. Geht es auf deiner bestehenden Website, schlage ich nur diese Änderung vor, mit Umfang und Preis vorab schriftlich.","Envoie-moi le lien et dis-moi ce que tu veux faciliter. Si le site actuel le permet, je ne propose que ce changement, avec le périmètre et le prix par écrit avant toute intervention."])}</p>
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
        <a className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-4 py-2 font-sans text-sm font-medium text-paper focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-ochre" href={"https://wa.me/34674979752?text="+encodeURIComponent(t(sample.request))}>{t(sectorChoices[index])} <span aria-hidden="true">↗</span></a>
        <Link className="inline-flex min-h-11 items-center font-sans text-sm text-ink underline decoration-ochre/60 underline-offset-4" href={local("/presupuesto")}>{t(["Ver una estimación","Veure una estimació","Get an estimate","Vedi una stima","Eine Schätzung ansehen","Voir une estimation"])}</Link>
      </div>
    </section>
  );
}
