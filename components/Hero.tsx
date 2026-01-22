
import React from 'react';
import { motion, Variants } from 'framer-motion';
import { ArrowRight, Diamond } from 'lucide-react';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.3 }
  }
};

const wordVariants: Variants = {
  hidden: { y: 40, opacity: 0 },
  visible: { 
    y: 0, 
    opacity: 1,
    transition: { 
      duration: 1.2, 
      ease: [0.22, 1, 0.36, 1] 
    }
  }
};

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[85vh] md:min-h-[90vh] flex flex-col justify-center items-center px-4 md:px-6 pt-28 md:pt-20 overflow-hidden dark:bg-bg-dark bg-bg-light">
      {/* Subtle Background Glows */}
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
        <motion.div 
          className="flex flex-col items-center justify-center mb-8 md:mb-12"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Tagline */}
          <motion.div variants={wordVariants} className="mb-6 md:mb-8 flex items-center gap-4">
             <span className="text-[9px] md:text-[10px] uppercase tracking-ultra dark:text-accent text-accent-light font-bold">Arquitectura Digital Elite</span>
          </motion.div>

          {/* Main Title - RESPONSIVE FIX: Increased margin and relaxed leading further */}
          <div className="overflow-visible mb-6 md:mb-2">
             <motion.h1 variants={wordVariants} className="text-5xl sm:text-6xl md:text-8xl lg:text-[10rem] font-serif dark:text-text-dark text-text-light tracking-tightest leading-[1.2] md:leading-[0.9]">
                Webs que
             </motion.h1>
          </div>
          <div className="overflow-visible">
             <motion.h1 variants={wordVariants} className="text-5xl sm:text-6xl md:text-8xl lg:text-[10rem] font-serif italic text-accent tracking-tightest leading-[1.2] md:leading-[1]">
                trascienden.
             </motion.h1>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1.5 }}
          className="max-w-xl mx-auto space-y-8 md:space-y-12"
        >
          <p className="text-base md:text-xl dark:text-text-dark/60 text-text-light/60 font-sans font-extralight tracking-wide leading-relaxed text-balance px-4 md:px-0">
            Fusionamos <span className="dark:text-text-dark text-text-light font-normal">estética de vanguardia</span> con la potencia disruptiva de la <span className="text-accent font-normal italic">IA de nueva generación</span>.
          </p>

          <div className="flex flex-col items-center gap-8 md:gap-10">
            <a 
              href="#simulator" 
              className="group relative px-10 md:px-16 py-4 md:py-5 dark:bg-accent bg-primary text-bg-light dark:text-bg-dark rounded-full text-[9px] md:text-[10px] uppercase tracking-ultra font-bold transition-all hover:scale-[1.02] active:scale-[0.98] shadow-2xl shadow-accent/20 cursor-hover w-full md:w-auto flex justify-center items-center"
            >
              Configurar Proyecto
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
      
      {/* Refined Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 hidden md:flex"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-accent/50 to-transparent" />
      </motion.div>
    </section>
  );
};
export default Hero;
