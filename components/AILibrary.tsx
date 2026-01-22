import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AI_MODELS } from '../constants';
import { Bot, ChevronDown } from 'lucide-react';

const AILibrary: React.FC = () => {
  const [selectedAI, setSelectedAI] = useState(AI_MODELS[0]);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="py-24 px-6 bg-surface">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-serif text-primary mb-12">Potenciado por Inteligencia Artificial</h2>
        
        <div className="relative inline-block text-left w-full max-w-sm z-30">
            <button 
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between px-6 py-4 bg-white border border-gray-200 rounded-xl shadow-sm hover:border-accent transition-colors cursor-hover"
            >
                <span className="font-medium flex items-center gap-2">
                    <Bot className="w-5 h-5 text-accent" />
                    {selectedAI.name}
                </span>
                <ChevronDown className={`w-5 h-5 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div 
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute mt-2 w-full bg-white border border-gray-100 rounded-xl shadow-xl overflow-hidden"
                    >
                        {AI_MODELS.map((model) => (
                            <div 
                                key={model.id}
                                onClick={() => { setSelectedAI(model); setIsOpen(false); }}
                                className="px-6 py-3 hover:bg-gray-50 cursor-pointer text-left transition-colors border-b last:border-0 border-gray-50"
                            >
                                <span className="block text-sm font-medium text-primary">{model.name}</span>
                            </div>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>

        <motion.div 
            key={selectedAI.id}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="mt-12 bg-white p-8 rounded-2xl border border-gray-100 shadow-lg max-w-2xl mx-auto relative overflow-hidden"
        >
            <div className="absolute top-0 left-0 w-1 h-full bg-accent" />
            <h3 className="text-2xl font-serif text-primary mb-2">{selectedAI.name}</h3>
            <p className="text-secondary mb-6">{selectedAI.description}</p>
            <div className="inline-block bg-surface px-4 py-2 rounded-full text-sm font-medium text-primary">
                Excelente para: {selectedAI.specialty}
            </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AILibrary;