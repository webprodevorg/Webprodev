// v3.22 — Home compartida por los 6 idiomas: la página (es) y las páginas
// /ca /en /it /de /fr montan exactamente lo mismo; cada sección cliente
// se traduce sola leyendo el idioma de la URL (useLang). Aquí solo varían
// los JSON-LD (textos por idioma con tr(), igual que en los componentes).
import { Preloader, SmoothScroll, CursorFX } from "@/components/fx";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Velocidad from "@/components/Velocidad";
import Dental from "@/components/Dental";
import Intermezzo from "@/components/Intermezzo";
import Coste from "@/components/Coste";
import Motor from "@/components/Motor";
import Voces from "@/components/Voces";
import Obra from "@/components/Obra";
import Galeria from "@/components/Galeria";
import CasoEstrella from "@/components/CasoEstrella";
import Trato from "@/components/Trato";
import Metodo from "@/components/Metodo";
import StackTaller from "@/components/StackTaller";
import Herramientas from "@/components/Herramientas";
import Faq from "@/components/Faq";
import Bitacora from "@/components/Bitacora";
import Contacto from "@/components/Contacto";
import DockLazy from "@/components/DockLazy";
import { getPreguntas } from "@/lib/faq";
import { tr, type Lang } from "@/lib/i18n";

