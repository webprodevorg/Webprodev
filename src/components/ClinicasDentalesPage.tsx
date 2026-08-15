import Link from "next/link";
import Nav from "@/components/Nav";
import LegalStrip from "@/components/LegalStrip";
import { tr, withLang, type Lang } from "@/lib/i18n";

/* /sectores/clinicas-dentales — landing pilar del nicho (v3.87, Gerard).
   Toda la web se especializa en clínicas dentales; los primeros clientes
   (óptica, reformas) se mantienen como prueba real de oficio. Solo datos
   con fuente; cero humo. */

export default function ClinicasDentalesPage({ lang }: { lang: Lang }) {
  const L = (p: string) => withLang(lang, p);

  const FAQ = [
    {
      q: tr(lang, "¿Cuánto cuesta la web de una clínica dental?", "Quant costa la web d'una clínica dental?", "How much does a dental clinic website cost?", "Quanto costa il sito di una clinica dentale?", "Was kostet die Website einer Zahnarztpraxis?", "Combien coûte le site d'une clinique dentaire ?"),
      a: tr(lang,
        "Landing a medida desde 600 €; web completa con funciones (citas online, chatbot con tus precios y agenda, SEO local) 1.200 €; con IA a medida desde 2.500 €. Precio cerrado por escrito antes de empezar.",
        "Landing a mida des de 600 €; web completa amb funcions (cites online, xatbot amb els teus preus i agenda, SEO local) 1.200 €; amb IA a mida des de 2.500 €. Preu tancat per escrit abans de començar.",
        "Custom landing from €600; full website with features (online bookings, chatbot with your prices and diary, local SEO) €1,200; custom AI from €2,500. Closed price in writing before starting.",
        "Landing su misura da 600 €; sito completo con funzioni (prenotazioni online, chatbot con i tuoi prezzi e l'agenda, SEO locale) 1.200 €; con IA su misura da 2.500 €. Prezzo chiuso per iscritto prima di iniziare.",
        "Maßgeschneiderte Landing ab 600 €; komplette Website mit Funktionen (Online-Termine, Chatbot mit deinen Preisen und deinem Kalender, lokales SEO) 1.200 €; mit KI nach Maß ab 2.500 €. Festpreis schriftlich vor Beginn.",
        "Landing sur mesure à partir de 600 € ; site complet avec fonctions (rendez-vous en ligne, chatbot avec tes prix et ton agenda, SEO local) 1.200 € ; avec IA sur mesure dès 2.500 €. Prix ferme par écrit avant de commencer."),
    },
    {
      q: tr(lang, "¿Cuándo veo algo funcionando?", "Quan veig alguna cosa funcionant?", "When do I see something working?", "Quando vedo qualcosa funzionare?", "Wann sehe ich etwas Funktionierendes?", "Quand est-ce que je vois quelque chose fonctionner ?"),
      a: tr(lang,
        "Antes de pagar la segunda mitad. Trabajo por hitos: 50 % al empezar y 50 % cuando la ves publicada y medida. El plazo se cierra por escrito en el presupuesto.",
        "Abans de pagar la segona meitat. Treballo per fites: 50 % en començar i 50 % quan la veus publicada i mesurada. El termini es tanca per escrit al pressupost.",
        "Before you pay the second half. I work by milestones: 50% at the start and 50% when you see it live and measured. The deadline is closed in writing in the quote.",
        "Prima di pagare la seconda metà. Lavoro a traguardi: 50% all'inizio e 50% quando la vedi pubblicata e misurata. I tempi si chiudono per iscritto nel preventivo.",
        "Bevor du die zweite Hälfte zahlst. Ich arbeite mit Meilensteinen: 50% am Anfang, 50% wenn du sie veröffentlicht und gemessen siehst. Der Termin wird schriftlich im Angebot festgehalten.",
        "Avant de payer la seconde moitié. Je travaille par jalons : 50 % au début et 50 % quand tu la vois publiée et mesurée. Le délai est fixé par écrit dans le devis."),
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
        "Los primeros clientes del taller, con sus mediciones enlazadas: una óptica de Cardedeu (95/100 en la herramienta pública de Google) y una constructora de Barcelona. Ahora el taller se especializa solo en clínicas dentales: esos casos demuestran el oficio; el nicho nuevo es la especialización.",
        "Els primers clients del taller, amb les seves mesures enllaçades: una òptica de Cardedeu (95/100 a l'eina pública de Google) i una constructora de Barcelona. Ara el taller s'especialitza només en clíniques dentals: aquests casos demostren l'ofici; el nínxol nou és l'especialització.",
        "The studio's first clients, with their measurements linked: an optician's in Cardedeu (95/100 on Google's public tool) and a construction company in Barcelona. The studio now specialises only in dental clinics: those cases prove the craft; the new niche is the specialisation.",
        "I primi clienti del laboratorio, con le loro misurazioni linkate: un'ottica a Cardedeu (95/100 nello strumento pubblico di Google) e una ditta edile a Barcellona. Ora il laboratorio si specializza solo in cliniche dentistiche: questi casi dimostrano il mestiere; la nuova nicchia è la specializzazione.",
        "Die ersten Kunden des Studios, mit verlinkten Messungen: ein Optiker in Cardedeu (95/100 im öffentlichen Google-Tool) und ein Bauunternehmen in Barcelona. Jetzt spezialisiert sich das Studio nur noch auf Zahnarztpraxen: Diese Fälle beweisen das Handwerk; die neue Nische ist die Spezialisierung.",
        "Les premiers clients de l'atelier, avec leurs mesures liées : un opticien à Cardedeu (95/100 sur l'outil public de Google) et une entreprise de construction à Barcelone. L'atelier se spécialise désormais uniquement dans les cliniques dentaires : ces cas prouvent le savoir-faire ; le nouveau créneau, c'est la spécialisation."),
    },
  ];

  return (
    <>
      <Nav base="/" />
      <main id="contenido" className="px-6 pb-28 pt-32 md:px-12 md:pt-44">
        <p className="lbl text-ochre">{tr(lang, "sector · clínicas dentales", "sector · clíniques dentals", "sector · dental clinics", "settore · cliniche dentistiche", "Branche · Zahnarztpraxen", "secteur · cliniques dentaires")}</p>
        <h1 className="mt-6 font-sans font-medium text-h2">
          {tr(lang, "La web de tu clínica,", "El web de la teva clínica,", "Your clinic's website,", "Il sito della tua clinica,", "Die Website deiner Praxis,", "Le site de ta clinique,")}{" "}
          <em className="font-serif italic">{tr(lang, "hecha a mano.", "fet a mà.", "handmade.", "fatto a mano.", "von Hand gemacht.", "fait main.")}</em>
        </h1>
        <p className="mt-6 max-w-2xl font-mono text-[13.5px] leading-relaxed text-mute">
          {tr(lang,
            "Webs a medida para clínicas dentales: citas online que se tocan con un dedo, asistente que contesta a las 23h, SEO local por ciudad y datos estructurados para que Google y las IA te encuentren. Sin plantillas, con precio cerrado por escrito y medido con la herramienta pública de Google.",
            "Webs a mida per a clíniques dentals: cites online que es toquen amb un dit, assistent que contesta a les 23h, SEO local per ciutat i dades estructurades perquè Google i les IA et trobin. Sense plantilles, amb preu tancat per escrit i mesurat amb l'eina pública de Google.",
            "Custom websites for dental clinics: online bookings you tap with one finger, an assistant that answers at 11pm, local SEO by city and structured data so Google and the AIs find you. No templates, fixed price in writing, measured with Google's public tool.",
            "Siti su misura per cliniche dentistiche: prenotazioni online che si toccano con un dito, assistente che risponde alle 23, SEO locale per città e dati strutturati perché Google e le IA ti trovino. Niente modelli, prezzo chiuso per iscritto e misurato con lo strumento pubblico di Google.",
            "Maßgeschneiderte Websites für Zahnarztpraxen: Online-Termine mit einem Finger, Assistent, der um 23 Uhr antwortet, lokales SEO pro Stadt und strukturierte Daten, damit Google und die KIs dich finden. Keine Vorlagen, Festpreis schriftlich, gemessen mit dem öffentlichen Google-Tool.",
            "Des sites sur mesure pour les cliniques dentaires : rendez-vous en ligne d'un doigt, assistant qui répond à 23 h, SEO local par ville et données structurées pour que Google et les IA te trouvent. Ni gabarits, prix ferme par écrit et mesuré avec l'outil public de Google.")}
        </p>

        {/* servicios específicos del nicho */}
        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {[
            {
              t: tr(lang, "Citas online", "Cites online", "Online bookings", "Prenotazioni online", "Online-Termine", "Rendez-vous en ligne"),
              d: tr(lang, "El paciente reserva con un dedo, 24/7. El 19% de las búsquedas de dentista son urgencias fuera de horario.", "El pacient reserva amb un dit, 24/7. El 19% de les cerques de dentista són urgències fora d'horari.", "Patients book with one finger, 24/7. 19% of dentist searches are out-of-hours emergencies.", "Il paziente prenota con un dito, 24/7. Il 19% delle ricerche di dentista sono urgenze fuori orario.", "Patienten buchen mit einem Finger, 24/7. 19 % der Zahnarzt-Suchen sind Notfälle außerhalb der Zeiten.", "Le patient réserve d'un doigt, 24 h/24. 19 % des recherches de dentiste sont des urgences hors horaires."),
            },
            {
              t: tr(lang, "Asistente 24/7", "Assistent 24/7", "24/7 assistant", "Assistente 24/7", "24/7-Assistent", "Assistant 24 h/24"),
              d: tr(lang, "Responde con TUS horarios, TUS precios y TU agenda. El 40% de los pacientes busca antes en Google.", "Respon amb ELS TEUS horaris, ELS TEUS preus i LA TEVA agenda. El 40% dels pacients busca abans a Google.", "Answers with YOUR hours, YOUR prices and YOUR diary. 40% of patients search Google first.", "Risponde con I TUOI orari, I TUOI prezzi e LA TUA agenda. Il 40% dei pazienti cerca prima su Google.", "Antwortet mit DEINEN Zeiten, DEINEN Preisen und DEINEM Kalender. 40 % der Patienten suchen vorher bei Google.", "Répond avec TES horaires, TES prix et TON agenda. 40 % des patients cherchent d'abord sur Google."),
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

        {/* honestidad: primeros clientes */}
        <div className="mt-16 border-l-2 border-ochre pl-5">
          <p className="font-mono text-[13.5px] leading-relaxed text-ink/90 dark:text-nink/95">
            {tr(lang,
              "Los primeros clientes del taller (una óptica de Cardedeu, 95/100 medido, y una constructora de Barcelona) siguen en /#obra como prueba del oficio. Ahora el taller se especializa solo en clínicas dentales: el trabajo de antes demuestra cómo se hacen las cosas; el nicho nuevo es la especialización.",
              "Els primers clients del taller (una òptica de Cardedeu, 95/100 mesurat, i una constructora de Barcelona) segueixen a /#obra com a prova de l'ofici. Ara el taller s'especialitza només en clíniques dentals: la feina d'abans demostra com es fan les coses; el nínxol nou és l'especialització.",
              "The studio's first clients (an optician's in Cardedeu, measured 95/100, and a construction company in Barcelona) remain at /#obra as proof of the craft. The studio now specialises only in dental clinics: the earlier work shows how things are done; the new niche is the specialisation.",
              "I primi clienti del laboratorio (un'ottica a Cardedeu, 95/100 misurato, e una ditta edile a Barcellona) restano su /#obra come prova del mestiere. Ora il laboratorio si specializza solo in cliniche dentistiche: il lavoro di prima dimostra come si fanno le cose; la nuova nicchia è la specializzazione.",
              "Die ersten Kunden des Studios (ein Optiker in Cardedeu, gemessen 95/100, und ein Bauunternehmen in Barcelona) bleiben unter /#obra als Beweis des Handwerks. Jetzt spezialisiert sich das Studio nur noch auf Zahnarztpraxen: Die frühere Arbeit zeigt, wie Dinge gemacht werden; die neue Nische ist die Spezialisierung.",
              "Les premiers clients de l'atelier (un opticien à Cardedeu, 95/100 mesuré, et une entreprise de construction à Barcelone) restent sur /#obra comme preuve du savoir-faire. L'atelier se spécialise désormais uniquement dans les cliniques dentaires : le travail d'avant montre comment on fait les choses ; le nouveau créneau, c'est la spécialisation.")}
          </p>
        </div>

        {/* FAQ */}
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

        {/* CTA */}
        <div className="mt-20">
          <Link href={L("/presupuesto")} className="lbl border border-ink bg-ink px-6 py-3.5 text-paper transition-colors hover:bg-ink/85 dark:border-nink dark:bg-nink dark:text-night">
            {tr(lang, "Calcular el presupuesto de mi clínica →", "Calcular el pressupost de la meva clínica →", "Calculate my clinic's quote →", "Calcola il preventivo della mia clinica →", "Angebot für meine Praxis berechnen →", "Calculer le devis de ma clinique →")}
          </Link>
          <Link href={L("/test")} className="group lbl ml-6 text-ochre transition-colors hover:text-ink">
            {tr(lang, "o pasarle el diagnóstico a la web actual", "o passar-li el diagnòstic al web actual", "or run the diagnostic on the current website", "o fare la diagnosi al sito attuale", "oder die aktuelle Website prüfen lassen", "ou faire passer le diagnostic au site actuel")}{" "}
            <span className="inline-block transition-transform duration-500 group-hover:translate-x-1">↗</span>
          </Link>
        </div>

        <LegalStrip className="mt-20" />
      </main>
    </>
  );
}
