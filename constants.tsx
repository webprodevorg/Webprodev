
import { Brain, Zap, MessageSquare, LayoutTemplate, Rocket, UserCheck } from 'lucide-react';
import { AIModel, FAQItem, ProcessStep, ShowcaseItem, AIBrand, SimulatorFeature } from './types';

export const AI_MODELS: AIModel[] = [
  {
    id: 'gemini-3-pro',
    name: 'Gemini 3 Pro',
    description: 'El modelo más avanzado para razonamiento complejo.',
    specialty: 'Análisis de datos y lógica avanzada'
  },
  {
    id: 'gemini-3-flash',
    name: 'Gemini 3 Flash',
    description: 'Optimizado para velocidad y eficiencia.',
    specialty: 'Respuestas en tiempo real'
  }
];

export const SIMULATOR_FEATURES: SimulatorFeature[] = [
  { id: 'booking', label: 'Reservas Pro', price: 12, description: 'Sincronizado con Google Calendar + WhatsApp.', metric: '+40% Citas' },
  { id: '3d', label: 'WebGL 3D', price: 15, description: 'Elementos interactivos que retienen al usuario.', metric: '+2m Permanencia' },
  { id: 'multi', label: 'Multi-idioma', price: 0, description: 'Català, Castellano e Inglés. (Incluido en Plan Elite).', metric: 'x3 Alcance' },
];

