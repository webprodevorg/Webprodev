"use client";

import { useState } from "react";
import Link from "next/link";
import BeforeAfter from "./BeforeAfter";
import { pick6, type Tup6 } from "@/lib/i18n";
import { useLang, useLocalized } from "@/lib/useLang";

type Flow = {sector:Tup6; before:Tup6; after:Tup6; steps:[Tup6,Tup6,Tup6]; casePath?:string};
const flows: Flow[] = [
  {
    sector:["Reformas","Reformes","Renovations","Ristrutturazioni","Renovierungen","Rénovation"],
    before:["«¿Cuánto cuesta reformar un piso?»","«Quant costa reformar un pis?»","“How much to renovate a flat?”","«Quanto costa ristrutturare un appartamento?»","„Was kostet ein Wohnungsumbau?“","« Combien pour rénover un appartement ? »"],
    after:["Un presupuesto empieza con contexto.","Un pressupost comença amb context.","A quote starts with context.","Un preventivo parte dal contesto.","Ein Angebot braucht Kontext.","Un devis commence par du contexte."],
    steps:[
      ["Ve una obra parecida a la suya.","Veu una obra semblant a la seva.","See a similar project.","Vede un lavoro simile.","Ein ähnliches Projekt ansehen.","Voir un chantier similaire."],
      ["Indica qué quiere hacer y en qué zona.","Explica què vol fer i a quina zona.","Describe the work and the area.","Indica il lavoro e la zona.","Arbeit und Ort angeben.","Préciser les travaux et la zone."],
      ["Te llega una solicitud que puedes valorar.","Et arriba una sol·licitud que pots valorar.","You get a request you can assess.","Ricevi una richiesta che puoi valutare.","Du erhältst eine Anfrage, die du einordnen kannst.","Tu reçois une demande que tu peux évaluer."],
    ],
    casePath:"/casos/arnamar",
  },
  {
    sector:["Ópticas","Òptiques","Opticians","Ottici","Optiker","Opticiens"],
    before:["«¿Tengo que llamar para pedir hora?»","«He de trucar per demanar hora?»","“Do I have to call to book?”","«Devo chiamare per prenotare?»","„Muss ich für einen Termin anrufen?“","« Je dois appeler pour prendre rendez-vous ? »"],
    after:["Pedir hora sin adivinar cómo.","Demanar hora sense haver d'endevinar com.","Book without guessing how.","Prenotare senza chiedersi come.","Einen Termin buchen, ohne lange zu suchen.","Prendre rendez-vous sans chercher comment."],
    steps:[
      ["Entiende qué revisiones haces.","Entén quines revisions fas.","See which checks you offer.","Capisce quali controlli offri.","Verstehen, welche Untersuchungen du anbietest.","Comprendre les examens proposés."],
      ["Encuentra tu sistema actual de citas.","Troba el sistema de cites que ja fas servir.","Find your existing booking system.","Trova il sistema di prenotazione che usi già.","Dein vorhandenes Buchungssystem finden.","Trouver ton système de réservation actuel."],
      ["Sabe dónde ir y cuándo.","Sap on ha d'anar i quan.","Know where to go and when.","Sa dove andare e quando.","Wissen, wohin und wann.","Savoir où aller et quand."],
    ],
    casePath:"/casos/optica-cardedeu",
  },
  {
    sector:["Comercios y talleres","Comerços i tallers","Shops and workshops","Negozi e officine","Läden und Werkstätten","Commerces et ateliers"],
    before:["«¿Abrís hoy? ¿Hacéis este arreglo?»","«Obriu avui? Feu aquest arranjament?»","“Are you open? Can you fix this?”","«Siete aperti? Fate questa riparazione?»","„Habt ihr offen? Repariert ihr das?“","« Vous êtes ouverts ? Vous faites cette réparation ? »"],
    after:["Antes de venir, ya sabe lo básico.","Abans de venir, ja sap el més important.","Know the basics before visiting.","Sa l'essenziale prima di venire.","Vor dem Besuch das Wichtigste wissen.","Connaître l'essentiel avant de venir."],
    steps:[
      ["Comprueba el horario sin buscar en redes.","Comprova l'horari sense buscar a les xarxes.","Check hours without searching social media.","Controlla gli orari senza cercare sui social.","Öffnungszeiten ohne soziale Medien prüfen.","Vérifier les horaires sans chercher sur les réseaux."],
      ["Ve qué vendes o reparas.","Veu què vens o repares.","See what you sell or repair.","Vede cosa vendi o ripari.","Sehen, was du verkaufst oder reparierst.","Voir ce que tu vends ou répares."],
      ["Contacta para lo que sí necesita confirmar.","Contacta pel que sí que cal confirmar.","Contact you for what needs confirming.","Ti contatta per ciò che va confermato.","Nur bei offenen Fragen nachfragen.","Te contacter pour ce qui reste à confirmer."],
    ],
  },
  {
    sector:["Agencias","Agències","Agencies","Agenzie","Agenturen","Agences"],
    before:["«El diseño está listo, pero nadie llega a entregarlo.»","«El disseny està llest, però ningú arriba a lliurar-lo.»","“The design is ready, but nobody can ship it.”","«Il design è pronto, ma nessuno riesce a consegnarlo.»","„Das Design ist fertig, aber niemand kann es umsetzen.“","« La maquette est prête, mais personne ne peut livrer. »"],
    after:["Del diseño aprobado a una página lista para revisar.","Del disseny aprovat a una pàgina llesta per revisar.","From approved design to a page ready for review.","Dal design approvato a una pagina pronta da rivedere.","Vom freigegebenen Design zur prüfbaren Seite.","De la maquette validée à une page prête à relire."],
    steps:[
      ["Compartes un diseño y acordamos el alcance.","Comparteixes un disseny i acordem l'abast.","Share the design and agree the scope.","Condividi il design e concordiamo l'ambito.","Design teilen und Umfang festlegen.","Partager la maquette et définir le périmètre."],
      ["Lo implemento y reviso en móvil.","L'implemento i el reviso en mòbil.","I build it and check the mobile layout.","La realizzo e la controllo su mobile.","Ich setze es um und prüfe es mobil.","Je l'intègre et le teste sur mobile."],
      ["Revisas una versión antes de publicar.","Revises una versió abans de publicar.","Review a version before publishing.","Rivedi una versione prima di pubblicare.","Eine Vorschau vor der Veröffentlichung prüfen.","Relire une version avant publication."],
    ],
  },
] ;

