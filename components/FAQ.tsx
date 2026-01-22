import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FAQS } from '../constants';
import { Plus, Minus } from 'lucide-react';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-32 px-6 dark:bg-bg-dark bg-bg-light border-t border-white/5">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-24">
            <div className="flex items-center justify-center gap-4 mb-6">
                <div className="w-8 h-px bg-accent/30" />
                <span className="text-[10px] uppercase tracking-ultra text-accent font-bold">Consultas Comunes</span>
                <div className="w-8 h-px bg-accent/30" />
            </div>
            <h2 className="text-4xl md:text-5xl font-serif">Respuestas <span className="italic text-accent">Transparentes.</span></h2>
        </div>
        
        <div className="space-y-4">
            {FAQS.map((faq, index) => (
                <div key={index} className="border-b border-white/5 overflow-hidden">
                    <button 
                        onClick={() => setOpenIndex(openIndex === index ? null : index)}
                        className="w-full flex justify-between items-center py-10 text-left group cursor-hover"
                    >
                        <span className="text-xl font-serif dark:text-text-dark text-text-light group-hover:text-accent transition-colors duration-500">{faq.question}</span>
                        <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-accent group-hover:border-accent transition-all">
                            {openIndex === index ? <Minus className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                        </div>
                    </button>
                    <AnimatePresence>
                        {openIndex === index && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.5, ease: [0.04, 0.62, 0.23, 0.98] }}
                            >
                                <p className="text-secondary pb-12 leading-relaxed max-w-2xl font-light">
                                    {faq.answer}
                                </p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;