export const AI_BRANDS: AIBrand[] = [
  {
    id: 'main',
    name: 'Selección Premium',
    description: 'Motores IA curados para máxima eficiencia empresarial.',
    models: [
      /* --- TEXTO & LÓGICA (Precios por 1000 conversaciones - ~1.6k tokens/conv) --- */
      { 
        id: 'g-25-lite', 
        name: 'Gemini 2.5 Flash-Lite', 
        tagline: 'ULTRA EFICIENTE', 
        
        // Venta (Con Markup)
        costPerUnit: 0.374, // $0,000374 * 1000
        thinkingCostPerUnit: 3.159, // $0,003159 * 1000
        
        // Base (Coste Real)
        baseCostPerUnit: 0.34, // $0,00034 * 1000
        thinkingBaseCostPerUnit: 2.34, // $0,00234 * 1000

        unitName: 'Conversaciones', 
        maxVolume: 50000, 
        details: 'El modelo más rápido y rentable. Latencia mínima para tareas de alto volumen y respuestas instantáneas.', 
        modality: 'texto', 
        isGoogle: true,
        pros: ['Coste imbatible', 'Velocidad extrema'],
        cons: ['Razonamiento básico'],
        idealUse: 'Atención al cliente masiva, clasificación rápida.'
      },
      { 
        id: 'g-25-flash', 
        name: 'Gemini 2.5 Flash', 
        tagline: 'EQUILIBRIO PERFECTO', 
        
        // Venta (Con Markup)
        costPerUnit: 2.340, // $0,002340 * 1000
        thinkingCostPerUnit: 15.730, // $0,015730 * 1000
        
        // Base (Coste Real)
        baseCostPerUnit: 1.80, // $0,00180 * 1000
        thinkingBaseCostPerUnit: 14.30, // $0,01430 * 1000

        unitName: 'Conversaciones', 
        maxVolume: 35000, 
        details: 'El estándar de la industria. Capaz de manejar grandes contextos (1M tokens) con una versatilidad increíble.', 
        modality: 'texto', 
        isGoogle: true,
        pros: ['Multimodalidad robusta', 'Ventana de contexto amplia'],
        cons: ['Coste medio'],
        idealUse: 'Asistentes de ventas, análisis de documentos.'
      },
      { 
        id: 'g-3-flash', 
        name: 'Gemini 3 Flash', 
        tagline: 'NUEVA GENERACIÓN', 
        
        // Venta (Con Markup)
        costPerUnit: 2.714, // $0,002714 * 1000
        thinkingCostPerUnit: 19.030, // $0,019030 * 1000
        
        // Base (Coste Real)
        baseCostPerUnit: 2.30, // $0,00230 * 1000
        thinkingBaseCostPerUnit: 17.30, // $0,01730 * 1000

        unitName: 'Conversaciones', 
        maxVolume: 30000, 
        details: 'Arquitectura Gen 3 optimizada. Un salto en calidad de respuesta manteniendo la velocidad de la serie Flash.', 
        modality: 'texto', 
        isGoogle: true,
        pros: ['Mejor adherencia a instrucciones', 'Lógica mejorada'],
        cons: ['Ligeramente más caro que 2.5'],
        idealUse: 'Aplicaciones críticas de tiempo real.'
      },
      { 
        id: 'g-25-pro', 
        name: 'Gemini 2.5 Pro', 
        tagline: 'RAZONAMIENTO EXPERTO', 
        
        // Venta (Con Markup)
        costPerUnit: 8.337, // $0,008337 * 1000
        thinkingCostPerUnit: 62.975, // $0,062975 * 1000
        
        // Base (Coste Real)
        baseCostPerUnit: 7.25, // $0,00725 * 1000
        thinkingBaseCostPerUnit: 57.25, // $0,05725 * 1000

        unitName: 'Conversaciones', 
        maxVolume: 15000, 
        details: 'Diseñado para tareas complejas que requieren matices profundos. Ventana de contexto masiva de 2 millones de tokens.', 
        modality: 'texto', 
        isGoogle: true,
        pros: ['Razonamiento profundo', 'Contexto masivo (2M)'],
        cons: ['Latencia mayor', 'Coste significativo'],
        idealUse: 'Análisis financiero, legal y codificación compleja.'
      },
      { 
        id: 'g-3-pro', 
        name: 'Gemini 3 Pro', 
        tagline: 'EL CEREBRO MAESTRO', 
        
        // Venta (Con Markup)
        costPerUnit: 10.580, // $0,010580 * 1000
        thinkingCostPerUnit: 76.120, // $0,076120 * 1000
        
        // Base (Coste Real)
        baseCostPerUnit: 9.20, // $0,00920 * 1000
        thinkingBaseCostPerUnit: 69.20, // $0,06920 * 1000

        unitName: 'Conversaciones', 
        maxVolume: 10000, 
        details: 'State-of-the-Art (SOTA). El modelo más inteligente disponible para resolver los problemas más difíciles.', 
        modality: 'texto', 
        isGoogle: true,
        pros: ['Inteligencia máxima', 'Capacidad de agente autónomo'],
        cons: ['Coste Premium'],
        idealUse: 'I+D, Automatización de procesos complejos, Consultoría estratégica IA.'
      },

      /* --- IMAGEN (NANOBANANA SERIES) --- */
      { 
        id: 'g-25-flash-image', 
        name: 'Nanobanana Flash (1K)', 
        tagline: 'RAPIDEZ VISUAL', 
        
        // Venta
        costPerUnit: 0.045, // $0.045 / img
        // Base
        baseCostPerUnit: 0.039, // $0.039 / img

        unitName: 'Imágenes', 
        maxVolume: 5000, 
        details: 'Generación de imágenes eficiente para contenido dinámico y redes sociales.', 
        modality: 'imagen', 
        isGoogle: true,
        pros: ['Generación instantánea', 'Coste bajo'],
        cons: ['Resolución limitada a 1K'],
        idealUse: 'Social Media, Miniaturas, Prototipos.'
      },
      { 
        id: 'g-3-pro-image', 
        name: 'Nanobanana Pro (1K/2K)', 
        tagline: 'CALIDAD ESTUDIO', 
        
        // Venta
        costPerUnit: 0.145, // $0.145 / img
        // Base
        baseCostPerUnit: 0.134, // $0.134 / img

        unitName: 'Imágenes', 
        maxVolume: 3000, 
        details: 'Motor gráfico de alta fidelidad. Soporta resoluciones hasta 2K con excelente control de iluminación.', 
        modality: 'imagen', 
        isGoogle: true,
        pros: ['Fotorealismo', 'Soporte 2K'],
        cons: ['Coste medio'],
        idealUse: 'Marketing, Web Headers, Producto.'
      },
      { 
        id: 'g-3-pro-image-4k', 
        name: 'Nanobanana Pro (4K)', 
        tagline: 'ULTRA HD', 
        
        // Venta
        costPerUnit: 0.259, // $0.259 / img
        // Base
        baseCostPerUnit: 0.240, // $0.240 / img

        unitName: 'Imágenes', 
        maxVolume: 1500, 
        details: 'La máxima definición posible. Renderizado en 4K nativo para acabados de impresión o pantallas retina.', 
        modality: 'imagen', 
        isGoogle: true,
        pros: ['Resolución 4K Nativa', 'Detalle Extremo'],
        cons: ['Coste alto', 'Latencia de generación'],
        idealUse: 'Impresión, Fondos Hero 4K, Arte Digital.'
      }
    ]
  }
];

