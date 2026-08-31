import Link from "next/link";
import Nav from "@/components/Nav";
import LegalStrip from "@/components/LegalStrip";
import { tr, withLang, type Lang } from "@/lib/i18n";
import { CIUDADES_DENTAL } from "@/lib/ciudadesDental";

/* /sectores/clinicas-dentales — landing pilar del nicho (v3.87, Gerard;
   v3.94.30 ampliada a 9 bloques según la auditoría 2.3; v3.94.36: CTA
   "Radiografía de la web de tu clínica" en el hero — auditoría 4.4).
   Solo datos con fuente; cero humo. La prueba de oficio (óptica, reformas)
   se enmarca en una línea, sin disculpas. */

export default function ClinicasDentalesPage({ lang }: { lang: Lang }) {
  const L = (p: string) => withLang(lang, p);

  const FAQ = [
    {
      q: tr(lang, "¿Cuánto cuesta la web de una clínica dental?", "Quant costa la web d'una clínica dental?", "How much does a dental clinic website cost?", "Quanto costa il sito di una clinica dentale?", "Was kostet die Website einer Zahnarztpraxis?", "Combien coûte le site d'une clinique dentaire ?"),
      a: tr(lang,
        "La web de la clínica, 1.200 € a pago único (citas online, asistente 24/7, SEO local, ficha de Google; tuya para siempre; 90/100 o no la pagas). Con mantenimiento: 400 € de arranque + 100 €/mes. Con vídeos para redes: 400 €/mes. Precio cerrado por escrito antes de empezar.",
        "La web de la clínica, 1.200 € a pagament únic (cites online, assistent 24/7, SEO local, fitxa de Google; teva per sempre; 90/100 o no la pagues). Amb manteniment: 400 € d'engegada + 100 €/mes. Amb vídeos per a xarxes: 400 €/mes. Preu tancat per escrit abans de començar.",
        "The clinic's website, €1,200 one-off (online bookings, 24/7 assistant, local SEO, Google profile; yours forever; 90/100 or you don't pay). With care: €400 setup + €100/month. With social videos: €400/month. Fixed price in writing before we start.",
        "Il sito della clinica, 1.200 € a pagamento unico (prenotazioni online, assistente 24/7, SEO locale, scheda Google; tuo per sempre; 90/100 o non lo paghi). Con manutenzione: 400 € di avvio + 100 €/mese. Con video per i social: 400 €/mese. Prezzo chiuso per iscritto prima di iniziare.",
        "Die Praxis-Website, 1.200 € einmalig (Online-Termine, 24/7-Assistent, lokales SEO, Google-Profil; gehört für immer dir; 90/100 oder du zahlst nicht). Mit Pflege: 400 € Start + 100 €/Monat. Mit Social-Videos: 400 €/Monat. Festpreis schriftlich vor Beginn.",
        "Le site de la clinique, 1 200 € en paiement unique (réservation en ligne, assistant 24 h/24, SEO local, fiche Google ; à toi pour toujours ; 90/100 ou tu ne paies pas). Avec maintenance : 400 € de démarrage + 100 €/mois. Avec vidéos réseaux : 400 €/mois. Prix ferme par écrit avant de commencer."),
    },
    {
      q: tr(lang, "¿Cuándo veo algo funcionando?", "Quan veig alguna cosa funcionant?", "When do I see something working?", "Quando vedo qualcosa funzionare?", "Wann sehe ich etwas Funktionierendes?", "Quand est-ce que je vois quelque chose fonctionner ?"),
      a: tr(lang,
        "La web está en marcha en 7 días laborables desde que arrancamos — y el plazo se cierra por escrito en el presupuesto, sin sorpresas.",
        "El web està en marxa en 7 dies hàbils des que arrenquem — i el termini es tanca per escrit al pressupost, sense sorpreses.",
        "The website is live within 7 working days of starting — and the deadline is set in writing in the quote, no surprises.",
        "Il sito è attivo entro 7 giorni lavorativi dall'avvio — e i tempi sono chiusi per iscritto nel preventivo, senza sorprese.",
        "Die Website ist innerhalb von 7 Werktagen nach Start live — und der Termin steht schriftlich im Angebot, keine Überraschungen.",
        "Le site est en ligne sous 7 jours ouvrés après le démarrage — et le délai est fixé par écrit dans le devis, sans surprises."),
    },
    {
      q: tr(lang, "¿Trabajas en mi ciudad?", "Treballes a la meva ciutat?", "Do you work in my city?", "Lavori nella mia città?", "Arbeitest du in meiner Stadt?", "Tu travailles dans ma ville ?"),
      a: tr(lang,
        "Sí: Barcelona, Cardedeu, Granollers, Girona y toda Catalunya — remoto de principio a fin, con visitas cuando el proyecto lo pide. El SEO local se hace para TU ciudad, con tus barrios y tus búsquedas.",
        "Sí: Barcelona, Cardedeu, Granollers, Girona i tota Catalunya — remot de principi a fi, amb visites quan el projecte ho demana. El SEO local es fa per a LA TEVA ciutat, amb els teus barris i les teves cerques.",
        "Yes: Barcelona, Cardedeu, Granollers, Girona and all of Catalonia — remote from start to finish, with visits when the project calls for it. Local SEO is built for YOUR city, with your neighbourhoods and your searches.",
        "Sì: Barcellona, Cardedeu, Granollers, Girona e tutta la Catalogna — da remoto dall'inizio alla fine, con visite quando il progetto lo richiede. La SEO locale è fatta per LA TUA città, con i tuoi quartieri e le tue ricerche.",
        "Ja: Barcelona, Cardedeu, Granollers, Girona und ganz Katalonien — von Anfang bis Ende remote, mit Besuchen, wenn das Projekt es erfordert. Lokales SEO wird für DEINE Stadt gemacht, mit deinen Vierteln und deinen Suchanfragen.",
        "Oui : Barcelone, Cardedeu, Granollers, Gérone et toute la Catalogne — à distance du début à la fin, avec des visites quand le projet le demande. Le SEO local est fait pour TA ville, avec tes quartiers et tes recherches."),
    },
    {
      q: tr(lang, "¿Qué casos reales puedes enseñarme?", "Quins casos reals em pots ensenyar?", "What real cases can you show me?", "Quali casi reali puoi mostrarmi?", "Welche echten Fälle kannst du mir zeigen?", "Quels cas réels peux-tu me montrer ?"),
      a: tr(lang,
        "Una óptica de Cardedeu con la web medida (95/100 en la herramienta pública de Google, medición enlazada) y una constructora de Barcelona. No son clínicas dentales — el taller se especializó después — pero demuestran el oficio con números que puedes comprobar.",
        "Una òptica de Cardedeu amb el web mesurat (95/100 a l'eina pública de Google, mesurament enllaçat) i una constructora de Barcelona. No són clíniques dentals — el taller es va especialitzar després — però demostren l'ofici amb números que pots comprovar.",
        "An optician's in Cardedeu with a measured website (95/100 on Google's public tool, linked measurement) and a construction company in Barcelona. They aren't dental clinics — the studio specialised afterwards — but they prove the craft with numbers you can check.",
        "Un'ottica a Cardedeu con il sito misurato (95/100 sullo strumento pubblico di Google, misurazione linkata) e una ditta edile a Barcellona. Non sono cliniche dentistiche — il laboratorio si è specializzato dopo — ma dimostrano il mestiere con numeri verificabili.",
        "Ein Optiker in Cardedeu mit gemessener Website (95/100 in Googles öffentlichem Tool, verlinkte Messung) und ein Bauunternehmen in Barcelona. Keine Zahnarztpraxen — das Studio hat sich danach spezialisiert — aber sie beweisen das Handwerk mit prüfbaren Zahlen.",
        "Un opticien à Cardedeu avec un site mesuré (95/100 sur l'outil public de Google, mesure liée) et une entreprise de construction à Barcelone. Ce ne sont pas des cliniques dentaires — l'atelier s'est spécialisé après — mais ils prouvent le savoir-faire avec des chiffres vérifiables."),
    },
  ];

  const PASOS = [
    tr(lang, "Me cuentas tu clínica y lo que necesitas (por WhatsApp, 5 minutos)", "M'expliques la teva clínica i el que necessites (per WhatsApp, 5 minuts)", "You tell me about your clinic and what you need (WhatsApp, 5 minutes)", "Mi racconti la tua clinica e cosa ti serve (WhatsApp, 5 minuti)", "Du erzählst mir von deiner Praxis und deinem Bedarf (WhatsApp, 5 Minuten)", "Tu me parles de ta clinique et de tes besoins (WhatsApp, 5 minutes)"),
    tr(lang, "Precio y plazo por escrito, antes de nada", "Preu i termini per escrit, abans de res", "Price and deadline in writing, before anything", "Prezzo e tempi per iscritto, prima di tutto", "Preis und Termin schriftlich, vor allem anderen", "Prix et délai par écrit, avant tout"),
    tr(lang, "Construyo la web: citas online, asistente con tus datos, SEO local", "Construeixo el web: cites online, assistent amb les teves dades, SEO local", "I build the website: online bookings, assistant with your data, local SEO", "Costruisco il sito: prenotazioni online, assistente con i tuoi dati, SEO locale", "Ich baue die Website: Online-Termine, Assistent mit deinen Daten, lokales SEO", "Je construis le site : réservation en ligne, assistant avec tes données, SEO local"),
    tr(lang, "En 7 días laborables la mides tú en PageSpeed Insights: 90+ o no la pagas", "En 7 dies hàbils la mesures tu a PageSpeed Insights: 90+ o no la pagues", "Within 7 working days you measure it yourself in PageSpeed Insights: 90+ or you don't pay", "Entro 7 giorni lavorativi la misuri tu in PageSpeed Insights: 90+ o non paghi", "Innerhalb von 7 Werktagen misst du selbst in PageSpeed Insights: 90+ oder du zahlst nicht", "Sous 7 jours ouvrés, tu la mesures toi-même dans PageSpeed Insights : 90+ ou tu ne paies pas"),
    tr(lang, "Si quieres, la cuido: hosting, seguridad, cambios e informe mensual de citas", "Si vols, la cuido: allotjament, seguretat, canvis i informe mensual de cites", "If you want, I take care of it: hosting, security, changes and a monthly bookings report", "Se vuoi, me ne occupo: hosting, sicurezza, modifiche e report mensile delle prenotazioni", "Wenn du willst, pflege ich sie: Hosting, Sicherheit, Änderungen und Monatsbericht der Termine", "Si tu veux, je m'en occupe : hébergement, sécurité, modifications et rapport mensuel des rendez-vous"),
  ];

  const PLANES = [
    { n: "A", t: tr(lang, "La web de la clínica", "La web de la clínica", "The clinic's website", "Il sito della clinica", "Die Website der Praxis", "Le site de la clinique"), p: "1.200 €", d: tr(lang, "Pago único. Citas online, asistente 24/7 con tus precios y agenda, SEO local, ficha de Google. Tuya para siempre. 90/100 o no la pagas.", "Pagament únic. Cites online, assistent 24/7 amb els teus preus i agenda, SEO local, fitxa de Google. Teva per sempre. 90/100 o no la pagues.", "One-off. Online bookings, 24/7 assistant with your prices and schedule, local SEO, Google profile. Yours forever. 90/100 or you don't pay.", "Pagamento unico. Prenotazioni online, assistente 24/7 con prezzi e agenda, SEO locale, scheda Google. Tuo per sempre. 90/100 o non lo paghi.", "Einmalig. Online-Termine, 24/7-Assistent mit Preisen und Kalender, lokales SEO, Google-Profil. Für immer dein. 90/100 oder du zahlst nicht.", "Paiement unique. Rendez-vous en ligne, assistant 24 h/24 avec prix et agenda, SEO local, fiche Google. À toi pour toujours. 90/100 ou tu ne paies pas.") },
    { n: "B", t: tr(lang, "La clínica, cuidada", "La clínica, cuidada", "The cared-for clinic", "La clinica, curata", "Die gepflegte Praxis", "La clinique, entretenue"), p: "400 € + 100 €/mes", d: tr(lang, "Todo el plan A + hosting, seguridad, cambios de contenido e informe mensual de citas. Primer mes gratis, sin permanencia.", "Tot el pla A + allotjament, seguretat, canvis de contingut i informe mensual de cites. Primer mes gratis, sense permanència.", "Everything in plan A + hosting, security, content changes and a monthly bookings report. First month free, no lock-in.", "Tutto il piano A + hosting, sicurezza, modifiche ai contenuti e report mensile delle prenotazioni. Primo mese gratis, senza vincoli.", "Alles aus Plan A + Hosting, Sicherheit, Inhaltsänderungen und Monatsbericht der Termine. Erster Monat gratis, keine Bindung.", "Tout le plan A + hébergement, sécurité, modifications de contenu et rapport mensuel des rendez-vous. Premier mois offert, sans engagement.") },
    { n: "C", t: tr(lang, "La clínica y sus redes", "La clínica i les seves xarxes", "The clinic and its socials", "La clinica e i suoi social", "Die Praxis und ihre Kanäle", "La clinique et ses réseaux"), p: "400 €/mes", d: tr(lang, "Todo el plan B + 3 vídeos verticales al mes para tus redes, con tu tono y tu barrio.", "Tot el pla B + 3 vídeos verticals al mes per a les teves xarxes, amb el teu to i el teu barri.", "Everything in plan B + 3 vertical videos a month for your socials, with your tone and your neighbourhood.", "Tutto il piano B + 3 video verticali al mese per i tuoi social, con il tuo tono e il tuo quartiere.", "Alles aus Plan B + 3 vertikale Videos im Monat für deine Kanäle, mit deinem Ton und deinem Viertel.", "Tout le plan B + 3 vidéos verticales par mois pour tes réseaux, avec ton ton et ton quartier.") },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: lang,
    mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Nav base="/" />
      <main id="contenido" className="px-6 pb-28 pt-32 md:px-12 md:pt-44">
        {/* 1 · Hero */}
        <p className="lbl text-ochre">{tr(lang, "sector · clínicas dentales", "sector · clíniques dentals", "sector · dental clinics", "settore · cliniche dentistiche", "Branche · Zahnarztpraxen", "secteur · cliniques dentaires")}</p>
        <h1 className="mt-6 font-sans font-medium text-h2">
          {tr(lang, "La web de tu clínica,", "El web de la teva clínica,", "Your clinic's website,", "Il sito della tua clinica,", "Die Website deiner Praxis,", "Le site de ta clinique,")}{" "}
          <em className="font-serif italic">{tr(lang, "contestando a las 23:47.", "contestant a les 23:47.", "answering at 11:47 pm.", "che risponde alle 23:47.", "das um 23:47 Uhr antwortet.", "qui répond à 23 h 47.")}</em>
        </h1>
        <p className="mt-6 max-w-2xl font-mono text-[13.5px] leading-relaxed text-mute">
          {tr(lang,
            "Webs a medida para clínicas dentales: citas online que se tocan con un dedo, asistente que contesta a las 23h, SEO local por ciudad y datos estructurados para que Google y las IA te encuentren. 1.200 €, precio cerrado por escrito, 7 días laborables, 90/100 o no la pagas.",
            "Webs a mida per a clíniques dentals: cites online que es toquen amb un dit, assistent que contesta a les 23h, SEO local per ciutat i dades estructurades perquè Google i les IA et trobin. 1.200 €, preu tancat per escrit, 7 dies hàbils, 90/100 o no la pagues.",
            "Custom websites for dental clinics: online bookings you tap with one finger, an assistant that answers at 11pm, local SEO by city and structured data so Google and the AIs find you. €1,200, fixed price in writing, 7 working days, 90/100 or you don't pay.",
            "Siti su misura per cliniche dentistiche: prenotazioni online che si toccano con un dito, assistente che risponde alle 23, SEO locale per città e dati strutturati perché Google e le IA ti trovino. 1.200 €, prezzo chiuso per iscritto, 7 giorni lavorativi, 90/100 o non lo paghi.",
            "Maßgeschneiderte Websites für Zahnarztpraxen: Online-Termine mit einem Finger, Assistent, der um 23 Uhr antwortet, lokales SEO pro Stadt und strukturierte Daten, damit Google und die KIs dich finden. 1.200 €, Festpreis schriftlich, 7 Werktage, 90/100 oder du zahlst nicht.",
            "Des sites sur mesure pour les cliniques dentaires : rendez-vous en ligne d'un doigt, assistant qui répond à 23 h, SEO local par ville et données structurées pour que Google et les IA te trouvent. 1 200 €, prix ferme par écrit, 7 jours ouvrés, 90/100 ou tu ne paies pas.")}
        </p>

        {/* CTA diagnóstico en el hero — la radiografía (auditoría 4.4) */}
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
          <Link href={L("/test")} className="lbl border border-ink bg-ink px-6 py-3.5 text-paper transition-colors hover:bg-ink/85 dark:border-nink dark:bg-nink dark:text-night">
            {tr(lang, "Radiografía de la web de tu clínica", "Radiografia del web de la teva clínica", "X-ray of your clinic's website", "Radiografia del sito della tua clinica", "Das Röntgenbild der Website deiner Praxis", "Radiographie du site de ta clinique")}{" "}
            <span aria-hidden>→</span>
          </Link>
          <p className="lbl text-mute">
            {tr(lang, "gratis · 3 minutos · sin registro · te la explico en tu idioma", "gratis · 3 minuts · sense registre · te l'explico en el teu idioma", "free · 3 minutes · no sign-up · explained in your language", "gratis · 3 minuti · senza registrazione · te la spiego nella tua lingua", "kostenlos · 3 Minuten · ohne Anmeldung · auf Deutsch erklärt", "gratuit · 3 minutes · sans inscription · expliquée dans ta langue")}
          </p>
        </div>

        {/* 2 · El problema → la solución */}
        <div className="mt-16 grid gap-10 md:grid-cols-2 md:gap-14">
          <div>
            <p className="lbl text-ochre">{tr(lang, "el problema", "el problema", "the problem", "il problema", "das Problem", "le problème")}</p>
            <p className="mt-4 font-sans text-xl font-medium leading-snug">
              {tr(lang,
                "En Cataluña hay 3.675 clínicas dentales autorizadas y casi todas fallan en lo mismo: el paciente con dolor llama a las 23h y nadie contesta; el 40% busca antes en Google y no te encuentra; y pedir cita desde el móvil no se puede hacer con un dedo.",
                "A Catalunya hi ha 3.675 clíniques dentals autoritzades i gairebé totes fallen en el mateix: el pacient amb dolor truca a les 23h i ningú contesta; el 40% busca abans a Google i no et troba; i demanar cita des del mòbil no es pot fer amb un dit.",
                "Catalonia has 3,675 authorised dental clinics and almost all fail at the same things: the patient in pain calls at 11pm and nobody answers; 40% search Google first and don't find you; and booking from a phone can't be done with one finger.",
                "In Catalogna ci sono 3.675 cliniche dentistiche autorizzate e quasi tutte falliscono sulle stesse cose: il paziente con dolore chiama alle 23 e nessuno risponde; il 40% cerca prima su Google e non ti trova; e prenotare dal telefono non si può fare con un dito.",
                "In Katalonien gibt es 3.675 zugelassene Zahnarztpraxen und fast alle scheitern am Gleichen: Der Patient mit Schmerzen ruft um 23 Uhr an und niemand antwortet; 40 % suchen vorher bei Google und finden dich nicht; und vom Handy aus kann man nicht mit einem Finger buchen.",
                "En Catalogne, il y a 3 675 cliniques dentaires autorisées et presque toutes échouent sur les mêmes points : le patient qui souffre appelle à 23 h et personne ne répond ; 40 % cherchent d'abord sur Google et ne te trouvent pas ; et prendre rendez-vous depuis le mobile ne se fait pas d'un doigt.")}
            </p>
          </div>
          <div>
            <p className="lbl text-ochre">{tr(lang, "la solución", "la solució", "the solution", "la soluzione", "die Lösung", "la solution")}</p>
            <p className="mt-4 font-sans text-xl font-medium leading-snug">
              {tr(lang,
                "Una web que contesta a las 23h, se reserva con un dedo y te encuentra quien te busca. 1.200 € cerrados por escrito, en 7 días laborables, y si no saca 90/100 en la herramienta pública de Google no la pagas.",
                "Un web que contesta a les 23h, es reserva amb un dit i et troba qui et busca. 1.200 € tancats per escrit, en 7 dies hàbils, i si no treu 90/100 a l'eina pública de Google no la pagues.",
                "A website that answers at 11pm, books with one finger and is found by those who look for you. €1,200 closed in writing, in 7 working days, and if it doesn't score 90/100 on Google's public tool you don't pay.",
                "Un sito che risponde alle 23, si prenota con un dito e ti fa trovare da chi ti cerca. 1.200 € chiusi per iscritto, in 7 giorni lavorativi, e se non prende 90/100 sullo strumento pubblico di Google non lo paghi.",
                "Eine Website, die um 23 Uhr antwortet, mit einem Finger bucht und von Suchenden gefunden wird. 1.200 € schriftlich festgelegt, in 7 Werktagen, und erreicht sie nicht 90/100 in Googles öffentlichem Tool, zahlst du nicht.",
                "Un site qui répond à 23 h, se réserve d'un doigt et se fait trouver par ceux qui te cherchent. 1 200 € fermes par écrit, en 7 jours ouvrés, et s'il n'obtient pas 90/100 à l'outil public de Google, tu ne paies pas.")}
            </p>
          </div>
        </div>

        {/* 3 · Qué incluye */}
        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {[
            {
              t: tr(lang, "Citas online", "Cites online", "Online bookings", "Prenotazioni online", "Online-Termine", "Rendez-vous en ligne"),
              d: tr(lang, "El paciente reserva con un dedo, 24/7. El 19% de las búsquedas de dentista en Google Maps son urgencias fuera de horario (nuestro estudio de 100 fichas, agosto de 2026).", "El pacient reserva amb un dit, 24/7. El 19% de les cerques de dentista a Google Maps són urgències fora d'horari (el nostre estudi de 100 fitxes, agost de 2026).", "Patients book with one finger, 24/7. 19% of dentist searches on Google Maps are out-of-hours emergencies (our study of 100 listings, August 2026).", "Il paziente prenota con un dito, 24/7. Il 19% delle ricerche di dentista su Google Maps sono urgenze fuori orario (il nostro studio su 100 schede, agosto 2026).", "Patienten buchen mit einem Finger, 24/7. 19 % der Zahnarzt-Suchen auf Google Maps sind Notfälle außerhalb der Sprechzeiten (unsere Auswertung von 100 Einträgen, August 2026).", "Le patient réserve d'un doigt, 24 h/24. 19 % des recherches de dentiste sur Google Maps sont des urgences hors horaires (notre étude de 100 fiches, août 2026)."),
            },
            {
              t: tr(lang, "Asistente 24/7", "Assistent 24/7", "24/7 assistant", "Assistente 24/7", "24/7-Assistent", "Assistant 24 h/24"),
              d: tr(lang, "Responde con TUS horarios, TUS precios y TU agenda. El 40% de los pacientes busca en internet su tratamiento antes de ir (Estudio Sanitas).", "Respon amb ELS TEUS horaris, ELS TEUS preus i LA TEVA agenda. El 40% dels pacients busca a internet el tractament abans d'anar-hi (Estudi Sanitas).", "Answers with YOUR hours, YOUR prices and YOUR diary. 40% of patients search online for their treatment before visiting (Sanitas study).", "Risponde con I TUOI orari, I TUOI prezzi e LA TUA agenda. Il 40% dei pazienti cerca online il trattamento prima di venire in clinica (studio Sanitas).", "Antwortet mit DEINEN Zeiten, DEINEN Preisen und DEINEM Kalender. 40 % der Patienten suchen die Behandlung vorab online (Sanitas-Studie).", "Répond avec TES horaires, TES prix et TON agenda. 40 % des patients cherchent en ligne leur soin avant de venir (étude Sanitas)."),
            },
            {
              t: tr(lang, "SEO local por ciudad", "SEO local per ciutat", "Local SEO by city", "SEO locale per città", "Lokales SEO pro Stadt", "SEO local par ville"),
              d: tr(lang, "Barcelona, Cardedeu, Granollers, Girona… para que te encuentren a ti, no al de al lado. Datos estructurados para Google y las IA.", "Barcelona, Cardedeu, Granollers, Girona… perquè et trobin a tu, no al del costat. Dades estructurades per a Google i les IA.", "Barcelona, Cardedeu, Granollers, Girona… so they find YOU, not the one next door. Structured data for Google and the AIs.", "Barcellona, Cardedeu, Granollers, Girona… perché trovino TE, non quello accanto. Dati strutturati per Google e le IA.", "Barcelona, Cardedeu, Granollers, Girona… damit sie DICH finden, nicht den nebenan. Strukturierte Daten für Google und die KIs.", "Barcelone, Cardedeu, Granollers, Gérone… pour qu'ils trouvent TOI, pas le voisin. Données structurées pour Google et les IA."),
            },
          ].map((s, i) => (
            <div key={i} className="border border-ink/18 bg-paper p-6 dark:border-nink/18 dark:bg-night">
              <p className="font-sans text-lg font-medium">{s.t}</p>
              <p className="mt-2 font-mono text-[12.5px] leading-relaxed text-ink/85 dark:text-nink/90">{s.d}</p>
            </div>
          ))}
        </div>

        {/* 4 · Cómo trabajo */}
        <div className="mt-16">
          <p className="lbl text-ochre">{tr(lang, "cómo trabajo", "com treballo", "how I work", "come lavoro", "wie ich arbeite", "comment je travaille")}</p>
          <div className="mt-6">
            {PASOS.map((p, i) => (
              <div key={i} className="grid grid-cols-12 items-baseline gap-x-4 border-t border-ink/18 py-4 last:border-b dark:border-nink/18">
                <span className="lbl col-span-1 text-ochre">{String(i + 1).padStart(2, "0")}</span>
                <p className="col-span-11 font-mono text-[13.5px] leading-relaxed text-ink/90 dark:text-nink/90">{p}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 5 · Los planes */}
        <div className="mt-16">
          <p className="lbl text-ochre">{tr(lang, "los planes", "els plans", "the plans", "i piani", "die Pläne", "les plans")}</p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {PLANES.map((pl) => (
              <div key={pl.n} className="border border-ink/18 bg-paper p-6 dark:border-nink/18 dark:bg-night">
                <span className="font-serif italic text-3xl text-gold">{pl.n}</span>
                <p className="mt-2 font-sans text-lg font-medium">{pl.t}</p>
                <p className="mt-1 font-sans text-xl font-medium">{pl.p}</p>
                <p className="mt-3 font-mono text-[12.5px] leading-relaxed text-ink/85 dark:text-nink/90">{pl.d}</p>
              </div>
            ))}
          </div>
          <p className="lbl mt-4 text-mute">
            {tr(lang, "¿Algo distinto? Cuéntamelo por WhatsApp y te digo si sé hacerlo o si no.", "Alguna cosa diferent? Explica-m'ho per WhatsApp i et dic si sé fer-ho o si no.", "Something different? Tell me on WhatsApp and I'll tell you if I can do it or not.", "Qualcosa di diverso? Raccontamelo su WhatsApp e ti dico se so farlo o no.", "Etwas anderes? Schreib mir auf WhatsApp und ich sage dir, ob ich es kann oder nicht.", "Quelque chose de différent ? Dis-le-moi sur WhatsApp et je te dirai si je sais le faire ou pas.")}
          </p>
        </div>

        {/* 6 · Programa Fundador (breve) */}
        <div className="mt-14 rounded-2xl border-2 border-gold/60 bg-paper p-6 dark:border-brassl/40 dark:bg-night">
          <p className="lbl text-ochre">{tr(lang, "programa fundador · solo 3 plazas", "programa fundador · només 3 places", "founder program · only 3 spots", "programma fondatore · solo 3 posti", "Gründerprogramm · nur 3 Plätze", "programme fondateur · 3 places seulement")}</p>
          <p className="mt-3 max-w-2xl font-mono text-[13.5px] leading-relaxed text-mute">
            {tr(lang,
              "Las 3 primeras clínicas, a 790€ en vez de 1.200€, a cambio de tu nombre, tu foto y la medición pública en esta web, y una reseña de Google cuando esté en marcha. Quedan 2 de 3.",
              "Les 3 primeres clíniques, a 790€ en lloc de 1.200€, a canvi del teu nom, la teva foto i el mesurament públic en aquest web, i una ressenya de Google quan estigui en marxa. En queden 2 de 3.",
              "The first 3 clinics, at €790 instead of €1,200, in exchange for your name, your photo and the public measurement on this website, and a Google review once it's live. 2 of 3 left.",
              "Le prime 3 cliniche, a 790 € invece di 1.200 €, in cambio del tuo nome, la tua foto e la misurazione pubblica su questo sito, e una recensione Google quando sarà attivo. Restano 2 posti su 3.",
              "Die ersten 3 Praxen: 790 € statt 1.200 €, im Austausch für deinen Namen, dein Foto und die öffentliche Messung auf dieser Website sowie eine Google-Bewertung, sobald sie läuft. Noch 2 von 3 Plätzen.",
              "Les 3 premières cliniques, à 790 € au lieu de 1 200 €, en échange de ton nom, ta photo et la mesure publique sur ce site, et un avis Google une fois en ligne. Il reste 2 places sur 3.")}
          </p>
          <a href={"https://wa.me/34674979752?text=" + encodeURIComponent(tr(lang, "Quiero la plaza del Programa Fundador (790€). ¿Me cuentas cómo va?", "Vull la plaça del Programa Fundador (790€). M'expliques com va?", "I want the Founder Program spot (€790). How does it work?", "Voglio il posto del Programma Fondatore (790 €). Come funziona?", "Ich möchte den Gründerprogramm-Platz (790 €). Wie läuft es?", "Je veux la place du Programme Fondateur (790 €). Comment ça marche ?"))} target="_blank" rel="noopener noreferrer"
            className="lbl mt-4 inline-block rounded-full bg-ink px-5 py-2.5 text-paper dark:bg-nink dark:text-night">
            {tr(lang, "Quiero mi plaza ↗", "Vull la meva plaça ↗", "I want my spot ↗", "Voglio il mio posto ↗", "Ich will meinen Platz ↗", "Je veux ma place ↗")}
          </a>
        </div>

        {/* 7 · Prueba de oficio — en una línea, sin disculpa */}
        <div className="mt-16 border-l-2 border-ochre pl-5">
          <p className="font-mono text-[13.5px] leading-relaxed text-ink/90 dark:text-nink/95">
            {tr(lang,
              "Prueba de oficio con números que puedes comprobar: una óptica de Cardedeu (95/100, medición enlazada) y una constructora de Barcelona. El taller se especializó en clínicas dentales después — el trabajo de antes demuestra cómo se hacen las cosas.",
              "Prova d'ofici amb números que pots comprovar: una òptica de Cardedeu (95/100, mesurament enllaçat) i una constructora de Barcelona. El taller es va especialitzar en clíniques dentals després — la feina d'abans demostra com es fan les coses.",
              "Proof of craft with numbers you can check: an optician's in Cardedeu (95/100, linked measurement) and a construction company in Barcelona. The studio specialised in dental clinics afterwards — the earlier work shows how things are done.",
              "Prova del mestiere con numeri verificabili: un'ottica a Cardedeu (95/100, misurazione linkata) e una ditta edile a Barcellona. Il laboratorio si è specializzato in cliniche dentistiche dopo — il lavoro di prima dimostra come si fanno le cose.",
              "Handwerksbeweis mit prüfbaren Zahlen: ein Optiker in Cardedeu (95/100, verlinkte Messung) und ein Bauunternehmen in Barcelona. Das Studio hat sich danach auf Zahnarztpraxen spezialisiert — die frühere Arbeit zeigt, wie Dinge gemacht werden.",
              "Preuve du savoir-faire avec des chiffres vérifiables : un opticien à Cardedeu (95/100, mesure liée) et une entreprise de construction à Barcelone. L'atelier s'est spécialisé dans les cliniques dentaires après — le travail d'avant montre comment on fait les choses.")}
          </p>
        </div>

        {/* 8 · FAQ */}
        <div className="mt-20">
          <p className="lbl text-ochre">{tr(lang, "preguntas frecuentes", "preguntes freqüents", "frequently asked questions", "domande frequenti", "häufige Fragen", "questions fréquentes")}</p>
          <div className="mt-8 space-y-8">
            {FAQ.map((f, i) => (
              <div key={i} className="border-b border-ink/15 pb-6 dark:border-nink/15">
                <p className="font-sans text-lg font-medium">{f.q}</p>
                <p className="mt-2 max-w-2xl font-mono text-[13px] leading-relaxed text-ink/85 dark:text-nink/90">{f.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 9 · CTA final */}
        <div className="mt-20">
          <Link href={L("/presupuesto")} className="lbl border border-ink bg-ink px-6 py-3.5 text-paper transition-colors hover:bg-ink/85 dark:border-nink dark:bg-nink dark:text-night">
            {tr(lang, "Calcular el presupuesto de mi clínica →", "Calcular el pressupost de la meva clínica →", "Calculate my clinic's quote →", "Calcola il preventivo della mia clinica →", "Angebot für meine Praxis berechnen →", "Calculer le devis de ma clinique →")}
          </Link>
          <Link href={L("/test")} className="group lbl ml-6 text-ochre transition-colors hover:text-ink">
            {tr(lang, "o hacerle la radiografía a la web actual", "o fer-li la radiografia al web actual", "or get an X-ray of your current website", "o fare la radiografia al sito attuale", "oder ein Röntgenbild der aktuellen Website machen lassen", "ou radiographier le site actuel")}{" "}
            <span className="inline-block transition-transform duration-500 group-hover:translate-x-1">↗</span>
          </Link>
          {/* Regla del taller: dato que se afirma, dato que se cita — y se enlaza. */}
        <p className="mt-14 max-w-2xl font-mono text-[12.5px] leading-relaxed text-mute">
          {tr(lang,
            "De dónde salen estas cifras: las 3.675 clínicas autorizadas son el Registre de centres sanitaris de la Generalitat (2026); el 40% es el estudio Sanitas; el 19% de urgencias y el 100% de fallos en móvil salen de nuestra propia auditoría de 100 fichas de clínicas catalanas (agosto de 2026). Método, muestra y desglose: ",
            "D'on surten aquestes xifres: les 3.675 clíniques autoritzades són el Registre de centres sanitaris de la Generalitat (2026); el 40% és l'estudi Sanitas; el 19% d'urgències i el 100% de fallades al mòbil surten de la nostra pròpia auditoria de 100 fitxes de clíniques catalanes (agost de 2026). Mètode, mostra i desglossament: ",
            "Where these figures come from: the 3,675 authorised clinics are the Registre de centres sanitaris of the Generalitat (2026); the 40% is the Sanitas study; the 19% of emergencies and the 100% mobile failures come from our own audit of 100 Catalan clinic listings (August 2026). Method, sample and breakdown: ",
            "Da dove vengono questi numeri: le 3.675 cliniche autorizzate sono il Registre de centres sanitaris della Generalitat (2026); il 40% è lo studio Sanitas; il 19% di urgenze e il 100% di guasti da mobile vengono dalla nostra revisione di 100 schede di cliniche catalane (agosto 2026). Metodo, campione e dettaglio: ",
            "Woher diese Zahlen stammen: die 3.675 zugelassenen Praxen kommen aus dem Registre de centres sanitaris der Generalitat (2026); die 40 % sind die Sanitas-Studie; die 19 % Notfälle und die 100 % Mobilfehler stammen aus unserer eigenen Auswertung von 100 Einträgen katalanischer Praxen (August 2026). Methode, Stichprobe und Aufschlüsselung: ",
            "D'où viennent ces chiffres : les 3 675 cliniques autorisées viennent du Registre de centres sanitaris de la Generalitat (2026) ; les 40 % viennent de l'étude Sanitas ; les 19 % d'urgences et les 100 % d'échecs sur mobile sortent de notre propre audit de 100 fiches de cliniques catalanes (août 2026). Méthode, échantillon et détail : ")}
          <Link
            href={(lang === "es" || lang === "ca") ? L("/estudio/webs-clinicas-dentales-catalunya-2026") : "/estudio/webs-clinicas-dentales-catalunya-2026"}
            className="text-ochre underline decoration-dotted underline-offset-4"
            hrefLang={(lang === "es" || lang === "ca") ? undefined : "es"}>
            {tr(lang, "nuestro estudio de 2026 (en castellano y catalán)", "el nostre estudi de 2026", "our 2026 study (in Spanish and Catalan)", "il nostro studio 2026 (in spagnolo e catalano)", "unsere Studie 2026 (auf Spanisch und Katalanisch)", "notre étude 2026 (en espagnol et catalan)")}
          </Link>
          {tr(lang, ". Si algo de esto cambia, se corrige aquí.", ". Si algun d'això canvia, es corregeix aquí.", ". If any of this changes, we fix it here.", ". Se qualcosa cambia, lo correggiamo qui.", ". Wenn sich etwas daran ändert, wird es hier korrigiert.", ". Si l'un de ces chiffres change, on corrige ici.")}
        </p>

        <div className="mt-14 border-t border-ink/15 pt-6 dark:border-nink/15">
            <p className="lbl text-mute">
              {tr(lang,
                "También hago la web de tu clínica en:",
                "També faig el web de la teva clínica a:",
                "I also build your clinic's website in:",
                "Faccio anche il sito della tua clinica a:",
                "Ich baue die Website deiner Praxis auch in:",
                "Je fais aussi le site de ta clinique à :")}
            </p>
            <p className="lbl mt-3 flex flex-wrap gap-x-4 gap-y-2 text-ochre">
              {CIUDADES_DENTAL.map((x) => (
                <Link key={x.slug} href={L(`/sectores/clinicas-dentales/${x.slug}`)} className="transition-colors hover:text-ink">
                  {x.nombre}
                </Link>
              ))}
              <Link href={L("/diseno-web-cardedeu")} className="transition-colors hover:text-ink">Cardedeu</Link>
            </p>
          </div>
        </div>

        <LegalStrip className="mt-20" />
      </main>
    </>
  );
}
