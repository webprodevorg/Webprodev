
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Zap, Plus } from 'lucide-react';

const benefits = [
  "Diseño Visual a Medida (Non-Template)",
  "Infraestructura Cloud Premium",
  "Infraestructura IA Ready",
  "Mantenimiento Proactivo & Seguridad",
  "Updates de Contenido Ilimitados",
  "Soporte Estratégico Prioritario"
];

const Pricing: React.FC = () => {
  const scrollToSimulator = () => {
    document.getElementById('simulator')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-32 px-6 dark:bg-bg-dark bg-bg-light flex justify-center">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="w-full max-w-6xl dark:bg-surface-dark bg-white rounded-[3rem] relative overflow-hidden shadow-2xl flex flex-col md:flex-row border border-white/5"
      >
        {/* Glow */}
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-accent opacity-5 rounded-full blur-[150px] pointer-events-none" />
        
        {/* Left: Standard Elite */}
        <div className="p-16 md:w-3/5 relative z-10 border-r border-white/5">
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-6">
                <span className="text-[10px] uppercase tracking-ultra text-accent font-bold">Suscripción Premium</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-serif dark:text-text-dark text-text-light mb-6 tracking-tightest">Plan Único <br/> <span className="italic text-accent">Elite.</span></h2>
            <p className="text-secondary text-lg font-light max-w-sm leading-relaxed">
                Sin barreras de entrada masivas. El estándar de oro para negocios que buscan la excelencia.
            </p>
          </div>

          <div className="flex items-baseline gap-4 mb-16">
            <span className="text-8xl font-serif text-accent tracking-tighter">79€</span>
            <span className="text-secondary/50 font-medium tracking-widest text-xs uppercase">/ Mes + IVA</span>
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12">
            {benefits.map((benefit, i) => (
              <motion.li 
                key={i}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * i }}
                className="flex items-center gap-3 text-sm font-light dark:text-text-dark/60 text-text-light/60"
              >
                <Plus className="w-3 h-3 text-accent shrink-0" />
                <span className="tracking-wide">{benefit}</span>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Right: Scalability */}
        <div className="md:w-2/5 p-16 flex flex-col justify-center relative bg-accent/5">
            <div className="mb-12">
                <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center mb-8 text-accent border border-accent/20">
                    <Zap className="w-6 h-6" />
                </div>
                <h3 className="text-3xl font-serif dark:text-text-dark text-text-light mb-4">Escalado Inteligente</h3>
                <p className="text-sm text-secondary leading-relaxed font-light">
                    Tu sistema crece contigo. Añade potencia de IA o plugins avanzados solo cuando tu volumen de negocio lo justifique.
                </p>
            </div>

            <div className="space-y-6 mb-16">
                <div className="flex items-center gap-3 text-success font-serif italic text-xl">
                    Pay-as-You-Go
                </div>
                <div className="glass p-5 rounded-2xl border border-white/10 text-xs dark:text-text-dark/60 text-text-light/60 leading-loose">
                    <span className="dark:text-text-dark text-text-light font-bold">500 chats mensuales</span> bonificados en el plan base. Control total desde tu panel.
                </div>
            </div>

            <button 
                onClick={scrollToSimulator}
                className="w-full py-5 dark:bg-white bg-primary dark:text-bg-dark text-white font-bold rounded-full transition-all hover:scale-[1.02] active:scale-[0.98] cursor-hover flex items-center justify-center gap-3 group uppercase tracking-ultra text-[10px]"
             >
                Simular Inversión
                <ArrowDown className="w-3 h-3 group-hover:translate-y-1 transition-transform" />
             </button>
        </div>
      </motion.div>
    </section>
  );
};

export default Pricing;
