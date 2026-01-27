
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Diamond } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[85vh] md:min-h-[90vh] flex flex-col justify-center items-center px-4 md:px-6 pt-28 md:pt-20 overflow-hidden dark:bg-bg-dark bg-bg-light">
      {/* Background Glows (Non-blocking) */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20 dark:opacity-30">
        <motion.div 
            animate={{ 
                scale: [1, 1.1, 1],
                opacity: [0.1, 0.15, 0.1]
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[-10%] right-[-5%] w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-accent rounded-full blur-[100px] md:blur-[200px]" 
        />
        <motion.div 
            animate={{ 
                scale: [1, 1.05, 1],
                opacity: [0.05, 0.1, 0.05]
            }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute bottom-[-10%] left-[-5%] w-[250px] md:w-[500px] h-[250px] md:h-[500px] bg-success rounded-full blur-[100px] md:blur-[200px]" 
        />
      </div>

      <div className="z-10 text-center max-w-7xl w-full relative">
        <div className="flex flex-col items-center justify-center mb-8 md:mb-12">
          
          {/* Tagline - Renderizado inmediato */}
          <div className="mb-6 md:mb-8 flex items-center gap-4">
             <span className="text-[9px] md:text-[10px] uppercase tracking-ultra dark:text-accent text-accent-text-light font-bold">Arquitectura Digital ROI-First</span>
          </div>

          {/* LCP CRITICAL: H1 must be visible immediately. Removed hidden variants. */}
          <h1 className="flex flex-col items-center">
              <span className="block overflow-visible mb-6 md:mb-2">
                 <span className="block text-5xl sm:text-6xl md:text-8xl lg:text-[10rem] font-serif dark:text-text-dark text-text-light tracking-tightest leading-[1.2] md:leading-[0.9]">
                    Diseño que
                 </span>
              </span>
              <span className="block overflow-visible">
                 <motion.span 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                    className="block text-5xl sm:text-6xl md:text-8xl lg:text-[10rem] font-serif italic text-accent tracking-tightest leading-[1.2] md:leading-[1]"
                 >
                    convierte.
                 </motion.span>
              </span>
          </h1>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1.5 }}
          className="max-w-xl mx-auto space-y-8 md:space-y-12"
        >
          <p className="text-base md:text-xl dark:text-text-dark/60 text-text-light/80 font-sans font-light tracking-wide leading-relaxed text-balance px-4 md:px-0">
            No somos "bonitos". Somos <span className="dark:text-text-dark text-text-light font-normal">estadísticamente superiores</span>. Aplicamos los datos del <span className="text-accent-text-light dark:text-accent font-normal italic">Algoritmo 2025</span> para garantizar tráfico orgánico real.
          </p>

          <div className="flex flex-col items-center gap-8 md:gap-10">
            <a 
              href="#simulator" 
              className="group relative px-10 md:px-16 py-4 md:py-5 dark:bg-accent bg-primary text-bg-light dark:text-bg-dark rounded-full text-[9px] md:text-[10px] uppercase tracking-ultra font-bold transition-all hover:scale-[1.02] active:scale-[0.98] shadow-2xl shadow-accent/20 cursor-hover w-full md:w-auto flex justify-center items-center"
            >
              Calcular Inversión
              <motion.span 
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="inline-block ml-3"
              >
                <ArrowRight className="w-4 h-4" />
              </motion.span>
            </a>
            
            <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8 opacity-40">
               <div className="flex items-center gap-2 text-[9px] md:text-[10px] uppercase tracking-widest font-bold">
                  <Diamond className="w-3 h-3 text-accent" />
                  <span>2 Plazas / Mes</span>
               </div>
               <div className="w-8 h-px md:w-px md:h-4 bg-accent/20 rotate-90 md:rotate-0" />
               <div className="text-[9px] md:text-[10px] uppercase tracking-widest font-bold">
                  Cardedeu & Worldwide
               </div>
            </div>
          </div>
        </motion.div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 hidden md:flex"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-accent/50 to-transparent" />
      </motion.div>
    </section>
  );
};
export default Hero;