export default function TallerInteractivo() {
  const [index, setIndex] = useState(0);
  const [after, setAfter] = useState(true);
  const lang = useLang();
  const local = useLocalized();
  const t = (s: Tup6) => pick6(lang, s);
  const item = flows[index];
  const beforeLabel = t(["Antes","Abans","Before","Prima","Vorher","Avant"]);
  const afterLabel = t(["Con tu web","Amb el teu web","With your site","Con il tuo sito","Mit deiner Website","Avec ton site"]);
  return (
    <section className="my-16 border-y border-ink/18 py-12 md:my-24 md:py-18" aria-labelledby="taller-interactivo">
      <div className="mb-9 max-w-3xl">
        <p className="lbl mb-4 text-ochre">00 / {t(["prueba el recorrido","prova el recorregut","try the journey","prova il percorso","probiere den Ablauf","essaie le parcours"])}</p>
        <h2 id="taller-interactivo" className="font-sans text-4xl font-medium tracking-tight md:text-6xl">{t(["Entra como tu cliente.","Entra com el teu client.","Step in as your customer.","Entra come un tuo cliente.","Wechsle die Perspektive.","Mets-toi à la place du client."])}</h2>
        <p className="mt-4 font-mono text-sm leading-relaxed text-mute">{t(["Elige un negocio y compara lo que pasa antes y después de abrir la web.","Tria un negoci i compara què passa abans i després d'obrir el web.","Choose a business and compare what happens before and after opening the site.","Scegli un'attività e confronta cosa succede prima e dopo l'apertura del sito.","Wähle einen Betrieb und vergleiche, was vor und nach dem Aufruf der Website passiert.","Choisis un métier et compare ce qui se passe avant et après l'ouverture du site."])}</p>
      </div>
      <div className="grid gap-8 xl:grid-cols-2">
        <div className="rounded-2xl border border-ink/18 bg-night p-5 text-nink sm:p-8">
          <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label={t(["Sector","Sector","Industry","Settore","Branche","Secteur"])}>
            {flows.map((flow, i) => <button key={flow.sector[0]} type="button" aria-pressed={i===index} onClick={() => setIndex(i)} className={`min-h-11 rounded-full border px-3 text-left font-mono text-xs focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brassl ${i===index ? "border-brassl bg-brassl text-night" : "border-nink/30 text-nink hover:border-nink"}`}>{t(flow.sector)}</button>)}
          </div>
          <div className="mb-3 flex gap-2" role="group" aria-label={t(["Momento del recorrido","Moment del recorregut","Journey stage","Fase del percorso","Phase des Ablaufs","Étape du parcours"])}>
            {[false,true].map((step) => <button type="button" key={String(step)} aria-pressed={step===after} onClick={() => setAfter(step)} className={`min-h-11 border-b px-2 font-mono text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-brassl ${step===after ? "border-brassl text-brassl" : "border-transparent text-nink/85"}`}>{step ? afterLabel : beforeLabel}</button>)}
          </div>
          <div aria-live="polite" className="min-h-[236px] rounded-xl border border-nink/20 p-5">
            <p className="lbl mb-2 text-brassl">{t(["ejemplo de recorrido","exemple de recorregut","example journey","esempio di percorso","Beispielablauf","exemple de parcours"])}</p>
            <h3 className="mb-3 font-serif text-2xl italic sm:text-3xl">{t(after ? item.after : item.before)}</h3>
            {after && <ol className="ml-5 list-decimal space-y-2 font-mono text-sm leading-relaxed">{item.steps.map((x) => <li key={x[0]}>{t(x)}</li>)}</ol>}
            {after && item.casePath && <Link className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm text-brassl underline underline-offset-4" href={local(item.casePath)}>{t(["Ver caso real","Veure cas real","See real project","Vedi il progetto","Echtes Projekt ansehen","Voir le projet"]) } <span aria-hidden="true">↗</span></Link>}
          </div>
        </div>
        <figure className="min-w-0 self-center">
          <BeforeAfter antes="/img/arnamar-antes.avif" despues="/img/arnamar-despues.avif" altAntes={beforeLabel} altDespues={t(["Visualización de la reforma de Arnamar","Visualització de la reforma d'Arnamar","Arnamar renovation visualisation","Visualizzazione della ristrutturazione Arnamar","Visualisierung des Arnamar-Umbaus","Visualisation de la rénovation Arnamar"])} />
          <figcaption className="mt-3 flex flex-wrap justify-between gap-2 font-mono text-xs leading-relaxed text-mute">
            <Link href={local("/casos/arnamar")} className="text-ochre underline underline-offset-4">Arnamar <span aria-hidden="true">↗</span></Link>
            <span>{t(["Visualización de reforma · arrastra o usa ← →","Visualització de reforma · arrossega o fes servir ← →","Renovation visualisation · drag or use ← →","Visualizzazione · trascina o usa ← →","Umbauvisualisierung · ziehen oder ← → nutzen","Visualisation · glisse ou utilise ← →"])}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
