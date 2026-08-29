import Link from "next/link";
import Nav from "@/components/Nav";
import LegalStrip from "@/components/LegalStrip";
import { tr, withLang, type Lang } from "@/lib/i18n";
import { CIUDADES_DENTAL, ciudadPorSlug } from "@/lib/ciudadesDental";

/* /sectores/clinicas-dentales/[ciudad] — landings ciudad × dental
   (auditoría 5.2, v3.94.37): una URL por ciudad + nicho, con el dato
   oficial de la Generalitat (nº de clínicas autorizadas) como
   diferenciador local. Mismo esqueleto que la landing pilar, con la
   ciudad interpolada. Solo datos con fuente; cero humo. */

function R({ lang, ciudad, n, es, ca, en, it, de, fr }: {
  lang: Lang;
  ciudad: string;
  n: number;
  es: string; ca: string; en: string; it: string; de: string; fr: string;
}) {
  return tr(lang, es, ca, en, it, de, fr)
    .replaceAll("{ciudad}", ciudad)
    .replaceAll("{n}", String(n));
}

export default function LandingCiudadDental({ lang, slug }: { lang: Lang; slug: string }) {
  const L = (p: string) => withLang(lang, p);
  const c = ciudadPorSlug(slug);
  if (!c) return null;
  const { nombre: ciudad, n } = c;

  const PRE = { es: "en", ca: "a", en: "in", it: "a", de: "in", fr: "à" } as const;
  const p = `${PRE[lang]} ${ciudad}`;

  const FAQ = [
    {
      q: R({ lang, ciudad, n, es: `¿Cuánto cuesta la web de una clínica dental ${p}?`, ca: `Quant costa el web d'una clínica dental ${p}?`, en: `How much does a dental clinic website cost ${p}?`, it: `Quanto costa il sito di una clinica dentale ${p}?`, de: `Was kostet die Website einer Zahnarztpraxis ${p}?`, fr: `Combien coûte le site d'une clinique dentaire ${p} ?` }),
      a: R({ lang, ciudad, n,
        es: "1.200 € a pago único (citas online, asistente 24/7, SEO local de tu ciudad, ficha de Google; tuya para siempre; 90/100 o no la pagas). Con mantenimiento: 400 € de arranque + 100 €/mes. Con vídeos para redes: 400 €/mes. Precio cerrado por escrito antes de empezar.",
        ca: "1.200 € a pagament únic (cites online, assistent 24/7, SEO local de la teva ciutat, fitxa de Google; teva per sempre; 90/100 o no la pagues). Amb manteniment: 400 € d'engegada + 100 €/mes. Amb vídeos per a xarxes: 400 €/mes. Preu tancat per escrit abans de començar.",
        en: "€1,200 one-off (online bookings, 24/7 assistant, local SEO for your city, Google profile; yours forever; 90/100 or you don't pay). With care: €400 setup + €100/month. With social videos: €400/month. Fixed price in writing before we start.",
        it: "1.200 € a pagamento unico (prenotazioni online, assistente 24/7, SEO locale della tua città, scheda Google; tuo per sempre; 90/100 o non lo paghi). Con manutenzione: 400 € di avvio + 100 €/mese. Con video per i social: 400 €/mese. Prezzo chiuso per iscritto prima di iniziare.",
        de: "1.200 € einmalig (Online-Termine, 24/7-Assistent, lokales SEO für deine Stadt, Google-Profil; gehört für immer dir; 90/100 oder du zahlst nicht). Mit Pflege: 400 € Start + 100 €/Monat. Mit Social-Videos: 400 €/Monat. Festpreis schriftlich vor Beginn.",
        fr: "1 200 € en paiement unique (réservation en ligne, assistant 24 h/24, SEO local de ta ville, fiche Google ; à toi pour toujours ; 90/100 ou tu ne paies pas). Avec maintenance : 400 € de démarrage + 100 €/mois. Avec vidéos réseaux : 400 €/mois. Prix ferme par écrit avant de commencer." }),
    },
    {
      q: R({ lang, ciudad, n, es: "¿Cuándo veo algo funcionando?", ca: "Quan veig alguna cosa funcionant?", en: "When do I see something working?", it: "Quando vedo qualcosa funzionare?", de: "Wann sehe ich etwas Funktionierendes?", fr: "Quand est-ce que je vois quelque chose fonctionner ?" }),
      a: R({ lang, ciudad, n,
        es: "La web está en marcha en 7 días laborables desde que arrancamos — y el plazo se cierra por escrito en el presupuesto, sin sorpresas.",
        ca: "El web està en marxa en 7 dies hàbils des que arrenquem — i el termini es tanca per escrit al pressupost, sense sorpreses.",
        en: "The website is live within 7 working days of starting — and the deadline is set in writing in the quote, no surprises.",
        it: "Il sito è attivo entro 7 giorni lavorativi dall'avvio — e i tempi sono chiusi per iscritto nel preventivo, senza sorprese.",
        de: "Die Website ist innerhalb von 7 Werktagen nach Start live — und der Termin steht schriftlich im Angebot, keine Überraschungen.",
        fr: "Le site est en ligne sous 7 jours ouvrés après le démarrage — et le délai est fixé par écrit dans le devis, sans surprises." }),
    },
    {
      q: R({ lang, ciudad, n, es: `¿Trabajas ${p}?`, ca: `Treballes ${p}?`, en: `Do you work ${p}?`, it: `Lavori ${p}?`, de: `Arbeitest du ${p}?`, fr: `Tu travailles ${p} ?` }),
      a: R({ lang, ciudad, n,
        es: `Sí: ${ciudad}, Cardedeu, Barcelona, Granollers, Girona y toda Catalunya — remoto de principio a fin, con visitas cuando el proyecto lo pide. El SEO local se hace para TU ciudad, con tus barrios y tus búsquedas.`,
        ca: `Sí: ${ciudad}, Cardedeu, Barcelona, Granollers, Girona i tota Catalunya — remot de principi a fi, amb visites quan el projecte ho demana. El SEO local es fa per a LA TEVA ciutat, amb els teus barris i les teves cerques.`,
        en: `Yes: ${ciudad}, Cardedeu, Barcelona, Granollers, Girona and all of Catalonia — remote from start to finish, with visits when the project calls for it. Local SEO is built for YOUR city, with your neighbourhoods and your searches.`,
        it: `Sì: ${ciudad}, Cardedeu, Barcellona, Granollers, Girona e tutta la Catalogna — da remoto dall'inizio alla fine, con visite quando il progetto lo richiede. La SEO locale è fatta per LA TUA città, con i tuoi quartieri e le tue ricerche.`,
        de: `Ja: ${ciudad}, Cardedeu, Barcelona, Granollers, Girona und ganz Katalonien — von Anfang bis Ende remote, mit Besuchen, wenn das Projekt es erfordert. Lokales SEO wird für DEINE Stadt gemacht, mit deinen Vierteln und deinen Suchanfragen.`,
        fr: `Oui : ${ciudad}, Cardedeu, Barcelone, Granollers, Gérone et toute la Catalogne — à distance du début à la fin, avec des visites quand le projet le demande. Le SEO local est fait pour TA ville, avec tes quartiers et tes recherches.` }),
    },
    {
      q: R({ lang, ciudad, n, es: "¿Qué casos reales puedes enseñarme?", ca: "Quins casos reals em pots ensenyar?", en: "What real cases can you show me?", it: "Quali casi reali puoi mostrarmi?", de: "Welche echten Fälle kannst du mir zeigen?", fr: "Quels cas réels peux-tu me montrer ?" }),
      a: R({ lang, ciudad, n,
        es: "Una óptica de Cardedeu con la web medida (95/100 en la herramienta pública de Google, medición enlazada) y una constructora de Barcelona. No son clínicas dentales — el taller se especializó después — pero demuestran el oficio con números que puedes comprobar.",
        ca: "Una òptica de Cardedeu amb el web mesurat (95/100 a l'eina pública de Google, mesurament enllaçat) i una constructora de Barcelona. No són clíniques dentals — el taller es va especialitzar després — però demostren l'ofici amb números que pots comprovar.",
        en: "An optician's in Cardedeu with a measured website (95/100 on Google's public tool, linked measurement) and a construction company in Barcelona. They aren't dental clinics — the studio specialised afterwards — but they prove the craft with numbers you can check.",
        it: "Un'ottica a Cardedeu con il sito misurato (95/100 sullo strumento pubblico di Google, misurazione linkata) e una ditta edile a Barcellona. Non sono cliniche dentistiche — il laboratorio si è specializzato dopo — ma dimostrano il mestiere con numeri verificabili.",
        de: "Ein Optiker in Cardedeu mit gemessener Website (95/100 in Googles öffentlichem Tool, verlinkte Messung) und ein Bauunternehmen in Barcelona. Keine Zahnarztpraxen — das Studio hat sich danach spezialisiert — aber sie beweisen das Handwerk mit prüfbaren Zahlen.",
        fr: "Un opticien à Cardedeu avec un site mesuré (95/100 sur l'outil public de Google, mesure liée) et une entreprise de construction à Barcelone. Ce ne sont pas des cliniques dentaires — l'atelier s'est spécialisé après — mais ils prouvent le savoir-faire avec des chiffres vérifiables." }),
    },
  ];

  const PASOS = [
    R({ lang, ciudad, n, es: `Me cuentas tu clínica y lo que necesitas (por WhatsApp, 5 minutos)`, ca: `M'expliques la teva clínica i el que necessites (per WhatsApp, 5 minuts)`, en: `You tell me about your clinic and what you need (WhatsApp, 5 minutes)`, it: `Mi racconti la tua clinica e cosa ti serve (WhatsApp, 5 minuti)`, de: `Du erzählst mir von deiner Praxis und deinem Bedarf (WhatsApp, 5 Minuten)`, fr: `Tu me parles de ta clinique et de tes besoins (WhatsApp, 5 minutes)` }),
    R({ lang, ciudad, n, es: "Precio y plazo por escrito, antes de nada", ca: "Preu i termini per escrit, abans de res", en: "Price and deadline in writing, before anything", it: "Prezzo e tempi per iscritto, prima di tutto", de: "Preis und Termin schriftlich, vor allem anderen", fr: "Prix et délai par écrit, avant tout" }),
    R({ lang, ciudad, n, es: "Construyo la web: citas online, asistente con tus datos, SEO local de tu ciudad", ca: "Construeixo el web: cites online, assistent amb les teves dades, SEO local de la teva ciutat", en: "I build the website: online bookings, assistant with your data, local SEO for your city", it: "Costruisco il sito: prenotazioni online, assistente con i tuoi dati, SEO locale della tua città", de: "Ich baue die Website: Online-Termine, Assistent mit deinen Daten, lokales SEO für deine Stadt", fr: "Je construis le site : réservation en ligne, assistant avec tes données, SEO local de ta ville" }),
    R({ lang, ciudad, n, es: "En 7 días laborables la mides tú en PageSpeed Insights: 90+ o no la pagas", ca: "En 7 dies hàbils la mesures tu a PageSpeed Insights: 90+ o no la pagues", en: "Within 7 working days you measure it yourself in PageSpeed Insights: 90+ or you don't pay", it: "Entro 7 giorni lavorativi la misuri tu in PageSpeed Insights: 90+ o non paghi", de: "Innerhalb von 7 Werktagen misst du selbst in PageSpeed Insights: 90+ oder du zahlst nicht", fr: "Sous 7 jours ouvrés, tu la mesures toi-même dans PageSpeed Insights : 90+ ou tu ne paies pas" }),
    R({ lang, ciudad, n, es: "Si quieres, la cuido: hosting, seguridad, cambios e informe mensual de citas", ca: "Si vols, la cuido: allotjament, seguretat, canvis i informe mensual de cites", en: "If you want, I take care of it: hosting, security, changes and a monthly bookings report", it: "Se vuoi, me ne occupo: hosting, sicurezza, modifiche e report mensile delle prenotazioni", de: "Wenn du willst, pflege ich sie: Hosting, Sicherheit, Änderungen und Monatsbericht der Termine", fr: "Si tu veux, je m'en occupe : hébergement, sécurité, modifications et rapport mensuel des rendez-vous" }),
  ];

  const PLANES = [
    { n: "A", t: R({ lang, ciudad, n, es: "La web de la clínica", ca: "La web de la clínica", en: "The clinic's website", it: "Il sito della clinica", de: "Die Website der Praxis", fr: "Le site de la clinique" }), p: "1.200 €", d: R({ lang, ciudad, n, es: "Pago único. Citas online, asistente 24/7 con tus precios y agenda, SEO local de tu ciudad, ficha de Google. Tuya para siempre. 90/100 o no la pagas.", ca: "Pagament únic. Cites online, assistent 24/7 amb els teus preus i agenda, SEO local de la teva ciutat, fitxa de Google. Teva per sempre. 90/100 o no la pagues.", en: "One-off. Online bookings, 24/7 assistant with your prices and schedule, local SEO for your city, Google profile. Yours forever. 90/100 or you don't pay.", it: "Pagamento unico. Prenotazioni online, assistente 24/7 con prezzi e agenda, SEO locale della tua città, scheda Google. Tuo per sempre. 90/100 o non lo paghi.", de: "Einmalig. Online-Termine, 24/7-Assistent mit Preisen und Kalender, lokales SEO für deine Stadt, Google-Profil. Für immer dein. 90/100 oder du zahlst nicht.", fr: "Paiement unique. Rendez-vous en ligne, assistant 24 h/24 avec prix et agenda, SEO local de ta ville, fiche Google. À toi pour toujours. 90/100 ou tu ne paies pas." }) },
    { n: "B", t: R({ lang, ciudad, n, es: "La clínica, cuidada", ca: "La clínica, cuidada", en: "The cared-for clinic", it: "La clinica, curata", de: "Die gepflegte Praxis", fr: "La clinique, entretenue" }), p: "400 € + 100 €/mes", d: R({ lang, ciudad, n, es: "Todo el plan A + hosting, seguridad, cambios de contenido e informe mensual de citas. Primer mes gratis, sin permanencia.", ca: "Tot el pla A + allotjament, seguretat, canvis de contingut i informe mensual de cites. Primer mes gratis, sense permanència.", en: "Everything in plan A + hosting, security, content changes and a monthly bookings report. First month free, no lock-in.", it: "Tutto il piano A + hosting, sicurezza, modifiche ai contenuti e report mensile delle prenotazioni. Primo mese gratis, senza vincoli.", de: "Alles aus Plan A + Hosting, Sicherheit, Inhaltsänderungen und Monatsbericht der Termine. Erster Monat gratis, keine Bindung.", fr: "Tout le plan A + hébergement, sécurité, modifications de contenu et rapport mensuel des rendez-vous. Premier mois offert, sans engagement." }) },
    { n: "C", t: R({ lang, ciudad, n, es: "La clínica y sus redes", ca: "La clínica i les seves xarxes", en: "The clinic and its socials", it: "La clinica e i suoi social", de: "Die Praxis und ihre Kanäle", fr: "La clinique et ses réseaux" }), p: "400 €/mes", d: R({ lang, ciudad, n, es: "Todo el plan B + 3 vídeos verticales al mes para tus redes, con tu tono y tu barrio.", ca: "Tot el pla B + 3 vídeos verticals al mes per a les teves xarxes, amb el teu to i el teu barri.", en: "Everything in plan B + 3 vertical videos a month for your socials, with your tone and your neighbourhood.", it: "Tutto il piano B + 3 video verticali al mese per i tuoi social, con il tuo tono e il tuo quartiere.", de: "Alles aus Plan B + 3 vertikale Videos im Monat für deine Kanäle, mit deinem Ton und deinem Viertel.", fr: "Tout le plan B + 3 vidéos verticales par mois pour tes réseaux, avec ton ton et ton quartier." }) },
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
        <p className="lbl text-ochre">{R({ lang, ciudad, n, es: `sector · clínicas dentales · ${ciudad}`, ca: `sector · clíniques dentals · ${ciudad}`, en: `sector · dental clinics · ${ciudad}`, it: `settore · cliniche dentistiche · ${ciudad}`, de: `Branche · Zahnarztpraxen · ${ciudad}`, fr: `secteur · cliniques dentaires · ${ciudad}` })}</p>
        <h1 className="mt-6 font-sans font-medium text-h2">
          {R({ lang, ciudad, n, es: `La web de tu clínica dental ${p},`, ca: `El web de la teva clínica dental ${p},`, en: `Your dental clinic's website ${p},`, it: `Il sito della tua clinica dentale ${p},`, de: `Die Website deiner Zahnarztpraxis ${p},`, fr: `Le site de ta clinique dentaire ${p},` })}{" "}
          <em className="font-serif italic">{R({ lang, ciudad, n, es: "contestando a las 23:47.", ca: "contestant a les 23:47.", en: "answering at 11:47 pm.", it: "che risponde alle 23:47.", de: "das um 23:47 Uhr antwortet.", fr: "qui répond à 23 h 47." })}</em>
        </h1>
        <p className="mt-6 max-w-2xl font-mono text-[13.5px] leading-relaxed text-mute">
          {R({ lang, ciudad, n,
            es: `Webs a medida para clínicas dentales ${p}: citas online que se tocan con un dedo, asistente que contesta a las 23h, SEO local de ${ciudad} y datos estructurados para que Google y las IA te encuentren. 1.200 €, precio cerrado por escrito, 7 días laborables, 90/100 o no la pagas.`,
            ca: `Webs a mida per a clíniques dentals ${p}: cites online que es toquen amb un dit, assistent que contesta a les 23h, SEO local de ${ciudad} i dades estructurades perquè Google i les IA et trobin. 1.200 €, preu tancat per escrit, 7 dies hàbils, 90/100 o no la pagues.`,
            en: `Custom websites for dental clinics ${p}: online bookings you tap with one finger, an assistant that answers at 11pm, local SEO for ${ciudad} and structured data so Google and the AIs find you. €1,200, fixed price in writing, 7 working days, 90/100 or you don't pay.`,
            it: `Siti su misura per cliniche dentistiche ${p}: prenotazioni online che si toccano con un dito, assistente che risponde alle 23, SEO locale di ${ciudad} e dati strutturati perché Google e le IA ti trovino. 1.200 €, prezzo chiuso per iscritto, 7 giorni lavorativi, 90/100 o non lo paghi.`,
            de: `Maßgeschneiderte Websites für Zahnarztpraxen ${p}: Online-Termine mit einem Finger, Assistent, der um 23 Uhr antwortet, lokales SEO für ${ciudad} und strukturierte Daten, damit Google und die KIs dich finden. 1.200 €, Festpreis schriftlich, 7 Werktage, 90/100 oder du zahlst nicht.`,
            fr: `Des sites sur mesure pour les cliniques dentaires ${p} : rendez-vous en ligne d'un doigt, assistant qui répond à 23 h, SEO local de ${ciudad} et données structurées pour que Google et les IA te trouvent. 1 200 €, prix ferme par écrit, 7 jours ouvrés, 90/100 ou tu ne paies pas.` })}
        </p>

        {/* CTA diagnóstico en el hero — la radiografía */}
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
          <Link href={L("/test")} className="lbl border border-ink bg-ink px-6 py-3.5 text-paper transition-colors hover:bg-ink/85 dark:border-nink dark:bg-nink dark:text-night">
            {R({ lang, ciudad, n, es: `Radiografía de la web de tu clínica ${p}`, ca: `Radiografia del web de la teva clínica ${p}`, en: `X-ray of your clinic's website ${p}`, it: `Radiografia del sito della tua clinica ${p}`, de: `Das Röntgenbild der Website deiner Praxis ${p}`, fr: `Radiographie du site de ta clinique ${p}` })}{" "}
            <span aria-hidden>→</span>
          </Link>
          <p className="lbl text-mute">
            {R({ lang, ciudad, n, es: "gratis · 3 minutos · sin registro · te la explico en tu idioma", ca: "gratis · 3 minuts · sense registre · te l'explico en el teu idioma", en: "free · 3 minutes · no sign-up · explained in your language", it: "gratis · 3 minuti · senza registrazione · te la spiego nella tua lingua", de: "kostenlos · 3 Minuten · ohne Anmeldung · auf Deutsch erklärt", fr: "gratuit · 3 minutes · sans inscription · expliquée dans ta langue" })}
          </p>
        </div>

        {/* 2 · El dato local — el diferenciador (auditoría 5.2) */}
        <div className="mt-16 border-l-2 border-ochre pl-5">
          <p className="lbl text-ochre">{R({ lang, ciudad, n, es: `el dato de ${ciudad}`, ca: `la dada de ${ciudad}`, en: `the ${ciudad} fact`, it: `il dato su ${ciudad}`, de: `die ${ciudad}-Zahl`, fr: `le chiffre de ${ciudad}` })}</p>
          <p className="mt-4 max-w-2xl font-mono text-[13.5px] leading-relaxed text-ink/90 dark:text-nink/95">
            {R({ lang, ciudad, n,
              es: `En ${ciudad} hay ${n} clínicas dentales autorizadas (Registre de centres sanitaris, Generalitat de Catalunya). De todas ellas, solo unas pocas aparecen cuando alguien busca «dentista ${ciudad}» a las 23:00. Con ${n} clínicas compitiendo por las mismas búsquedas, aparecer no es un lujo: es la diferencia entre llenar la agenda y llenar la de la clínica de al lado.`,
              ca: `A ${ciudad} hi ha ${n} clíniques dentals autoritzades (Registre de centres sanitaris, Generalitat de Catalunya). De totes elles, només unes poques apareixen quan algú busca «dentista ${ciudad}» a les 23:00. Amb ${n} clíniques competint per les mateixes cerques, aparèixer no és un luxe: és la diferència entre omplir l'agenda i omplir la de la clínica del costat.`,
              en: `${ciudad} has ${n} authorised dental clinics (Registre de centres sanitaris, Generalitat de Catalunya). Of all of them, only a handful appear when someone searches for "dentist ${ciudad}" at 11pm. With ${n} clinics competing for the same searches, showing up is not a luxury: it's the difference between a full diary and filling the diary of the clinic next door.`,
              it: `A ${ciudad} ci sono ${n} cliniche dentistiche autorizzate (Registre de centres sanitaris, Generalitat de Catalunya). Di tutte, solo poche compaiono quando qualcuno cerca «dentista ${ciudad}» alle 23:00. Con ${n} cliniche in competizione per le stesse ricerche, comparire non è un lusso: è la differenza tra riempire l'agenda e riempire quella della clinica accanto.`,
              de: `In ${ciudad} gibt es ${n} zugelassene Zahnarztpraxen (Registre de centres sanitaris, Generalitat de Catalunya). Von allen erscheinen nur wenige, wenn jemand um 23 Uhr nach „Zahnarzt ${ciudad}“ sucht. Bei ${n} Praxen, die um dieselben Suchanfragen konkurrieren, ist Sichtbarkeit kein Luxus: Sie entscheidet, ob dein Kalender voll wird oder der der Praxis nebenan.`,
              fr: `À ${ciudad}, il y a ${n} cliniques dentaires autorisées (Registre de centres sanitaris, Generalitat de Catalunya). Parmi elles, seules quelques-unes apparaissent quand quelqu'un cherche « dentiste ${ciudad} » à 23 h. Avec ${n} cliniques en concurrence pour les mêmes recherches, apparaître n'est pas un luxe : c'est la différence entre remplir ton agenda et remplir celui de la clinique d'à côté.` })}
          </p>
          <p className="lbl mt-3 text-mute">
            {R({ lang, ciudad, n,
              es: "Fuente: Registre de centres sanitaris de la Generalitat (dataset 67jd-4x4g, actualizado el 11-08-2026).",
              ca: "Font: Registre de centres sanitaris de la Generalitat (dataset 67jd-4x4g, actualitzat l'11-08-2026).",
              en: "Source: Generalitat de Catalunya's register of health centres (dataset 67jd-4x4g, updated 11-08-2026).",
              it: "Fonte: Registre de centres sanitaris della Generalitat (dataset 67jd-4x4g, aggiornato l'11-08-2026).",
              de: "Quelle: Registre de centres sanitaris der Generalitat (Datensatz 67jd-4x4g, aktualisiert am 11-08-2026).",
              fr: "Source : Registre de centres sanitaris de la Generalitat (jeu de données 67jd-4x4g, mis à jour le 11-08-2026)." })}
          </p>
        </div>

        {/* 3 · El problema → la solución */}
        <div className="mt-16 grid gap-10 md:grid-cols-2 md:gap-14">
          <div>
            <p className="lbl text-ochre">{R({ lang, ciudad, n, es: "el problema", ca: "el problema", en: "the problem", it: "il problema", de: "das Problem", fr: "le problème" })}</p>
            <p className="mt-4 font-sans text-xl font-medium leading-snug">
              {R({ lang, ciudad, n,
                es: "El paciente con dolor llama a las 23h y nadie contesta; el 40% busca antes en Google y no te encuentra; y pedir cita desde el móvil no se puede hacer con un dedo. En una ciudad con docenas de clínicas, eso es quedarse fuera de la conversación.",
                ca: "El pacient amb dolor truca a les 23h i ningú contesta; el 40% busca abans a Google i no et troba; i demanar cita des del mòbil no es pot fer amb un dit. En una ciutat amb dotzenes de clíniques, això és quedar-se fora de la conversa.",
                en: "The patient in pain calls at 11pm and nobody answers; 40% search Google first and don't find you; and booking from a phone can't be done with one finger. In a city with dozens of clinics, that means staying out of the conversation.",
                it: "Il paziente con dolore chiama alle 23 e nessuno risponde; il 40% cerca prima su Google e non ti trova; e prenotare dal telefono non si può fare con un dito. In una città con decine di cliniche, significa restare fuori dalla conversazione.",
                de: "Der Patient mit Schmerzen ruft um 23 Uhr an und niemand antwortet; 40 % suchen vorher bei Google und finden dich nicht; und vom Handy aus kann man nicht mit einem Finger buchen. In einer Stadt mit Dutzenden Praxen heißt das: draußen bleiben.",
                fr: "Le patient qui souffre appelle à 23 h et personne ne répond ; 40 % cherchent d'abord sur Google et ne te trouvent pas ; et prendre rendez-vous depuis le mobile ne se fait pas d'un doigt. Dans une ville avec des dizaines de cliniques, c'est rester hors de la conversation." })}
            </p>
          </div>
          <div>
            <p className="lbl text-ochre">{R({ lang, ciudad, n, es: "la solución", ca: "la solució", en: "the solution", it: "la soluzione", de: "die Lösung", fr: "la solution" })}</p>
            <p className="mt-4 font-sans text-xl font-medium leading-snug">
              {R({ lang, ciudad, n,
                es: "Una web que contesta a las 23h, se reserva con un dedo y te encuentra quien te busca. 1.200 € cerrados por escrito, en 7 días laborables, y si no saca 90/100 en la herramienta pública de Google no la pagas.",
                ca: "Un web que contesta a les 23h, es reserva amb un dit i et troba qui et busca. 1.200 € tancats per escrit, en 7 dies hàbils, i si no treu 90/100 a l'eina pública de Google no la pagues.",
                en: "A website that answers at 11pm, books with one finger and is found by those who look for you. €1,200 closed in writing, in 7 working days, and if it doesn't score 90/100 on Google's public tool you don't pay.",
                it: "Un sito che risponde alle 23, si prenota con un dito e ti fa trovare da chi ti cerca. 1.200 € chiusi per iscritto, in 7 giorni lavorativi, e se non prende 90/100 sullo strumento pubblico di Google non lo paghi.",
                de: "Eine Website, die um 23 Uhr antwortet, mit einem Finger bucht und von Suchenden gefunden wird. 1.200 € schriftlich festgelegt, in 7 Werktagen, und erreicht sie nicht 90/100 in Googles öffentlichem Tool, zahlst du nicht.",
                fr: "Un site qui répond à 23 h, se réserve d'un doigt et se fait trouver par ceux qui te cherchent. 1 200 € fermes par écrit, en 7 jours ouvrés, et s'il n'obtient pas 90/100 à l'outil public de Google, tu ne paies pas." })}
            </p>
          </div>
        </div>

        {/* 4 · Qué incluye */}
        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {[
            {
              t: R({ lang, ciudad, n, es: "Citas online", ca: "Cites online", en: "Online bookings", it: "Prenotazioni online", de: "Online-Termine", fr: "Rendez-vous en ligne" }),
              d: R({ lang, ciudad, n, es: "El paciente reserva con un dedo, 24/7. El 19% de las búsquedas de dentista en Google Maps son urgencias fuera de horario (nuestro estudio de 100 fichas, agosto de 2026).", ca: "El pacient reserva amb un dit, 24/7. El 19% de les cerques de dentista a Google Maps són urgències fora d'horari (el nostre estudi de 100 fitxes, agost de 2026).", en: "Patients book with one finger, 24/7. 19% of dentist searches on Google Maps are out-of-hours emergencies (our study of 100 listings, August 2026).", it: "Il paziente prenota con un dito, 24/7. Il 19% delle ricerche di dentista su Google Maps sono urgenze fuori orario (il nostro studio su 100 schede, agosto 2026).", de: "Patienten buchen mit einem Finger, 24/7. 19 % der Zahnarzt-Suchen auf Google Maps sind Notfälle außerhalb der Sprechzeiten (unsere Auswertung von 100 Einträgen, August 2026).", fr: "Le patient réserve d'un doigt, 24 h/24. 19 % des recherches de dentiste sur Google Maps sont des urgences hors horaires (notre étude de 100 fiches, août 2026)." }),
            },
            {
              t: R({ lang, ciudad, n, es: "Asistente 24/7", ca: "Assistent 24/7", en: "24/7 assistant", it: "Assistente 24/7", de: "24/7-Assistent", fr: "Assistant 24 h/24" }),
              d: R({ lang, ciudad, n, es: "Responde con TUS horarios, TUS precios y TU agenda. El 40% de los pacientes busca en internet su tratamiento dental antes de ir (Estudio Sanitas).", ca: "Respon amb ELS TEUS horaris, ELS TEUS preus i LA TEVA agenda. El 40% dels pacients busca a internet el tractament dental abans d'anar (Estudi Sanitas).", en: "Answers with YOUR hours, YOUR prices and YOUR diary. 40% of patients search online for their dental treatment before visiting (Sanitas study).", it: "Risponde con I TUOI orari, I TUOI prezzi e LA TUA agenda. Il 40% dei pazienti cerca online il trattamento dentale prima di andare in clinica (studio Sanitas).", de: "Antwortet mit DEINEN Zeiten, DEINEN Preisen und DEINEM Kalender. 40 % der Patienten suchen die Zahnbehandlung vorab online (Sanitas-Studie).", fr: "Répond avec TES horaires, TES prix et TON agenda. 40 % des patients cherchent en ligne leur soin dentaire avant de venir (étude Sanitas)." }),
            },
            {
              t: R({ lang, ciudad, n, es: `SEO local de ${ciudad}`, ca: `SEO local de ${ciudad}`, en: `Local SEO for ${ciudad}`, it: `SEO locale di ${ciudad}`, de: `Lokales SEO für ${ciudad}`, fr: `SEO local de ${ciudad}` }),
              d: R({ lang, ciudad, n, es: `Para que te encuentren a ti, no al de al lado: búsquedas de «dentista ${ciudad}», tus barrios, tus horarios. Datos estructurados para Google y las IA.`, ca: `Perquè et trobin a tu, no al del costat: cerques de «dentista ${ciudad}», els teus barris, els teus horaris. Dades estructurades per a Google i les IA.`, en: `So they find YOU, not the one next door: "dentist ${ciudad}" searches, your neighbourhoods, your hours. Structured data for Google and the AIs.`, it: `Perché trovino TE, non quello accanto: ricerche «dentista ${ciudad}», i tuoi quartieri, i tuoi orari. Dati strutturati per Google e le IA.`, de: `Damit sie DICH finden, nicht den nebenan: „Zahnarzt ${ciudad}“-Suchen, deine Viertel, deine Zeiten. Strukturierte Daten für Google und die KIs.`, fr: `Pour qu'ils trouvent TOI, pas le voisin : recherches « dentiste ${ciudad} », tes quartiers, tes horaires. Données structurées pour Google et les IA.` }),
            },
          ].map((s, i) => (
            <div key={i} className="border border-ink/18 bg-paper p-6 dark:border-nink/18 dark:bg-night">
              <p className="font-sans text-lg font-medium">{s.t}</p>
              <p className="mt-2 font-mono text-[12.5px] leading-relaxed text-ink/85 dark:text-nink/90">{s.d}</p>
            </div>
          ))}
        </div>

        {/* 5 · Cómo trabajo */}
        <div className="mt-16">
          <p className="lbl text-ochre">{R({ lang, ciudad, n, es: "cómo trabajo", ca: "com treballo", en: "how I work", it: "come lavoro", de: "wie ich arbeite", fr: "comment je travaille" })}</p>
          <div className="mt-6">
            {PASOS.map((p, i) => (
              <div key={i} className="grid grid-cols-12 items-baseline gap-x-4 border-t border-ink/18 py-4 last:border-b dark:border-nink/18">
                <span className="lbl col-span-1 text-ochre">{String(i + 1).padStart(2, "0")}</span>
                <p className="col-span-11 font-mono text-[13.5px] leading-relaxed text-ink/90 dark:text-nink/90">{p}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 6 · Los planes */}
        <div className="mt-16">
          <p className="lbl text-ochre">{R({ lang, ciudad, n, es: "los planes", ca: "els plans", en: "the plans", it: "i piani", de: "die Pläne", fr: "les plans" })}</p>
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
            {R({ lang, ciudad, n,
              es: "¿Algo distinto? Cuéntamelo por WhatsApp y te digo si sé hacerlo o si no.",
              ca: "Alguna cosa diferent? Explica-m'ho per WhatsApp i et dic si sé fer-ho o si no.",
              en: "Something different? Tell me on WhatsApp and I'll tell you if I can do it or not.",
              it: "Qualcosa di diverso? Raccontamelo su WhatsApp e ti dico se so farlo o no.",
              de: "Etwas anderes? Schreib mir auf WhatsApp und ich sage dir, ob ich es kann oder nicht.",
              fr: "Quelque chose de différent ? Dis-le-moi sur WhatsApp et je te dirai si je sais le faire ou pas." })}
          </p>
        </div>

        {/* 7 · Programa Fundador (breve) */}
        <div className="mt-14 rounded-2xl border-2 border-gold/60 bg-paper p-6 dark:border-brassl/40 dark:bg-night">
          <p className="lbl text-ochre">{R({ lang, ciudad, n, es: "programa fundador · solo 3 plazas", ca: "programa fundador · només 3 places", en: "founder program · only 3 spots", it: "programma fondatore · solo 3 posti", de: "Gründerprogramm · nur 3 Plätze", fr: "programme fondateur · 3 places seulement" })}</p>
          <p className="mt-3 max-w-2xl font-mono text-[13.5px] leading-relaxed text-mute">
            {R({ lang, ciudad, n,
              es: "Las 3 primeras clínicas, a 790€ en vez de 1.200€, a cambio de tu nombre, tu foto y la medición pública en esta web, y una reseña de Google cuando esté en marcha. Quedan 2 de 3.",
              ca: "Les 3 primeres clíniques, a 790€ en lloc de 1.200€, a canvi del teu nom, la teva foto i el mesurament públic en aquest web, i una ressenya de Google quan estigui en marxa. En queden 2 de 3.",
              en: "The first 3 clinics, at €790 instead of €1,200, in exchange for your name, your photo and the public measurement on this website, and a Google review once it's live. 2 of 3 left.",
              it: "Le prime 3 cliniche, a 790 € invece di 1.200 €, in cambio del tuo nome, la tua foto e la misurazione pubblica su questo sito, e una recensione Google quando sarà attivo. Restano 2 posti su 3.",
              de: "Die ersten 3 Praxen: 790 € statt 1.200 €, im Austausch für deinen Namen, dein Foto und die öffentliche Messung auf dieser Website sowie eine Google-Bewertung, sobald sie läuft. Noch 2 von 3 Plätzen.",
              fr: "Les 3 premières cliniques, à 790 € au lieu de 1 200 €, en échange de ton nom, ta photo et la mesure publique sur ce site, et un avis Google une fois en ligne. Il reste 2 places sur 3." })}
          </p>
          <a href={"https://wa.me/34674979752?text=" + encodeURIComponent(R({ lang, ciudad, n, es: "Quiero la plaza del Programa Fundador (790€). ¿Me cuentas cómo va?", ca: "Vull la plaça del Programa Fundador (790€). M'expliques com va?", en: "I want the Founder Program spot (€790). How does it work?", it: "Voglio il posto del Programma Fondatore (790 €). Come funziona?", de: "Ich möchte den Gründerprogramm-Platz (790 €). Wie läuft es?", fr: "Je veux la place du Programme Fondateur (790 €). Comment ça marche ?" }))} target="_blank" rel="noopener noreferrer"
            className="lbl mt-4 inline-block rounded-full bg-ink px-5 py-2.5 text-paper dark:bg-nink dark:text-night">
            {R({ lang, ciudad, n, es: "Quiero mi plaza ↗", ca: "Vull la meva plaça ↗", en: "I want my spot ↗", it: "Voglio il mio posto ↗", de: "Ich will meinen Platz ↗", fr: "Je veux ma place ↗" })}
          </a>
        </div>

        {/* 8 · Prueba de oficio — una línea, sin disculpa */}
        <div className="mt-16 border-l-2 border-ochre pl-5">
          <p className="font-mono text-[13.5px] leading-relaxed text-ink/90 dark:text-nink/95">
            {R({ lang, ciudad, n,
              es: "Prueba de oficio con números que puedes comprobar: una óptica de Cardedeu (95/100, medición enlazada) y una constructora de Barcelona. El taller se especializó en clínicas dentales después — el trabajo de antes demuestra cómo se hacen las cosas.",
              ca: "Prova d'ofici amb números que pots comprovar: una òptica de Cardedeu (95/100, mesurament enllaçat) i una constructora de Barcelona. El taller es va especialitzar en clíniques dentals després — la feina d'abans demostra com es fan les coses.",
              en: "Proof of craft with numbers you can check: an optician's in Cardedeu (95/100, linked measurement) and a construction company in Barcelona. The studio specialised in dental clinics afterwards — the earlier work shows how things are done.",
              it: "Prova del mestiere con numeri verificabili: un'ottica a Cardedeu (95/100, misurazione linkata) e una ditta edile a Barcellona. Il laboratorio si è specializzato in cliniche dentistiche dopo — il lavoro di prima dimostra come si fanno le cose.",
              de: "Handwerksbeweis mit prüfbaren Zahlen: ein Optiker in Cardedeu (95/100, verlinkte Messung) und ein Bauunternehmen in Barcelona. Das Studio hat sich danach auf Zahnarztpraxen spezialisiert — die frühere Arbeit zeigt, wie Dinge gemacht werden.",
              fr: "Preuve du savoir-faire avec des chiffres vérifiables : un opticien à Cardedeu (95/100, mesure liée) et une entreprise de construction à Barcelone. L'atelier s'est spécialisé dans les cliniques dentaires après — le travail d'avant montre comment on fait les choses." })}
          </p>
        </div>

        {/* 9 · FAQ */}
        <div className="mt-20">
          <p className="lbl text-ochre">{R({ lang, ciudad, n, es: "preguntas frecuentes", ca: "preguntes freqüents", en: "frequently asked questions", it: "domande frequenti", de: "häufige Fragen", fr: "questions fréquentes" })}</p>
          <div className="mt-8 space-y-8">
            {FAQ.map((f, i) => (
              <div key={i} className="border-b border-ink/15 pb-6 dark:border-nink/15">
                <p className="font-sans text-lg font-medium">{f.q}</p>
                <p className="mt-2 max-w-2xl font-mono text-[13px] leading-relaxed text-ink/85 dark:text-nink/90">{f.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 10 · CTA final + ciudades hermanas */}
        <div className="mt-20">
          <Link href={L("/presupuesto")} className="lbl border border-ink bg-ink px-6 py-3.5 text-paper transition-colors hover:bg-ink/85 dark:border-nink dark:bg-nink dark:text-night">
            {R({ lang, ciudad, n, es: "Calcular el presupuesto de mi clínica →", ca: "Calcular el pressupost de la meva clínica →", en: "Calculate my clinic's quote →", it: "Calcola il preventivo della mia clinica →", de: "Angebot für meine Praxis berechnen →", fr: "Calculer le devis de ma clinique →" })}
          </Link>
          <Link href={L("/test")} className="group lbl ml-6 text-ochre transition-colors hover:text-ink">
            {R({ lang, ciudad, n, es: "o hacerle la radiografía a la web actual", ca: "o fer-li la radiografia al web actual", en: "or get an X-ray of your current website", it: "o fare la radiografia al sito attuale", de: "oder ein Röntgenbild der aktuellen Website machen lassen", fr: "ou radiographier le site actuel" })}{" "}
            <span className="inline-block transition-transform duration-500 group-hover:translate-x-1">↗</span>
          </Link>
          <div className="mt-14 border-t border-ink/15 pt-6 dark:border-nink/15">
            <p className="lbl text-mute">
              {R({ lang, ciudad, n,
                es: "También hago la web de tu clínica en:",
                ca: "També faig el web de la teva clínica a:",
                en: "I also build your clinic's website in:",
                it: "Faccio anche il sito della tua clinica a:",
                de: "Ich baue die Website deiner Praxis auch in:",
                fr: "Je fais aussi le site de ta clinique à :" })}
            </p>
            <p className="lbl mt-3 flex flex-wrap gap-x-4 gap-y-2 text-ochre">
              {CIUDADES_DENTAL.filter((x) => x.slug !== slug).map((x) => (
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
