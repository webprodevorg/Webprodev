import Link from "next/link";
import Nav from "@/components/Nav";
import LegalStrip from "@/components/LegalStrip";
import { tr, withLang, type Lang } from "@/lib/i18n";

/* /sectores/opticas — landing sectorial con doctrina intacta: solo números
   citables (Google) y el caso real con su medición enlazada.
   v3.22: cuerpo compartido en los 6 idiomas; cada ruta pasa su `lang`. */

export default function OpticasPage({ lang }: { lang: Lang }) {
  const L = (p: string) => withLang(lang, p);

  const FAQ = [
    {
      q: tr(lang, "¿Cuánto cuesta la web de una óptica?", "Quant costa la web d'una òptica?", "How much does a website for an optician's cost?", "Quanto costa il sito di un'ottica?", "Was kostet die Website eines Optikergeschäfts?", "Combien coûte le site d'un magasin d'optique ?"),
      a: tr(lang,
        "Landing a medida desde 600 €; web completa con funciones (citas, chatbot con tus precios y agenda) 1.200 €. Precio cerrado por escrito antes de empezar — sin sorpresas ni letra pequeña.",
        "Landing a mida des de 600 €; web completa amb funcions (cites, xatbot amb els teus preus i agenda) 1.200 €. Preu tancat per escrit abans de començar — sense sorpreses ni lletra petita.",
        "Custom landing page from €600; full website with features (appointments, chatbot with your prices and diary) €1,200. Closed price in writing before starting — no surprises, no small print.",
        "Landing su misura da 600 €; sito completo con funzioni (appuntamenti, chatbot con i tuoi prezzi e l'agenda) 1.200 €. Prezzo chiuso per iscritto prima di iniziare — senza sorprese né clausole.",
        "Maßgeschneiderte Landing ab 600 €; komplette Website mit Funktionen (Termine, Chatbot mit deinen Preisen und deinem Kalender) 1.200 €. Festpreis schriftlich vor Beginn — keine Überraschungen, kein Kleingedrucktes.",
        "Landing sur mesure à partir de 600 € ; site complet avec fonctions (rendez-vous, chatbot avec tes prix et ton agenda) 1.200 €. Prix ferme par écrit avant de commencer — sans surprise ni petites lignes."),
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
      q: tr(lang, "¿Trabajas fuera de Barcelona?", "Treballes fora de Barcelona?", "Do you work outside Barcelona?", "Lavori fuori Barcellona?", "Arbeitest du außerhalb Barcelonas?", "Tu travailles en dehors de Barcelone ?"),
      a: tr(lang,
        "Sí: toda Catalunya. La última óptica está en Cardedeu (Vallès Oriental). Remoto de principio a fin, con visitas puntuales cuando el proyecto lo pide.",
        "Sí: tot Catalunya. L'última òptica és a Cardedeu (Vallès Oriental). Remot de principi a fi, amb visites puntuals quan el projecte ho demana.",
        "Yes: all of Catalonia. The latest optician's is in Cardedeu (Vallès Oriental). Remote from start to finish, with on-site visits when the project calls for it.",
        "Sì: tutta la Catalogna. L'ultima ottica è a Cardedeu (Vallès Oriental). Da remoto dall'inizio alla fine, con visite puntuali quando il progetto lo richiede.",
        "Ja: ganz Katalonien. Das neueste Optikergeschäft ist in Cardedeu (Vallès Oriental). Remote von Anfang bis Ende, mit Besuchen vor Ort, wenn das Projekt es verlangt.",
        "Oui : toute la Catalogne. Le dernier opticien est à Cardedeu (Vallès Oriental). À distance du début à la fin, avec des visites ponctuelles quand le projet le demande."),
    },
  ];

  const LLEVA: [string, string][] = [
    [tr(lang, "Escaparate digital a medida", "Aparador digital a mida", "Custom digital shop window", "Vetrina digitale su misura", "Maßgeschneidertes digitales Schaufenster", "Vitrine digitale sur mesure"),
     tr(lang, "Tu colección y tu tienda tratadas como vitrina, no como catálogo de stock. Hecha a mano, sin plantillas.", "La teva col·lecció i la teva botiga tractades com a vitrina, no com a catàleg d'stock. Feta a mà, sense plantilles.", "Your collection and your shop treated as a window display, not a stock catalogue. Handmade, no templates.", "La tua collezione e il tuo negozio trattati come una vetrina, non come un catalogo di stock. Fatto a mano, senza template.", "Deine Kollektion und dein Laden als Schaufenster behandelt, nicht als Lagerkatalog. Handgemacht, ohne Vorlagen.", "Ta collection et ta boutique traitées comme une vitrine, pas comme un catalogue de stock. Fait main, sans template.")],
    [tr(lang, "SEO local para tu ciudad", "SEO local per a la teva ciutat", "Local SEO for your town", "SEO locale per la tua città", "Lokales SEO für deine Stadt", "SEO local pour ta ville"),
     tr(lang, "Que quien busca «óptica en tu ciudad» o «gafas graduadas cerca» te encuentre a ti: ficha de Google, reseñas y web hablando el mismo idioma.", "Que qui busca «òptica a la teva ciutat» o «ulleres graduades a prop» et trobi a tu: fitxa de Google, ressenyes i web parlant el mateix idioma.", "So that anyone searching \"optician in your town\" or \"prescription glasses near me\" finds you: Google profile, reviews and website speaking the same language.", "Così chi cerca «ottica nella tua città» o «occhiali da vista vicino» trova te: scheda Google, recensioni e sito che parlano la stessa lingua.", "Damit, wer „Optiker in deiner Stadt“ oder „Brillen in der Nähe“ sucht, dich findet: Google-Profil, Bewertungen und Website in derselben Sprache.", "Pour que qui cherche « opticien dans ta ville » ou « lunettes de vue près d'ici » te trouve toi : fiche Google, avis et site qui parlent la même langue.")],
    [tr(lang, "Asistente que atiende 24/7", "Assistent que atén 24/7", "An assistant that serves 24/7", "Assistente che risponde 24/7", "Ein Assistent, der 24/7 antwortet", "Un assistant qui répond 24/7"),
     tr(lang, "Contesta con TUS horarios, TUS precios y TU agenda — también a las 23:47, en cuatro idiomas. Como el que estás usando en esta web.", "Contesta amb ELS TEUS horaris, ELS TEUS preus i LA TEVA agenda — també a les 23:47, en quatre idiomes. Com el que estàs fent servir en aquesta web.", "It answers with YOUR hours, YOUR prices and YOUR diary — even at 11:47pm, in four languages. Like the one you're using on this site.", "Risponde con I TUOI orari, I TUOI prezzi e LA TUA agenda — anche alle 23:47, in quattro lingue. Come quello che stai usando in questo sito.", "Er antwortet mit DEINEN Zeiten, DEINEN Preisen und DEINEM Kalender — auch um 23:47, in vier Sprachen. Wie der, den du auf dieser Website benutzt.", "Il répond avec TES horaires, TES prix et TON agenda — même à 23h47, en quatre langues. Comme celui que tu utilises sur ce site.")],
    [tr(lang, "Campaña sin rodaje", "Campanya sense rodatge", "A campaign with no filming", "Campagna senza riprese", "Kampagne ohne Dreh", "Campagne sans tournage"),
     tr(lang, "Piezas de marca ilustradas con IA (siempre etiquetadas): el tráiler de tu escaparate sin pagar cámara, equipo ni jornada de rodaje.", "Peçes de marca il·lustrades amb IA (sempre etiquetades): el tràiler del teu aparador sense pagar càmera, equip ni jornada de rodatge.", "Brand pieces illustrated with AI (always labelled): your shop window trailer without paying for camera, crew or a filming day.", "Pezzi di marca illustrati con IA (sempre etichettati): il trailer della tua vetrina senza pagare camera, troupe o giornata di riprese.", "Mit KI illustrierte Markenstücke (immer gekennzeichnet): der Trailer deines Schaufensters, ohne Kamera, Team oder Drehtag zu bezahlen.", "Pièces de marque illustrées par IA (toujours étiquetées) : la bande-annonce de ta vitrine sans payer caméra, équipe ni journée de tournage.")],
  ];

  const LD = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        serviceType: tr(lang, "Diseño web para ópticas", "Disseny web per a òptiques", "Web design for opticians", "Web design per ottiche", "Webdesign für Optiker", "Création de sites pour opticiens"),
        provider: { "@type": "ProfessionalService", name: "WebProDev", url: "https://webprodev.eu" },
        areaServed: { "@type": "AdministrativeArea", name: "Catalunya, España" },
        offers: {
          "@type": "Offer",
          priceSpecification: { "@type": "PriceSpecification", price: "600", priceCurrency: "EUR", description: tr(lang, "desde", "des de", "from", "da", "ab", "à partir de") },
          itemOffered: { "@type": "Service", serviceType: tr(lang, "Diseño y desarrollo web", "Disseny i desenvolupament web", "Web design and development", "Design e sviluppo web", "Webdesign und -entwicklung", "Design et développement web") },
        },
      },
      {
        "@type": "FAQPage",
        inLanguage: lang,
        mainEntity: FAQ.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <>
      <Nav base="/" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(LD) }} />
      <main id="contenido" className="px-6 pb-24 pt-28 md:px-12 md:pt-36">
        {/* cabecera */}
        <header className="mx-auto max-w-5xl border-b border-nink/18 pb-10">
          <span className="lbl text-mute">{tr(lang, "sector — ópticas", "sector — òptiques", "sector — opticians", "settore — ottiche", "Branche — Optiker", "secteur — opticiens")}</span>
          <h1 className="mt-8 font-sans text-4xl font-medium tracking-tight md:text-6xl">
            {tr(lang, "Webs para ópticas que ponen", "Webs per a òptiques que posen", "Websites for opticians that put", "Siti per ottiche che mettono", "Websites für Optiker, die", "Des sites pour opticiens qui mettent")} <em className="font-serif italic">{tr(lang, "gente en la puerta.", "gent a la porta.", "people at the door.", "gente in negozio.", "Menschen vor die Tür stellen.", "du monde à la porte.")}</em>
          </h1>
          <p className="mt-6 max-w-2xl font-mono text-[13.5px] leading-relaxed text-mute">
            {tr(lang,
              "Tu escaparate ya no es solo el de la calle: es el bolsillo de quien busca «óptica» en tu ciudad. Si ahí no apareces tú, aparece la cadena de siempre.",
              "El teu aparador ja no és només el del carrer: és la butxaca de qui busca «òptica» a la teva ciutat. Si allà no hi apareixes tu, hi apareix la cadena de sempre.",
              "Your shop window is no longer just the one on the street: it's the pocket of whoever searches \"optician\" in your town. If you don't show up there, the usual chain does.",
              "La tua vetrina non è più solo quella della strada: è la tasca di chi cerca «ottica» nella tua città. Se lì non compari tu, compare la solita catena.",
              "Dein Schaufenster ist nicht mehr nur das in der Straße: Es ist die Hosentasche dessen, der in deiner Stadt „Optiker“ sucht. Wenn du dort nicht auftauchst, tut es die übliche Kette.",
              "Ta vitrine n'est plus seulement celle de la rue : c'est la poche de qui cherche « opticien » dans ta ville. Si ce n'est pas toi qui apparais là, c'est la chaîne habituelle.")}
          </p>
        </header>

        {/* el contexto, con números citables */}
        <section className="mx-auto max-w-5xl border-b border-nink/18 py-14">
          <span className="lbl text-mute">{tr(lang, "el contexto — con fuente", "el contexte — amb font", "the context — with sources", "il contesto — con fonte", "der Kontext — mit Quelle", "le contexte — avec source")}</span>
          <div className="mt-8 grid gap-10 md:grid-cols-2">
            <div>
              <p className="font-serif text-3xl italic md:text-4xl">76 %</p>
              <p className="mt-2 max-w-md font-mono text-[13px] leading-relaxed text-mute">
                {tr(lang,
                  "de quien busca un negocio local desde el móvil lo visita en menos de 24 horas; un 28 % de esas visitas acaba en compra. Fuente: Google Consumer Insights.",
                  "de qui busca un negoci local des del mòbil el visita en menys de 24 hores; un 28 % d'aquestes visites acaba en compra. Font: Google Consumer Insights.",
                  "of people who search for a local business on mobile visit it within 24 hours; 28% of those visits end in a purchase. Source: Google Consumer Insights.",
                  "di chi cerca un'attività locale da mobile la visita in meno di 24 ore; il 28% di quelle visite finisce in un acquisto. Fonte: Google Consumer Insights.",
                  "der Menschen, die mobil nach einem lokalen Geschäft suchen, besuchen es innerhalb von 24 Stunden; 28 % dieser Besuche enden in einem Kauf. Quelle: Google Consumer Insights.",
                  "des personnes qui cherchent un commerce local sur mobile le visitent en moins de 24 heures ; 28 % de ces visites se terminent par un achat. Source : Google Consumer Insights.")}
              </p>
            </div>
            <div>
              <p className="font-serif text-3xl italic md:text-4xl">×5</p>
              <p className="mt-2 max-w-md font-mono text-[13px] leading-relaxed text-mute">
                {tr(lang,
                  "se han multiplicado las búsquedas «cerca de mí» en cinco años. La mayoría se hacen desde el móvil, en la calle, con prisa. Fuente: datos de Google.",
                  "s'han multiplicat les cerques «a prop meu» en cinc anys. La majoria es fan des del mòbil, al carrer, amb pressa. Font: dades de Google.",
                  "\"near me\" searches have multiplied in five years. Most are made from phones, in the street, in a hurry. Source: Google data.",
                  "le ricerche «vicino a me» si sono moltiplicate in cinque anni. La maggior parte si fa da mobile, per strada, di fretta. Fonte: dati di Google.",
                  "„In meiner Nähe“-Suchen haben sich in fünf Jahren vervielfacht. Die meisten passieren mobil, auf der Straße, in Eile. Quelle: Google-Daten.",
                  "les recherches « près de moi » ont été multipliées en cinq ans. La plupart se font sur mobile, dans la rue, pressées. Source : données Google.")}
              </p>
            </div>
          </div>
        </section>

        {/* qué lleva */}
        <section className="mx-auto max-w-5xl border-b border-nink/18 py-14">
          <span className="lbl text-mute">{tr(lang, "qué lleva una web de óptica del taller", "què porta una web d'òptica del taller", "what an optician's website from this workshop includes", "cosa porta un sito per ottica del laboratorio", "was eine Optiker-Website aus dieser Werkstatt enthält", "ce que contient un site d'opticien de l'atelier")}</span>
          <ul className="mt-8 grid gap-8 md:grid-cols-2">
            {LLEVA.map(([t, s]) => (
              <li key={t} className="border-l border-nink/24 pl-5">
                <p className="font-sans text-lg font-medium">{t}</p>
                <p className="mt-2 max-w-md font-mono text-[13px] leading-relaxed text-mute">{s}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* el caso real, medido y comprobable */}
        <section className="mx-auto max-w-5xl border-b border-nink/18 py-14">
          <span className="lbl text-mute">{tr(lang, "el caso que lo demuestra", "el cas que ho demostra", "the case that proves it", "il caso che lo dimostra", "der Fall, der es beweist", "le cas qui le prouve")}</span>
          <h2 className="mt-6 font-sans text-2xl font-medium tracking-tight md:text-4xl">
            {tr(lang, "La óptica de barrio,", "L'òptica de barri,", "A neighbourhood optician's,", "Un'ottica di quartiere,", "Ein Optiker um die Ecke,", "Un opticien de quartier,")} <em className="font-serif italic">Cardedeu (Vallès Oriental).</em>
          </h2>
          <p className="mt-4 max-w-2xl font-mono text-[13.5px] leading-relaxed text-mute">
            {tr(lang,
              "Vivían del boca a boca con una web-tarjeta que no traía a nadie. Hoy su web es su motor local: SEO de barrio y asistente en cuatro idiomas. Y está medida, en producción, delante de cualquiera:",
              "Vivien del boca a boca amb una web-targeta que no portava ningú. Avui la seva web és el seu motor local: SEO de barri i assistent en quatre idiomes. I està mesurada, en producció, davant de qualsevol:",
              "They lived off word of mouth with a business-card website that brought nobody in. Today their site is their local engine: neighbourhood SEO and an assistant in four languages. And it's measured, in production, in front of anyone:",
              "Vivevano di passaparola con un sito-biglietto che non portava nessuno. Oggi il loro sito è il loro motore locale: SEO di quartiere e assistente in quattro lingue. Ed è misurato, in produzione, davanti a chiunque:",
              "Sie lebten von Mundpropaganda mit einer Visitenkarten-Website, die niemanden brachte. Heute ist ihre Website ihr lokaler Motor: Viertel-SEO und Assistent in vier Sprachen. Und sie ist gemessen, in Produktion, vor aller Augen:",
              "Ils vivaient du bouche à oreille avec un site-carte qui n'amenait personne. Aujourd'hui leur site est leur moteur local : SEO de quartier et assistant en quatre langues. Et il est mesuré, en production, devant tout le monde :")}
          </p>
          <div className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-4">
            <div className="rounded-2xl border border-nink/24 p-6">
              <p className="font-serif text-4xl italic">95</p>
              <p className="lbl mt-2 text-mute">{tr(lang, "rendimiento", "rendiment", "performance", "prestazioni", "Leistung", "performance")}</p>
            </div>
            <div className="rounded-2xl border border-nink/24 p-6">
              <p className="font-serif text-4xl italic">86</p>
              <p className="lbl mt-2 text-mute">{tr(lang, "accesibilidad", "accessibilitat", "accessibility", "accessibilità", "Barrierefreiheit", "accessibilité")}</p>
            </div>
            <div className="rounded-2xl border border-nink/24 p-6">
              <p className="font-serif text-4xl italic">100</p>
              <p className="lbl mt-2 text-mute">{tr(lang, "buenas prácticas", "bones pràctiques", "best practices", "best practice", "Best Practices", "bonnes pratiques")}</p>
            </div>
            <div className="rounded-2xl border border-nink/24 p-6">
              <p className="font-serif text-4xl italic">100</p>
              <p className="lbl mt-2 text-mute">{tr(lang, "SEO · móvil, 6 ago 2026", "SEO · mòbil, 6 ago 2026", "SEO · mobile, 6 Aug 2026", "SEO · mobile, 6 ago 2026", "SEO · Mobil, 6. Aug 2026", "SEO · mobile, 6 août 2026")}</p>
            </div>
          </div>
          <p className="mt-6 max-w-2xl font-mono text-[13px] leading-relaxed text-mute">
            {tr(lang,
              "Medida con la herramienta pública de Google sobre la web ya publicada, el 6 de agosto de 2026. No me creas a mí:",
              "Mesurada amb l'eina pública de Google sobre la web ja publicada, el 6 d'agost de 2026. No m'ho creguis a mi:",
              "Measured with Google's public tool on the live website, on 6 August 2026. Don't take my word for it:",
              "Misurata con lo strumento pubblico di Google sul sito già pubblicato, il 6 agosto 2026. Non credere a me:",
              "Mit Googles öffentlichem Werkzeug an der veröffentlichten Website gemessen, am 6. August 2026. Glaub nicht mir:",
              "Mesurée avec l'outil public de Google sur le site déjà publié, le 6 août 2026. Ne me crois pas sur parole :")}{" "}
            <a
              href="https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fquatre40optics.com"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-current/40 underline-offset-4 transition-colors hover:decoration-current"
            >
              {tr(lang, "compruébalo tú mismo con la herramienta de Google", "comprova-ho tu mateix amb l'eina de Google", "check it yourself with Google's tool", "verificalo tu stesso con lo strumento di Google", "prüf es selbst mit Googles Werkzeug", "vérifie-le toi-même avec l'outil de Google")}
            </a>
            .{" "}
            {tr(lang,
              "Si mañana la óptica publica sus números de tienda, también los contaremos aquí — con nombre, fecha y fuente. Hasta entonces, esta página solo recoge lo que cualquiera puede verificar.",
              "Si demà l'òptica publica els seus números de botiga, també els explicarem aquí — amb nom, data i font. Fins aleshores, aquesta pàgina només recull el que qualsevol pot verificar.",
              "If the optician's publishes its shop numbers tomorrow, we will report them here too — with name, date and source. Until then, this page only collects what anyone can verify.",
              "Se domani l'ottica pubblica i suoi numeri di negozio, li riporteremo anche qui — con nome, data e fonte. Fino ad allora, questa pagina raccoglie solo ciò che chiunque può verificare.",
              "Wenn der Optiker morgen seine Laden-Zahlen veröffentlicht, berichten wir auch die hier — mit Name, Datum und Quelle. Bis dahin sammelt diese Seite nur, was jeder überprüfen kann.",
              "Si demain l'opticien publie ses chiffres de boutique, on les racontera aussi ici — avec nom, date et source. D'ici là, cette page ne rapporte que ce que chacun peut vérifier.")}
          </p>
          <Link href={L("/casos/optica-cardedeu")} className="group lbl mt-8 inline-block text-mute transition-colors hover:text-nink">
            {tr(lang, "abrir el expediente completo", "obrir l'expedient complet", "open the full case file", "apri il fascicolo completo", "die komplette Akte öffnen", "ouvrir le dossier complet")} <span className="inline-block transition-transform duration-500 group-hover:translate-x-1">→</span>
          </Link>
        </section>

        {/* FAQ */}
        <section className="mx-auto max-w-5xl border-b border-nink/18 py-14">
          <span className="lbl text-mute">{tr(lang, "lo que preguntan las ópticas", "el que pregunten les òptiques", "what opticians ask", "quello che chiedono le ottiche", "was Optiker fragen", "ce que demandent les opticiens")}</span>
          <div className="mt-8 space-y-8">
            {FAQ.map((f) => (
              <div key={f.q}>
                <p className="font-sans text-lg font-medium">{f.q}</p>
                <p className="mt-2 max-w-2xl font-mono text-[13px] leading-relaxed text-mute">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-5xl py-16">
          <h2 className="font-sans text-3xl font-medium tracking-tight md:text-5xl">
            {tr(lang, "¿Hablamos de", "Parlem de", "Shall we talk about", "Parliamo della", "Reden wir über", "On parle de")} <em className="font-serif italic">{tr(lang, "tu escaparate?", "el teu aparador?", "your shop window?", "la tua vetrina?", "dein Schaufenster?", "ta vitrine ?")}</em>
          </h2>
          <p className="mt-4 max-w-xl font-mono text-[13.5px] leading-relaxed text-mute">
            {tr(lang,
              "Empieza por el diagnóstico gratuito de tu web actual — o directamente por WhatsApp, que para charlas largas está Gerard.",
              "Comença pel diagnòstic gratuït de la teva web actual — o directament per WhatsApp, que per a xerrades llargues hi ha en Gerard.",
              "Start with the free diagnostic of your current website — or straight to WhatsApp, where Gerard handles long chats.",
              "Comincia dal test gratuito del tuo sito attuale — o direttamente su WhatsApp, che per le chiacchierate lunghe c'è Gerard.",
              "Fang mit der kostenlosen Diagnose deiner aktuellen Website an — oder direkt per WhatsApp, für lange Gespräche ist Gerard da.",
              "Commence par le diagnostic gratuit de ton site actuel — ou directement sur WhatsApp, pour les longues discussions il y a Gerard.")}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link href={L("/test")} className="rounded-full bg-ink px-6 py-3 font-sans text-sm font-semibold text-paper transition-opacity hover:opacity-85">
              {tr(lang, "Diagnóstico gratuito ↗", "Diagnòstic gratuït ↗", "Free diagnostic ↗", "Test gratuito ↗", "Kostenlose Diagnose ↗", "Diagnostic gratuit ↗")}
            </Link>
            <a
              href="https://wa.me/34674979752"
              target="_blank"
              rel="noopener noreferrer"
              className="lbl rounded-full border border-current/35 px-5 py-3 transition-colors hover:border-current"
            >
              WhatsApp ↗
            </a>
          </div>
        </section>
      </main>
      <LegalStrip />
    </>
  );
}
