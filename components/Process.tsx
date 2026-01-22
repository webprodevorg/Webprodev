
import React from 'react';
import { motion } from 'framer-motion';
import { PROCESS_STEPS } from '../constants';

const Process: React.FC = () => {
  return (
    <section className="py-32 px-6 dark:bg-bg-dark bg-bg-light">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-20 items-start">
            
            <div className="md:w-1/3 md:sticky md:top-32">
                <div className="flex items-center gap-4 mb-6">
                    <div className="w-8 h-px bg-accent/30" />
                    <span className="text-[10px] uppercase tracking-ultra text-accent font-bold">Metodología</span>
                </div>
                <h2 className="text-4xl md:text-6xl font-serif mb-8 tracking-tightest leading-none">Del Concepto a la <span className="italic text-accent">Realidad.</span></h2>
                <p className="text-secondary text-lg font-light leading-relaxed">
                    Un proceso quirúrgico diseñado para minimizar tu tiempo y maximizar los resultados comerciales.
                </p>
            </div>

            <div className="md:w-2/3 space-y-12">
                {PROCESS_STEPS.map((step, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1, duration: 0.8 }}
                        className="group relative pl-20 pb-12 border-l border-white/5 last:border-0"
                    >
                        <div className="absolute top-0 left-0 -translate-x-1/2 w-10 h-10 glass rounded-full flex items-center justify-center text-[10px] font-bold text-accent border border-accent/20 group-hover:bg-accent group-hover:text-bg-dark transition-all duration-500">
                            {step.number}
                        </div>
                        
                        <div className="mb-4">
                            <step.icon className="w-6 h-6 text-accent opacity-40 group-hover:opacity-100 transition-opacity" />
                        </div>
                        <h3 className="text-2xl font-serif mb-4 dark:text-text-dark text-text-light">{step.title}</h3>
                        <p className="text-secondary text-sm font-light leading-relaxed max-w-lg">
                            {step.description}
                        </p>
                    </motion.div>
                ))}
            </div>

        </div>
      </div>
    </section>
  );
};

export default Process;
