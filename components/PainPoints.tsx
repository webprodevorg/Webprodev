
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, Gauge, MousePointerClick, ShieldCheck } from 'lucide-react';

const specs = [
  {
    id: 'performance',
    icon: Gauge,
    label: 'Velocidad de Respuesta',
    market: 'Lento (2.5s)',
    webprodev: 'Instantáneo (0.4s)',
    desc: 'Google ignora las webs lentas. Tus clientes las cierran. Nosotros las hacemos volar.',
    eliteColor: 'from-accent to-white'
  },
  {
    id: 'conversion',
    icon: MousePointerClick,
    label: 'Reacción del Usuario',
    market: 'Indiferencia',
    webprodev: 'Deseo',
    desc: 'No diseñamos para informar. Diseñamos para generar una necesidad inmediata de compra.',
    eliteColor: 'from-success to-emerald-300'
  },
  {
    id: 'tech',
    icon: ShieldCheck,
    label: 'Fiabilidad Técnica',
    market: 'Incertidumbre',
    webprodev: 'Control Total',
    desc: 'Sin sorpresas. Sin caídas. Una infraestructura invisible que funciona mientras duermes.',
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
            <span className="text-[10px] uppercase tracking-ultra text-accent-text-light dark:text-accent font-bold">Análisis Técnico</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-serif mb-8 md:mb-10 leading-[1.1] tracking-tightest dark:text-white text-primary">
            La brecha entre <br/>
            <span className="italic text-accent-text-light dark:text-accent opacity-50">existir</span> y <span className="text-accent-text-light dark:text-accent">dominar.</span>
          </h2>
          <div className="space-y-6 md:space-y-8 text-base md:text-lg font-light dark:text-text-dark/60 text-text-light/80 leading-relaxed max-w-lg">
            <p>
                La mayoría de las webs son "tarjetas de visita" digitales: bonitas pero irrelevantes. Generan aburrimiento y rechazo subconsciente.
            </p>
            <p>
                Nosotros construimos activos digitales diseñados para capturar cuota de mercado mediante psicología visual y rendimiento técnico absoluto.
            </p>
          </div>
          
          <div className="mt-12 md:mt-16 flex items-center gap-4">
             <Activity className="w-5 h-5 text-accent-text-light dark:text-accent" />
             <span className="text-[10px] uppercase tracking-widest font-bold opacity-60 dark:text-white text-primary">Live Performance Metrics</span>
          </div>
        </motion.div>

        {/* Interactive Spec Sheet */}
        <div className="relative">
             <div className="absolute -inset-1 bg-gradient-to-b from-accent/20 to-transparent rounded-[2.5rem] blur-xl opacity-30" />
             <div className="relative dark:bg-surface-dark bg-surface-light rounded-[2rem] p-6 md:p-12 border border-black/5 dark:border-white/5 shadow-2xl">
                <div className="flex justify-between items-end mb-8 md:mb-12 border-b border-black/5 dark:border-white/5 pb-6">
                    <h3 className="text-xl md:text-2xl font-serif dark:text-white text-primary">Comparativa</h3>
                    <div className="flex gap-4 md:gap-8 text-[9px] uppercase tracking-ultra font-black">
                        <span className="opacity-40 text-primary dark:text-white">Mercado</span>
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
