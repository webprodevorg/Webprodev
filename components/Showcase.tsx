
import React from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO } from '../constants';
import { ArrowUpRight, TrendingUp, Code2, Lock, Target, Zap, Cpu } from 'lucide-react';

const Showcase: React.FC = () => {
  return (
    <section className="py-20 md:py-32 px-4 md:px-6 dark:bg-bg-dark bg-bg-light overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8 md:gap-10">
          <div className="max-w-xl">
            <div className="flex items-center gap-4 mb-6">
                <div className="w-8 h-px bg-accent/30" />
                <span className="text-[10px] uppercase tracking-ultra text-accent font-bold">Portafolio & I+D</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-serif tracking-tightest leading-none">Resultados vs. <span className="italic text-accent">Potencia.</span></h2>
          </div>
          <p className="text-secondary max-w-sm text-sm font-light leading-relaxed">
            Un desglose técnico de cómo transformamos problemas complejos en activos digitales de alto rendimiento.
          </p>
        </div>

        <div className="flex flex-col gap-12 md:gap-20">
          {PORTFOLIO.map((item, index) => {
            const isStealth = item.id === 'stealth';
            const isLab = item.category.includes('Benchmark');
            const isPriority = index === 0; // LCP Optimization: First image loads eagerly

            return (
                <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ delay: index * 0.1, duration: 0.8 }}
                    className={`group relative grid grid-cols-1 lg:grid-cols-12 gap-0 rounded-[2rem] md:rounded-[2.5rem] overflow-hidden border border-black/5 dark:border-white/5 bg-surface-light dark:bg-surface-dark shadow-2xl ${isStealth ? 'opacity-70 grayscale' : ''}`}
                >
                    {/* Visual Section (Left/Top) */}
                    <div className="lg:col-span-5 relative h-[300px] lg:h-auto overflow-hidden bg-black/5 dark:bg-white/5">
                        <div className="absolute inset-0 z-10 bg-gradient-to-t lg:bg-gradient-to-r from-black/80 via-transparent to-transparent opacity-60" />
                        {/* PERFORMANCE OPTIMIZATION: Priority for first item, Lazy for rest */}
                        <motion.img 
                            src={item.image} 
                            alt={`Caso de éxito: ${item.title} - ${item.category}`}
                            loading={isPriority ? "eager" : "lazy"}
                            decoding={isPriority ? "sync" : "async"}
                            width="600"
                            height="400"
                            className={`absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ${!isStealth ? 'group-hover:scale-110' : ''}`}
                        />
                        
                        {/* Overlay Stats Tag over Image */}
                        <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8 z-20">
                             <div className={`inline-flex items-center gap-3 px-4 py-2 md:px-5 md:py-3 rounded-full backdrop-blur-xl border shadow-lg ${
                                isLab 
                                    ? 'bg-purple-500/20 border-purple-500/30 text-purple-200' 
                                    : isStealth 
                                        ? 'bg-white/5 border-white/10 text-secondary' 
                                        : 'bg-accent/90 border-accent text-bg-dark'
                            }`}>
                                {isLab ? <Zap className="w-4 h-4" /> : isStealth ? <Lock className="w-4 h-4" /> : <TrendingUp className="w-4 h-4" />}
                                <div className="flex flex-col leading-none">
                                    <span className="text-lg md:text-xl font-black tracking-tight">{item.primaryMetric.value}</span>
                                    <span className="text-[8px] uppercase tracking-ultra font-bold opacity-80">{item.primaryMetric.label}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Data Section (Right/Bottom) */}
                    <div className="lg:col-span-7 p-8 md:p-12 flex flex-col justify-between relative">
                        {/* Background Noise/Grid */}
                        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiPjxmaWx0ZXIgaWQ9Im4iPjxmZVR1cmJ1bGVuY2UgdHlwZT0iZnJhY3RhbE5vaXNlIiBiYXNlRnJlcXVlbmN5PSIwLjUiIHN0aXRjaFRpbGVzPSJzdGl0Y2giLz48L2ZpbHRlcj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWx0ZXI9InVybCgjbikifSAvPjwvc3ZnPg==')]" />
                        
                        {/* Header */}
                        <div className="flex justify-between items-start mb-8 md:mb-10 relative z-10">
                            <div>
                                <span className={`text-[9px] uppercase tracking-ultra font-black mb-2 block ${isLab ? 'text-purple-400' : 'text-accent'}`}>
                                    {item.category}
                                </span>
                                <h3 className="text-2xl md:text-4xl font-serif dark:text-text-dark text-text-light mb-1">{item.title}</h3>
                                <span className="text-xs font-mono opacity-60 uppercase tracking-widest">{item.subtitle}</span>
                            </div>
                            
                            {!isStealth && (
                                <a 
                                    href={item.url} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    aria-label={`Visitar sitio web de ${item.title}`}
                                    className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-black/10 dark:border-white/10 flex items-center justify-center hover:bg-accent hover:text-bg-dark transition-all group/btn"
                                >
                                    <ArrowUpRight className="w-4 h-4 md:w-5 md:h-5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                                </a>
                            )}
                        </div>

                        {/* Specs Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-8 md:mb-10 relative z-10">
                            <div className="space-y-2 md:space-y-3">
                                <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold opacity-60">
                                    <Target className="w-3 h-3" /> El Reto
                                </div>
                                <p className="text-sm dark:text-text-dark/90 text-text-light/90 leading-relaxed font-light">
                                    {item.challenge}
                                </p>
                            </div>
                            <div className="space-y-2 md:space-y-3">
                                <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold opacity-60">
                                    <Cpu className="w-3 h-3" /> La Ingeniería
                                </div>
                                <p className="text-sm dark:text-text-dark/90 text-text-light/90 leading-relaxed font-light">
                                    {item.solution}
                                </p>
                            </div>
                        </div>

                        {/* Tech Stack Footer */}
                        <div className="pt-6 md:pt-8 border-t border-black/5 dark:border-white/5 flex flex-wrap gap-2 md:gap-3 relative z-10">
                            {item.techStack.map((tech, i) => (
                                <span 
                                    key={i}
                                    className="px-2 py-1 md:px-3 md:py-1.5 rounded-md text-[8px] md:text-[9px] uppercase tracking-wider font-mono bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 opacity-80"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>
                </motion.div>
            );
          })}
        </div>
        
        <div className="mt-24 md:mt-32 pt-12 md:pt-16 border-t border-white/5 text-center px-4">
            <p className="text-[9px] md:text-[10px] uppercase tracking-ultra text-secondary font-bold">
                Arquitectura diseñada para resultados, no para premios de diseño.
            </p>
        </div>
      </div>
    </section>
  );
};

export default Showcase;
