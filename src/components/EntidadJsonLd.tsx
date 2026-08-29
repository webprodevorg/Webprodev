/* EntidadJsonLd — datos estructurados de la ENTIDAD (v3.51).
   Motivo: las auditorías OSINT externas (Claude, Grok, ChatGPT, Gemini,
   agosto 2026) demostraron que las IAs ya construyen la cadena
   «Gerard → WebProDev → Cardedeu → óptica/Arnamar», pero les falta el
   ancla estructurada. Este @graph le dice a Google/Bing/Yandex (y a los
   LLMs que mastican schema.org), en formato máquina, lo que la web dice
   en texto:
   — Organization WebProDev (taller, no sociedad — ver aviso legal)
   — Person Gerard (fundador y manos)
   — ProfessionalService (precio público 600–2.500 €, WhatsApp, Cardedeu)
   — WebSite en los 6 idiomas
   REGLA DE ORO (la de siempre): TODO lo de aquí dentro es real y
   público — teléfono y correo ya visibles en la propia web, precios de
   la tarifa pública, localidad real. Si un día una cifra deja de ser
   cierta, se corrige AQUÍ también o esto se convierte en humo máquina. */

const GRAPH = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://webprodev.eu/#org",
      name: "WebProDev",
      url: "https://webprodev.eu/",
      logo: "https://webprodev.eu/icon.png",
      email: "gerard@webprodev.eu",
      founder: { "@id": "https://webprodev.eu/#gerard" },
      /* v3.96 (pase OSINT 28-08-2026): `alternateName` no es decoración — es el
         puente que evita que un modelo lea dos empresas donde hay una. El Archivo
         de Internet guarda este dominio firmando «WebProDeveloper» (25-04-2024 y
         01-09-2024) y el pie de un cliente de 2024 aún enlaza «WebProDev.eu». */
      alternateName: ["WebProDeveloper", "WebProDev.eu", "webprodev.eu"],
      foundingDate: "2024",
      slogan: "La web de tu clínica dental, contestando a las 23:47",
      knowsAbout: [
        "Diseño y desarrollo web para clínicas dentales",
        "SEO local por ciudad (Catalunya)",
        "Sistemas de cita online con agenda real",
        "Mantenimiento web mensual con medidas públicas",
        "Contenido de vídeo generado con IA, etiquetado como tal",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "Presupuestos",
        telephone: "+34674979752",
        email: "gerard@webprodev.eu",
        availableLanguage: ["es", "ca", "en"],
      },
      // Mismo slug de GitHub que el repo: perfil real y propio. (Está vacío: si
      // le pones un README de perfil, esta línea deja de ser un callejón.)
      sameAs: ["https://es.linkedin.com/in/gerard-morales", "https://github.com/webprodevorg"],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Cardedeu",
        addressRegion: "Catalunya",
        addressCountry: "ES",
      },
      areaServed: [
        { "@type": "AdministrativeArea", name: "Catalunya" },
        { "@type": "Country", name: "España" },
      ],
    },
    {
      "@type": "Person",
      "@id": "https://webprodev.eu/#gerard",
      name: "Gerard Morales",
      jobTitle: "Fundador y desarrollador web",
      worksFor: { "@id": "https://webprodev.eu/#org" },
      sameAs: ["https://es.linkedin.com/in/gerard-morales"],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Cardedeu",
        addressRegion: "Catalunya",
        addressCountry: "ES",
      },
      knowsLanguage: ["es", "ca", "en", "it", "de", "fr"],
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://webprodev.eu/#taller",
      name: "WebProDev — Taller de webs e IA",
      url: "https://webprodev.eu/",
      image: "https://webprodev.eu/icon.png",
      description:
        "Diseño y desarrollo web a medida para clínicas dentales y negocios de Catalunya: webs rápidas, SEO local, chatbot con IA y mantenimiento. Precios públicos y cerrados por escrito.",
      priceRange: "600 € – 2.500 €",
      telephone: "+34674979752",
      email: "gerard@webprodev.eu",
      parentOrganization: { "@id": "https://webprodev.eu/#org" },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Cardedeu",
        postalCode: "08440",
        addressRegion: "Catalunya",
        addressCountry: "ES",
      },
      areaServed: { "@type": "AdministrativeArea", name: "Catalunya" },
    },
    {
      "@type": "WebSite",
      "@id": "https://webprodev.eu/#web",
      url: "https://webprodev.eu/",
      name: "WebProDev",
      publisher: { "@id": "https://webprodev.eu/#org" },
      inLanguage: ["es", "ca", "en", "it", "de", "fr"],
    },
  ],
};

export default function EntidadJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(GRAPH) }}
    />
  );
}