// OPTIMIZACIÓN: Imágenes en formato WEBP y calidad reducida para carga rápida (FCP/LCP)
export const PORTFOLIO: ShowcaseItem[] = [
  {
    id: 'quatre40',
    title: 'Quatre40 Optics',
    subtitle: 'Brand & Growth',
    category: 'Expansión Digital',
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=75&w=600&fm=webp', 
    url: 'https://quatre40optics.com',
    challenge: 'La marca contaba con un excelente reconocimiento local, pero necesitaba expandir su audiencia. El objetivo principal era mejorar su presencia en internet para que nuevos clientes descubrieran su catálogo y servicios antes de visitar la tienda.',
    solution: 'Diseño web moderno y optimizado centrado en la identidad visual de la marca. Creamos una estructura clara que mejora el posicionamiento en buscadores (SEO) y facilita el contacto directo con el cliente.',
    techStack: ['React', 'Diseño UX/UI', 'SEO Strategy'],
    primaryMetric: {
        value: '+189',
        label: 'Clientes Potenciales / Mes'
    }
  },
  {
    id: 'linguaflow',
    title: 'LinguaFlow AI',
    subtitle: 'Interactive Demo',
    category: 'Prototipo Funcional',
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=75&w=600&fm=webp',
    url: 'https://linguaflow-kappa.vercel.app/',
    challenge: 'Demostrar las capacidades interactivas de las nuevas tecnologías web. Queríamos probar cómo integrar inteligencia artificial en un entorno educativo para simular conversaciones fluidas.',
    solution: 'Una aplicación web ágil que permite practicar idiomas hablando directamente con una IA. El sistema responde al instante, creando una experiencia de práctica natural y accesible desde cualquier dispositivo.',
    techStack: ['Gemini API', 'Voice Synthesis', 'React'],
    primaryMetric: {
        value: 'Demo',
        label: 'Disponible Online'
    }
  },
  {
    id: 'construct-ai',
    title: 'Private Construction Co.',
    subtitle: 'Identity Protected (NDA)',
    category: 'En Desarrollo',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=75&w=600&fm=webp',
    url: '#',
    challenge: 'Modernizar la presencia digital de una empresa constructora tradicional. El objetivo era crear una herramienta diferenciadora que permitiera a los clientes visualizar el potencial de sus reformas antes de iniciar la obra.',
    solution: 'Desarrollo de una web interactiva y moderna con una funcionalidad estrella: "AI Renovator". El usuario sube una foto de su habitación y la IA genera automáticamente una propuesta de renovación con acabados premium, eliminando la incertidumbre del resultado.',
    techStack: ['Generative AI', 'Computer Vision', 'React 19'],
    primaryMetric: {
        value: 'BETA',
        label: 'IA Interior Design'
    }
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Auditoría',
    description: 'Entendemos tu negocio y tus objetivos antes de escribir una línea de código.',
    icon: MessageSquare
  },
  {
    number: '02',
    title: 'Diseño UX/UI',
    description: 'Prototipamos una experiencia visual única y orientada a la conversión.',
    icon: LayoutTemplate
  },
  {
    number: '03',
    title: 'Desarrollo',
    description: 'Implementación técnica con las mejores prácticas y tecnologías modernas.',
    icon: Brain
  },
  {
    number: '04',
    title: 'Lanzamiento',
    description: 'Despliegue, optimización y formación para que tomes el control.',
    icon: Rocket
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "¿Por qué una suscripción mensual?",
    answer: "Para garantizar que tu web siempre esté actualizada, segura y funcionando, sin costes imprevistos de mantenimiento o servidores."
  },
  {
    question: "¿Puedo cancelar cuando quiera?",
    answer: "Sí, no hay permanencia. Puedes cancelar tu suscripción en cualquier momento con 30 días de antelación."
  },
  {
    question: "¿Qué incluye el mantenimiento?",
    answer: "Hosting premium, dominio, certificados SSL, copias de seguridad diarias y actualizaciones de contenido ilimitadas."
  },
  {
    question: "¿La IA está incluida?",
    answer: "El plan base incluye 500 interacciones mensuales si seleccionas el Canal Público. Para el modo Privado o volúmenes superiores, se aplica nuestra tarifa por uso."
  },
  {
    question: "¿La web es de mi propiedad?",
    answer: "No. Webprodev opera bajo un modelo de Suscripción de Servicio (SaaS). La arquitectura, el diseño y la tecnología son propiedad intelectual de la agencia y se te licencian exclusivamente mientras la suscripción esté activa. Si cancelas, la web dejará de estar operativa inmediatamente, ya que depende de nuestro ecosistema para funcionar."
  },
  {
    question: "¿Cuánto tardáis en entregar?",
    answer: "El plazo varía estrictamente según la complejidad arquitectónica. El tiempo medio de producción es de 3 semanas. Para despliegues 'Sprint' básicos podemos entregar en 1 semana, mientras que ecosistemas complejos con IA avanzada pueden requerir entre 8 y 15 semanas para garantizar la excelencia."
  }
];
