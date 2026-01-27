
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, Gauge, MousePointerClick, ShieldCheck, TrendingUp, Search } from 'lucide-react';

const specs = [
  {
    id: 'performance',
    icon: Gauge,
    label: 'Core Web Vitals (3% Weight)',
    market: 'Poor / Needs Impr.',
    webprodev: 'All Green (100)',
    desc: 'Caso CoinStats: Pasar de "Poor" a "Good" aumentó impresiones en +300%. El 59% de tu competencia falla aquí. Nosotros no.',
    eliteColor: 'from-accent to-white'
  },
  {
    id: 'conversion',
    icon: TrendingUp,
    label: 'ROI Financiero',
    market: '1.7% (Tradicional)',
    webprodev: '14.6% (SEO Lead)',
    desc: 'Datos reales de industria: El SEO bien ejecutado tiene un ratio de cierre 8.5 veces mayor que el marketing outbound tradicional.',
    eliteColor: 'from-success to-emerald-300'
  },
  {
    id: 'ctr',
    icon: MousePointerClick,
    label: 'CTR Orgánico (Pos #1)',
    market: '10.2% (Pos #3)',
    webprodev: '39.8% (Pos #1)',
    desc: 'La posición #1 recibe 19x más clicks que el mejor anuncio pagado. Optimizamos Schema y Meta-títulos para capturar ese 39.8%.',
    eliteColor: 'from-blue-400 to-indigo-500'
  },
  {
    id: 'tech',
    icon: Search,
    label: 'Visibilidad Híbrida',
    market: 'Google Only',
    webprodev: 'Google + Bing',
    desc: 'Bing tiene 48% mayor CTR y CPC 70% más barato. Optimizamos para ambos motores para capturar tráfico de baja competencia.',
    eliteColor: 'from-accent to-gold'
  }
];

const PainPoints: React.FC = () => {
  const [hoveredSpec, setHoveredSpec] = useState<string | null>(null);

  return (
    <section className="py-20 md:py-48 px-4 md:px-6 dark:bg-bg-dark bg-bg-light relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-accent/5 rounded-full blur-[80px] md:blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center">
        
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <div className="flex items-center gap-4 mb-6 md:mb-8">
            <div className="w-8 h-px bg-accent/30" />
            <span className="text-[10px] uppercase tracking-ultra text-accent-text-light dark:text-accent font-bold">La Verdad Incómoda</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-serif mb-8 md:mb-10 leading-[1.1] tracking-tightest dark:text-white text-primary">
            El 96.55% de las webs tienen <br/>
            <span className="italic text-accent-text-light dark:text-accent opacity-50">CERO</span> tráfico orgánico.
          </h2>
          <div className="space-y-6 md:space-y-8 text-base md:text-lg font-light dark:text-text-dark/60 text-text-light/80 leading-relaxed max-w-lg">
            <p>
                No es suerte. Es una jerarquía matemática: <b>Contenido (23%)</b> &gt; <b>Autoridad (13%)</b> &gt; <b>Engagement (12%)</b>.
            </p>
            <p>
                La mayoría de agencias te venden "diseño bonito". Nosotros vendemos <span className="dark:text-white text-primary font-medium">Searcher Engagement</span> y <span className="dark:text-white text-primary font-medium">Core Web Vitals</span> perfectos. 
                <br/><br/>
                <span className="text-sm opacity-70 italic">Datos: 1 segundo de retraso = -4.4% conversión. En un negocio de 500€/día, pierdes 13.000€ al año por lentitud.</span>
            </p>
          </div>
          
          <div className="mt-12 md:mt-16 flex items-center gap-4">
             <Activity className="w-5 h-5 text-accent-text-light dark:text-accent" />
             <span className="text-[10px] uppercase tracking-widest font-bold opacity-60 dark:text-white text-primary">Algoritmo Q1 2025 Compatible</span>
          </div>
        </motion.div>

        {/* Interactive Spec Sheet */}
        <div className="relative">
             <div className="absolute -inset-1 bg-gradient-to-b from-accent/20 to-transparent rounded-[2.5rem] blur-xl opacity-30" />
             <div className="relative dark:bg-surface-dark bg-surface-light rounded-[2rem] p-6 md:p-12 border border-black/5 dark:border-white/5 shadow-2xl">
                <div className="flex justify-between items-end mb-8 md:mb-12 border-b border-black/5 dark:border-white/5 pb-6">
                    <h3 className="text-xl md:text-2xl font-serif dark:text-white text-primary">Auditoría vs Mercado</h3>
                    <div className="flex gap-4 md:gap-8 text-[9px] uppercase tracking-ultra font-black">
                        <span className="opacity-40 text-primary dark:text-white">Estándar</span>
                        <span className="text-accent-text-light dark:text-accent">Webprodev</span>
                    </div>
                </div>

                <div className="space-y-6 md:space-y-8">
                    {specs.map((spec) => (
                        <motion.div 
                            key={spec.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            onHoverStart={() => setHoveredSpec(spec.id)}
                            onHoverEnd={() => setHoveredSpec(null)}
                            onClick={() => setHoveredSpec(hoveredSpec === spec.id ? null : spec.id)} 
                            className="group cursor-default"
                        >
                            <div className="flex items-center gap-4 mb-3 opacity-60 group-hover:opacity-100 transition-opacity">
                                <spec.icon className="w-4 h-4 text-accent-text-light dark:text-accent" />
                                <span className="text-[10px] uppercase tracking-widest font-bold dark:text-white text-primary">{spec.label}</span>
                            </div>
                            
                            <div className="relative h-14 bg-black/5 dark:bg-white/5 rounded-lg overflow-hidden flex items-center px-4 md:px-6 justify-between group-hover:bg-black/10 dark:group-hover:bg-white/10 transition-colors">
                                <motion.div 
                                    className={`absolute left-0 top-0 bottom-0 bg-gradient-to-r ${spec.eliteColor} opacity-10 group-hover:opacity-20 transition-opacity`}
                                    initial={{ width: "0%" }}
                                    whileInView={{ width: "100%" }}
                                    transition={{ duration: 1.5, ease: "circOut" }}
                                />
                                
                                <span className="relative z-10 font-mono text-[10px] md:text-xs dark:opacity-40 opacity-50 text-primary dark:text-white line-through decoration-red-500/50 uppercase tracking-wider">{spec.market}</span>
                                <div className="flex items-center gap-3 relative z-10">
                                    <span className="font-serif text-base md:text-xl text-accent-text-light dark:text-accent">{spec.webprodev}</span>
                                </div>
                            </div>
                            
                            <motion.div 
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ 
                                    height: hoveredSpec === spec.id ? 'auto' : 0,
                                    opacity: hoveredSpec === spec.id ? 1 : 0
                                }}
                                className="overflow-hidden"
                            >
                                <p className="pt-4 text-xs text-secondary leading-relaxed pl-4 md:pl-10 border-l border-accent/20 ml-2">
                                    {spec.desc}
                                </p>
                            </motion.div>
                        </motion.div>
                    ))}
                </div>
             </div>
        </div>

      </div>
    </section>
  );
};

export default PainPoints;
