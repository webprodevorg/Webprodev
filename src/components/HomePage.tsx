// v3.22 — Home compartida por los 6 idiomas: la página (es) y las páginas
// /ca /en /it /de /fr montan exactamente lo mismo; cada sección cliente
// se traduce sola leyendo el idioma de la URL (useLang). Aquí solo varían
// los JSON-LD (textos por idioma con tr(), igual que en los componentes).
import { SmoothScroll, CursorFX } from "@/components/fx";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Motor from "@/components/Motor";
import Obra from "@/components/Obra";
import Link from "next/link";
import Metodo from "@/components/Metodo";
import Herramientas from "@/components/Herramientas";
import Faq from "@/components/Faq";
import Bitacora from "@/components/Bitacora";
import Contacto from "@/components/Contacto";
import FooterLegal from "@/components/FooterLegal";
import DockLazy from "@/components/DockLazy";
import { getPreguntas } from "@/lib/faq";
import { tr, withLang, type Lang } from "@/lib/i18n";

export default function HomePage({ lang = "es" }: { lang?: Lang }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": "https://webprodev.eu/#taller",
    name: "WebProDev — Taller de webs e IA",
    url: "https://webprodev.eu/",
    description: tr(
      lang,
      "Estudio web independiente con sede en Cardedeu (Vallès Oriental): desarrollo web a medida e integración de IA aplicada para negocios de toda Catalunya.",
      "Estudi web independent amb seu a Cardedeu (Vallès Oriental): desenvolupament web a mida i integració d'IA aplicada per a negocis de tot Catalunya.",
      "Independent web studio based in Cardedeu (Vallès Oriental): custom web development and applied AI integration for businesses across Catalonia.",
      "Studio web indipendente con sede a Cardedeu (Vallès Oriental): sviluppo web su misura e integrazione di IA applicata per attività in tutta la Catalogna.",
      "Unabhängiges Webstudio mit Sitz in Cardedeu (Vallès Oriental): maßgeschneiderte Webentwicklung und angewandte KI-Integration für Betriebe in ganz Katalonien.",
      "Studio web indépendant basé à Cardedeu (Vallès Oriental) : développement web sur mesure et intégration d'IA appliquée pour des commerces dans toute la Catalogne.",
    ),
    founder: { "@type": "Person", "@id": "https://webprodev.eu/#gerard", name: "Gerard Morales" },
    areaServed: [
      { "@type": "AdministrativeArea", name: "Catalunya, España" },
      { "@type": "City", name: "Barcelona" },
      { "@type": "City", name: "Cardedeu" },
      { "@type": "AdministrativeArea", name: "Vallès Oriental" },
      { "@type": "AdministrativeArea", name: "Provincia de Girona" },
      { "@type": "AdministrativeArea", name: "Provincia de Tarragona" },
      { "@type": "AdministrativeArea", name: "Provincia de Lleida" },
    ],
    address: { "@type": "PostalAddress", addressLocality: "Cardedeu", postalCode: "08440", addressRegion: "Catalunya", addressCountry: "ES" },
    geo: { "@type": "GeoCoordinates", latitude: 41.6397, longitude: 2.3560 },
    telephone: "+34674979752",
    priceRange: "600 € – 2.500 €",
    // Catálogo de ofertas con los precios PÚBLICOS del taller (los mismos de
    // la tabla «El trato»). Si algún precio cambia, se cambia en los dos sitios.
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: tr(lang, "Planes del taller para clínicas dentales", "Plans del taller per a clíniques dentals", "Studio plans for dental clinics", "Piani del laboratorio per cliniche dentistiche", "Studio-Pläne für Zahnarztpraxen", "Plans de l'atelier pour cliniques dentaires"),
      itemListElement: [
        {
          "@type": "Offer",
          name: tr(lang, "A — La web de la clínica", "A — La web de la clínica", "A — The clinic's website", "A — Il sito della clinica", "A — Die Website der Praxis", "A — Le site de la clinique"),
          description: tr(lang,
            "Citas online con un dedo, asistente 24/7 con tus precios y tu agenda, SEO local de tu ciudad y ficha de Google. Tres semanas, tuya para siempre. 90/100 o no la pagas.",
            "Cites online amb un dit, assistent 24/7 amb els teus preus i la teva agenda, SEO local de la teva ciutat i fitxa de Google. Tres setmanes, teva per sempre. 90/100 o no la pagues.",
            "One-tap online booking, a 24/7 assistant with your real prices and schedule, local SEO for your city and an optimised Google profile. Three weeks, yours forever. 90/100 or you don't pay.",
            "Prenotazioni online con un dito, assistente 24/7 con prezzi e agenda reali, SEO locale della tua città e scheda Google. Tre settimane, tuo per sempre. 90/100 o non lo paghi.",
            "Online-Termine mit einem Finger, 24/7-Assistent mit echten Preisen und Kalender, lokales SEO für deine Stadt und Google-Profil. Drei Wochen, gehört für immer dir. 90/100 oder du zahlst nicht.",
            "Réservation en ligne d'un doigt, assistant 24 h/24 avec prix et agenda réels, SEO local de ta ville et fiche Google. Trois semaines, à toi pour toujours. 90/100 ou tu ne paies pas."),
          priceSpecification: { "@type": "PriceSpecification", price: "1200", priceCurrency: "EUR" },
          itemOffered: { "@type": "Service", serviceType: tr(lang, "Diseño y desarrollo web para clínicas dentales", "Disseny i desenvolupament web per a clíniques dentals", "Web design and development for dental clinics", "Web design e sviluppo per cliniche dentistiche", "Webdesign und -entwicklung für Zahnarztpraxen", "Design et développement web pour cliniques dentaires") },
          areaServed: { "@type": "AdministrativeArea", name: "Catalunya" },
        },
        {
          "@type": "Offer",
          name: tr(lang, "B — La clínica, cuidada", "B — La clínica, cuidada", "B — The cared-for clinic", "B — La clinica, curata", "B — Die gepflegte Praxis", "B — La clinique, entretenue"),
          description: tr(lang,
            "Todo el plan A + hosting, seguridad, cambios de contenido e informe mensual de citas. Primer mes gratis, sin permanencia.",
            "Tot el pla A + allotjament, seguretat, canvis de contingut i informe mensual de cites. Primer mes gratis, sense permanència.",
            "Everything in plan A + hosting, security, content changes and a monthly bookings report. First month free, no lock-in.",
            "Tutto il piano A + hosting, sicurezza, modifiche ai contenuti e report mensile delle prenotazioni. Primo mese gratis, senza vincoli.",
            "Alles aus Plan A + Hosting, Sicherheit, Inhaltsänderungen und Monatsbericht der Termine. Erster Monat gratis, keine Bindung.",
            "Tout le plan A + hébergement, sécurité, modifications de contenu et rapport mensuel des rendez-vous. Premier mois offert, sans engagement."),
          priceSpecification: { "@type": "UnitPriceSpecification", price: "100", priceCurrency: "EUR", unitText: tr(lang, "mes", "mes", "month", "mese", "Monat", "mois") },
          itemOffered: { "@type": "Service", serviceType: tr(lang, "Web con mantenimiento", "Web amb manteniment", "Website with care", "Sito con manutenzione", "Website mit Pflege", "Site avec maintenance") },
          areaServed: { "@type": "AdministrativeArea", name: "Catalunya" },
        },
        {
          "@type": "Offer",
          name: tr(lang, "C — La clínica y sus redes", "C — La clínica i les seves xarxes", "C — The clinic and its socials", "C — La clinica e i suoi social", "C — Die Praxis und ihre Kanäle", "C — La clinique et ses réseaux"),
          description: tr(lang,
            "Todo el plan B + 3 vídeos verticales al mes para tus redes.",
            "Tot el pla B + 3 vídeos verticals al mes per a les teves xarxes.",
            "Everything in plan B + 3 vertical videos a month for your socials.",
            "Tutto il piano B + 3 video verticali al mese per i tuoi social.",
            "Alles aus Plan B + 3 vertikale Videos im Monat für deine Kanäle.",
            "Tout le plan B + 3 vidéos verticales par mois pour tes réseaux."),
          priceSpecification: { "@type": "UnitPriceSpecification", price: "400", priceCurrency: "EUR", unitText: tr(lang, "mes", "mes", "month", "mese", "Monat", "mois") },
          itemOffered: { "@type": "Service", serviceType: tr(lang, "Web + vídeo para redes", "Web + vídeo per a xarxes", "Website + social video", "Sito + video per i social", "Website + Social-Video", "Site + vidéo pour les réseaux") },
          areaServed: { "@type": "AdministrativeArea", name: "Catalunya" },
        },
        {
          "@type": "Offer",
          name: tr(lang, "D — A tu manera", "D — A la teva manera", "D — Your way", "D — A modo tuo", "D — Ganz nach dir", "D — À ta façon"),
          description: tr(lang,
            "Presupuesto a medida según lo que necesites, cerrado por escrito antes de empezar.",
            "Pressupost a mida segons el que necessitis, tancat per escrit abans de començar.",
            "Custom quote based on what you need, closed in writing before we start.",
            "Preventivo su misura in base alle tue esigenze, chiuso per iscritto prima di iniziare.",
            "Angebot nach Maß, schriftlich festgelegt vor Beginn.",
            "Devis sur mesure selon tes besoins, ferme par écrit avant de commencer."),
          itemOffered: { "@type": "Service", serviceType: tr(lang, "Presupuesto personalizado", "Pressupost personalitzat", "Custom quote", "Preventivo personalizzato", "Individuelles Angebot", "Devis personnalisé") },
          areaServed: { "@type": "AdministrativeArea", name: "Catalunya" },
        },
      ],
    },
    knowsAbout: [
      tr(lang, "diseño web para negocios y autónomos", "disseny web per a negocis i autònoms", "web design for businesses and freelancers", "web design per attività e freelance", "Webdesign für Betriebe und Selbstständige", "design web pour commerces et indépendants"),
      tr(lang, "desarrollo web a medida", "desenvolupament web a mida", "custom web development", "sviluppo web su misura", "maßgeschneiderte Webentwicklung", "développement web sur mesure"),
      tr(lang, "integración de IA (chatbot 24/7) en webs de pymes", "integració d'IA (xatbot 24/7) en webs de pimes", "AI integration (24/7 chatbot) on small-business websites", "integrazione IA (chatbot 24/7) nei siti di piccole imprese", "KI-Integration (24/7-Chatbot) auf Websites kleiner Unternehmen", "intégration IA (chatbot 24h/24) sur des sites de PME"),
      tr(lang, "SEO local y GEO (optimización para buscadores con IA)", "SEO local i GEO (optimització per a cercadors amb IA)", "local SEO and GEO (optimisation for AI search engines)", "SEO locale e GEO (ottimizzazione per i motori con IA)", "lokales SEO und GEO (Optimierung für KI-Suchmaschinen)", "SEO local et GEO (optimisation pour les moteurs avec IA)"),
      tr(lang, "mantenimiento web mensual", "manteniment web mensual", "monthly website maintenance", "manutenzione sito web mensile", "monatliche Website-Pflege", "maintenance web mensuelle"),
      tr(lang, "contenido de vídeo generado con IA", "contingut de vídeo generat amb IA", "AI-generated video content", "contenuti video generati con IA", "KI-generierte Videoinhalte", "contenu vidéo généré par IA"),
    ],
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: lang,
    mainEntity: getPreguntas(lang).map((p) => ({
      "@type": "Question",
      name: p.q,
      acceptedAnswer: { "@type": "Answer", text: p.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <CursorFX />
      <SmoothScroll />
      <Nav />
      <main id="contenido">
        <Hero />
        <Obra />
        <Motor />
        <section id="trato" className="border-y border-ink/20 px-6 py-16 md:px-12 md:py-24" aria-labelledby="precios-inicio">
          <h2 id="precios-inicio" className="font-sans font-medium text-h2">{tr(lang, "El precio, antes de empezar.", "El preu, abans de començar.", "Know the price before we start.", "Il prezzo, prima di iniziare.", "Der Preis steht vor Beginn fest.", "Le prix, avant de commencer.")}</h2>
          <p className="mt-4 max-w-xl leading-relaxed text-mute">{tr(lang, "Para tu negocio: primero una estimación, luego el alcance y el precio cerrado por escrito. Los planes dentales tienen su propia tarifa.", "Per al teu negoci: primer una estimació, després l’abast i el preu tancat per escrit. Els plans dentals tenen la seva tarifa.", "For your business: an estimate first, then a fixed price and scope in writing. Dental plans have their own pricing.", "Per la tua attività: prima una stima, poi ambito e prezzo fisso per iscritto. I piani dentali hanno tariffe proprie.", "Für deinen Betrieb: erst eine Schätzung, dann Umfang und Festpreis schriftlich. Zahnarztpakete haben eigene Preise.", "Pour ton activité : d’abord une estimation, puis un périmètre et un prix ferme par écrit. Les offres dentaires ont leur propre tarif.")}</p>
          <div className="mt-5 flex flex-wrap gap-x-7 gap-y-2">
            <Link className="inline-flex min-h-11 items-center underline underline-offset-4" href={withLang(lang, "/presupuesto")}>{tr(lang, "Calcular una estimación", "Calcular una estimació", "Calculate an estimate", "Calcola una stima", "Schätzung berechnen", "Calculer une estimation")} ↗</Link>
            <Link className="inline-flex min-h-11 items-center underline underline-offset-4" href={withLang(lang, "/sectores/clinicas-dentales")}>{tr(lang, "Ver planes dentales", "Veure els plans dentals", "See dental plans", "Vedi i piani dentali", "Zahnarztpakete ansehen", "Voir les offres dentaires")} ↗</Link>
          </div>
        </section>
        <Metodo />
        <Herramientas />
        <Faq />
        <Contacto />
        <Bitacora />
      </main>
      {/* v3.94.27 (auditoría): el pie legal FUERA de <main> — los landmarks
          no pueden anidarse (contentinfo dentro de main) */}
      <FooterLegal />
      <DockLazy />
    </>
  );
}