export default function HomePage({ lang = "es" }: { lang?: Lang }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "WebProDev",
    url: "https://webprodev.eu",
    description: tr(
      lang,
      "Estudio web independiente con sede en Barcelona: desarrollo web a medida e integración de IA aplicada para negocios de toda Catalunya.",
      "Estudi web independent amb seu a Barcelona: desenvolupament web a mida i integració d'IA aplicada per a negocis de tot Catalunya.",
      "Independent web studio based in Barcelona: custom web development and applied AI integration for businesses across Catalonia.",
      "Studio web indipendente con sede a Barcellona: sviluppo web su misura e integrazione di IA applicata per attività in tutta la Catalogna.",
      "Unabhängiges Webstudio mit Sitz in Barcelona: maßgeschneiderte Webentwicklung und angewandte KI-Integration für Betriebe in ganz Katalonien.",
      "Studio web indépendant basé à Barcelone : développement web sur mesure et intégration d'IA appliquée pour des commerces dans toute la Catalogne.",
    ),
    founder: { "@type": "Person", name: "Gerard" },
    areaServed: [
      { "@type": "AdministrativeArea", name: "Catalunya, España" },
      { "@type": "City", name: "Barcelona" },
      { "@type": "City", name: "Cardedeu" },
      { "@type": "AdministrativeArea", name: "Vallès Oriental" },
      { "@type": "AdministrativeArea", name: "Provincia de Girona" },
      { "@type": "AdministrativeArea", name: "Provincia de Tarragona" },
      { "@type": "AdministrativeArea", name: "Provincia de Lleida" },
    ],
    address: { "@type": "PostalAddress", addressLocality: "Barcelona", addressRegion: "Catalunya", addressCountry: "ES" },
    geo: { "@type": "GeoCoordinates", latitude: 41.3874, longitude: 2.1686 },
    priceRange: "600€ – 2.500€+",
    // Catálogo de ofertas con los precios PÚBLICOS del taller (los mismos de
    // la tabla «El trato»). Si algún precio cambia, se cambia en los dos sitios.
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: tr(lang, "Servicios web e IA del taller", "Serveis web i IA del taller", "Web and AI services from the studio", "Servizi web e IA dello studio", "Web- und KI-Leistungen des Studios", "Services web et IA de l'atelier"),
      itemListElement: [
        {
          "@type": "Offer",
          name: tr(lang, "Web sencilla (landing) a medida", "Web senzilla (landing) a mida", "Simple custom website (landing)", "Sito semplice (landing) su misura", "Einfache maßgeschneiderte Website (Landing)", "Site simple (landing) sur mesure"),
          description: tr(
            lang,
            "Página web de presentación hecha a mano para autónomos y negocios locales. Precio cerrado por escrito antes de empezar; pago 50% al arrancar y 50% al entregar.",
            "Pàgina web de presentació feta a mà per a autònoms i negocis locals. Preu tancat per escrit abans de començar; pagament del 50% en arrencar i del 50% en lliurar.",
            "Hand-built presentation website for freelancers and local businesses. Fixed price in writing before we start; 50% on kickoff, 50% on delivery.",
            "Sito vetrina fatto a mano per freelance e attività locali. Prezzo chiuso per iscritto prima di iniziare; 50% all'avvio e 50% alla consegna.",
            "Handgefertigte Präsentations-Website für Selbstständige und lokale Betriebe. Festpreis schriftlich vor Beginn; 50 % bei Start, 50 % bei Übergabe.",
            "Site vitrine fait main pour indépendants et commerces locaux. Prix ferme par écrit avant de commencer ; 50 % au démarrage, 50 % à la livraison.",
          ),
          priceSpecification: { "@type": "PriceSpecification", price: "600", priceCurrency: "EUR", description: tr(lang, "desde", "des de", "from", "da", "ab", "à partir de") },
          itemOffered: { "@type": "Service", serviceType: tr(lang, "Diseño y desarrollo web", "Disseny i desenvolupament web", "Web design and development", "Web design e sviluppo", "Webdesign und -entwicklung", "Design et développement web") },
          areaServed: { "@type": "AdministrativeArea", name: "Catalunya" },
        },
        {
          "@type": "Offer",
          name: tr(lang, "Web con funciones (reservas, blog, chatbot)", "Web amb funcions (reserves, blog, xatbot)", "Website with features (bookings, blog, chatbot)", "Sito con funzioni (prenotazioni, blog, chatbot)", "Website mit Funktionen (Buchungen, Blog, Chatbot)", "Site avec fonctions (réservations, blog, chatbot)"),
          description: tr(
            lang,
            "Web completa para negocio con reservas o citas online, blog y chatbot con IA entrenado con los datos del negocio. Precio cerrado antes de empezar.",
            "Web completa per a negoci amb reserves o cites online, blog i xatbot amb IA entrenat amb les dades del negoci. Preu tancat abans de començar.",
            "Full business website with online bookings or appointments, blog and an AI chatbot trained on the business's own data. Fixed price before we start.",
            "Sito completo per l'attività con prenotazioni o appuntamenti online, blog e chatbot con IA addestrato sui dati dell'attività. Prezzo chiuso prima di iniziare.",
            "Komplette Unternehmens-Website mit Online-Buchungen oder Terminen, Blog und einem KI-Chatbot, der mit den Daten des Betriebs trainiert wird. Festpreis vor Beginn.",
            "Site complet pour le commerce avec réservations ou rendez-vous en ligne, blog et chatbot IA entraîné sur les données du commerce. Prix ferme avant de commencer.",
          ),
          priceSpecification: { "@type": "PriceSpecification", price: "1200", priceCurrency: "EUR" },
          itemOffered: { "@type": "Service", serviceType: tr(lang, "Desarrollo web con funciones", "Desenvolupament web amb funcions", "Web development with features", "Sviluppo web con funzioni", "Webentwicklung mit Funktionen", "Développement web avec fonctions") },
          areaServed: { "@type": "AdministrativeArea", name: "Catalunya" },
        },
        {
          "@type": "Offer",
          name: tr(lang, "Proyecto con IA a medida", "Projecte amb IA a mida", "Custom AI project", "Progetto IA su misura", "Individuelles KI-Projekt", "Projet IA sur mesure"),
          description: tr(
            lang,
            "Soluciones de IA integradas en la web del negocio: asistente que atiende 24/7 con precios y agenda reales, visualizadores de producto, automatización de respuestas. Precio cerrado antes de empezar.",
            "Solucions d'IA integrades a la web del negoci: assistent que atén 24/7 amb preus i agenda reals, visualitzadors de producte, automatització de respostes. Preu tancat abans de començar.",
            "AI solutions built into the business's website: an assistant that answers 24/7 with real prices and availability, product viewers, response automation. Fixed price before we start.",
            "Soluzioni IA integrate nel sito dell'attività: assistente che risponde 24/7 con prezzi e agenda reali, visualizzatori di prodotto, automazione delle risposte. Prezzo chiuso prima di iniziare.",
            "KI-Lösungen direkt in der Website des Betriebs: Assistent, der rund um die Uhr mit echten Preisen und Terminen antwortet, Produkt-Viewer, automatisierte Antworten. Festpreis vor Beginn.",
            "Solutions IA intégrées au site du commerce : assistant qui répond 24 h/24 avec les vrais prix et l'agenda réel, visualiseurs de produit, automatisation des réponses. Prix ferme avant de commencer.",
          ),
          priceSpecification: { "@type": "PriceSpecification", price: "2500", priceCurrency: "EUR", description: tr(lang, "desde", "des de", "from", "da", "ab", "à partir de") },
          itemOffered: { "@type": "Service", serviceType: tr(lang, "Integración de IA para pymes", "Integració d'IA per a pimes", "AI integration for small businesses", "Integrazione IA per piccole imprese", "KI-Integration für kleine Unternehmen", "Intégration IA pour PME") },
          areaServed: { "@type": "AdministrativeArea", name: "Catalunya" },
        },
        {
          "@type": "Offer",
          name: tr(lang, "Mantenimiento web mensual", "Manteniment web mensual", "Monthly website maintenance", "Manutenzione sito web mensile", "Monatliche Website-Pflege", "Maintenance web mensuelle"),
          description: tr(
            lang,
            "Hosting, seguridad, cambios menores de contenido y soporte directo por WhatsApp con respuesta en menos de 24 h. Sin permanencia. En el Combo B (400€ de arranque + 100€/mes), el primer mes de mantenimiento es gratuito.",
            "Hosting, seguretat, canvis menors de contingut i suport directe per WhatsApp amb resposta en menys de 24 h. Sense permanència. Al Combo B (400€ d'arrencada + 100€/mes), el primer mes de manteniment és gratuït.",
            "Hosting, security, minor content changes and direct WhatsApp support answered within 24 hours. No lock-in. On Combo B (€400 setup + €100/month), the first maintenance month is free.",
            "Hosting, sicurezza, piccole modifiche ai contenuti e supporto diretto via WhatsApp con risposta entro 24 ore. Senza vincoli. Con il Combo B (400 € di avvio + 100 €/mese), il primo mese di manutenzione è gratuito.",
            "Hosting, Sicherheit, kleinere inhaltliche Änderungen und direkter WhatsApp-Support mit Antwort in unter 24 Stunden. Keine Laufzeitbindung. Im Combo B (400 € Start + 100 €/Monat) ist der erste Pflegemonat gratis.",
            "Hébergement, sécurité, petites modifications de contenu et support direct par WhatsApp avec réponse en moins de 24 h. Sans engagement. Avec le Combo B (400 € de démarrage + 100 €/mois), le premier mois de maintenance est offert.",
          ),
          priceSpecification: { "@type": "UnitPriceSpecification", price: "100", priceCurrency: "EUR", unitText: tr(lang, "mes", "mes", "month", "mese", "Monat", "mois") },
          itemOffered: { "@type": "Service", serviceType: tr(lang, "Mantenimiento web", "Manteniment web", "Website maintenance", "Manutenzione sito web", "Website-Pflege", "Maintenance web") },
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
      <Preloader />
      <CursorFX />
      <SmoothScroll />
      <Nav />
      <main id="contenido">
        <Hero />
        {/* v3.72 (Gerard): la primera impresión — la inseguridad de
            cualquier web, justo después del hero */}
        <Velocidad />
        {/* v3.86 (Gerard): el nicho con datos — clínicas dentales */}
        <Dental />
        <Intermezzo />
        <Coste />
        <Motor />
        <Voces />
        <Obra />
<CasoEstrella />
          <Galeria />
          <Trato />
        <Metodo />
        {/* v3.49 (Gerard): el muro de «clientes inventados» de las agencias,
            pero honesto — herramientas REALES del taller, nombradas en texto
            (uso referencial legal; sus logos solo con permiso) y la frase que
            ninguna agencia firma: no son clientes, pagamos por ellas. */}
        <StackTaller />
        <Herramientas />
        <Faq />
        <Bitacora />
        <Contacto />
      </main>
      <DockLazy />
    </>
  );
}
