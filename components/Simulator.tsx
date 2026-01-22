
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AI_BRANDS, SIMULATOR_FEATURES } from '../constants';
import { ConfigState, SimulatorAIModel } from '../types';
import { 
  Cpu, Zap, Ban, Lock, Globe, Brain, 
  Image as ImageIcon, Type as TypeIcon, 
  Info, CheckCircle2, ChevronRight,
  Database, Shield, Rocket, Layers, Eye, EyeOff
} from 'lucide-react';

interface SimulatorProps {
  config: ConfigState;
  onConfigChange: (newConfig: ConfigState) => void;
}

// --- DIDACTIC CONTENT ---
const EXPLANATIONS: Record<string, { title: string; text: string; icon: any }> = {
  'arch_ai': {
    title: 'Arquitectura Cognitiva',
    text: 'Tu web no será estática. Integramos una "mente" capaz de leer, escribir, analizar datos o generar imágenes en tiempo real según interactúe el usuario.',
    icon: Brain
  },
  'arch_static': {
    title: 'Arquitectura Estática',
    text: 'Una web tradicional de alto rendimiento. Muestra contenido predefinido. Es perfecta si solo necesitas informar, pero no interactuar inteligentemente.',
    icon: Layers
  },
  'privacy_public': {
    title: 'Infraestructura Estándar (Shared)',
    text: 'Utilizamos la API comercial estándar. Tus datos viajan encriptados (TLS 1.3), pero los proveedores (Google/OpenAI) pueden retenerlos hasta 30 días para control de abuso. Es la opción más económica y suficiente para marketing o contenido público.',
    icon: Globe
  },
  'privacy_private': {
    title: 'Entorno Blindado (Zero-Retention)',
    text: 'Activamos políticas de "No-Logging" a nivel de servidor. Tus datos se procesan en memoria volátil y se destruyen inmediatamente después de generar la respuesta. Garantía contractual de que NADA se usa para entrenar futuros modelos.',
    icon: Shield
  },
  'model_select': {
    title: 'Selección de Motor',
    text: 'El "cerebro" de la operación. Los modelos "Flash" son rápidos y baratos (atención al cliente). Los "Pro" razonan complejo (legal, financiero).',
    icon: Cpu
  },
  'thinking': {
    title: 'Thinking Mode (Razonamiento Profundo)',
    text: 'La IA "piensa" antes de responder. Verifica hechos y simula escenarios. Aumenta la calidad y precisión, pero también el coste por token.',
    icon: Database
  }
};

const Simulator: React.FC<SimulatorProps> = ({ config, onConfigChange }) => {
  const BASE_SUBSCRIPTION = 79;
  const FREE_TIER_LIMIT = 500;
  
  const [costs, setCosts] = useState({ fixed: BASE_SUBSCRIPTION, variable: 0, total: 0 });
  const [activeExplanation, setActiveExplanation] = useState<string>('arch_ai');

  // --- COST CALCULATION ENGINE ---
  useEffect(() => {
    let variableCost = 0;
    let fixed = BASE_SUBSCRIPTION;

    // Plugins
    const activePlugins = SIMULATOR_FEATURES.filter(f => config.features.includes(f.id));
    fixed += activePlugins.reduce((acc, curr) => acc + curr.price, 0);

    if (config.useAI) {
        let unitCost = config.model.costPerUnit;
        if (config.isThinking && config.modality === 'texto' && config.model.thinkingCostPerUnit) {
            unitCost = config.model.thinkingCostPerUnit;
        }

        // Regla de Negocio: Free Tier
        const isFreeTierEligible = config.model.id === 'g-25-lite' && config.privacy === 'public' && !config.isThinking;
        let billableVolume = config.volume;
        
        if (config.modality === 'texto') {
             if (isFreeTierEligible) billableVolume = Math.max(0, config.volume - FREE_TIER_LIMIT);
             variableCost = (billableVolume / 1000) * unitCost;
        } else {
             variableCost = config.volume * unitCost;
        }
    }

    const total = fixed + variableCost;
    setCosts({ fixed, variable: variableCost, total });
    
    // Update parent only if significantly changed to avoid loops
    if (Math.abs((config.totalPrice || 0) - total) > 0.01) {
        onConfigChange({ ...config, totalPrice: total });
    }
  }, [config, onConfigChange]);

  // --- HANDLERS ---
  const toggleFeature = (id: string) => {
    const newFeatures = config.features.includes(id)
      ? config.features.filter(f => f !== id)
      : [...config.features, id];
    onConfigChange({ ...config, features: newFeatures });
  };

  const handleModelChange = (model: SimulatorAIModel) => {
      onConfigChange({ ...config, model, modality: model.modality });
      setActiveExplanation('model_select');
  };

  return (
    <section id="simulator" className="py-24 px-4 md:px-6 dark:bg-bg-dark bg-bg-light relative overflow-hidden">
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* --- LEFT COLUMN: THE MONITOR (RESULT & EXPLANATION) --- */}
            <div className="lg:col-span-4 space-y-8 lg:sticky lg:top-32 h-fit">
                
                {/* 1. Price Card */}
                <div className="p-8 rounded-[2.5rem] bg-accent text-bg-dark relative overflow-hidden group shadow-2xl">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:scale-110 transition-transform duration-1000" />
                    <div className="relative z-10">
                        <span className="text-[10px] uppercase tracking-ultra font-black opacity-60">Inversión Mensual</span>
                        <div className="flex items-baseline gap-1 mt-2">
                             <AnimatePresence mode="popLayout">
                                <motion.span 
                                    key={costs.total}
                                    initial={{ y: 20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    className="text-6xl md:text-7xl font-serif tracking-tighter"
                                >
                                    {costs.total.toFixed(0)}€
                                </motion.span>
                             </AnimatePresence>
                             <span className="text-xs font-bold opacity-50">+ IVA</span>
                        </div>
                        
                        <div className="mt-6 pt-6 border-t border-black/10 flex flex-col gap-2 text-xs font-mono font-medium">
                            <div className="flex justify-between">
                                <span className="opacity-60">Suscripción Base</span>
                                <span>{costs.fixed}€</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="opacity-60">Consumo IA Est.</span>
                                <span>{costs.variable.toFixed(2)}€</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 2. Didactic Box (Contextual Help) */}
                <div className="glass p-8 rounded-[2rem] border border-accent/20 relative overflow-hidden min-h-[200px]">
                    <div className="absolute top-0 left-0 w-1 h-full bg-accent" />
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeExplanation}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 10 }}
                            transition={{ duration: 0.3 }}
                        >
                            {(() => {
                                const exp = EXPLANATIONS[activeExplanation] || EXPLANATIONS['arch_ai'];
                                const Icon = exp.icon;
                                return (
                                    <>
                                        <div className="flex items-center gap-3 mb-4 text-accent">
                                            <Icon className="w-5 h-5" />
                                            <span className="text-[10px] uppercase tracking-ultra font-black">{exp.title}</span>
                                        </div>
                                        <p className="text-sm dark:text-text-dark/80 text-text-light/80 leading-relaxed font-light">
                                            {exp.text}
                                        </p>
                                    </>
                                );
                            })()}
                        </motion.div>
                    </AnimatePresence>
                </div>
                
                {/* CTA */}
                <button 
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                    className="w-full py-5 bg-primary dark:bg-white text-bg-light dark:text-bg-dark rounded-full font-bold uppercase tracking-widest text-xs hover:scale-[1.02] transition-transform shadow-xl flex items-center justify-center gap-3 group"
                >
                    Confirmar Configuración <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </button>

            </div>

            {/* --- RIGHT COLUMN: THE MANUAL CONTROLS --- */}
            <div className="lg:col-span-8 space-y-12 pb-12">
                
                {/* STEP 1: ARCHITECTURE */}
                <section>
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center text-accent font-bold text-xs">01</div>
                        <h3 className="text-xl font-serif dark:text-white text-primary">Arquitectura del Sistema</h3>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <button
                            onClick={() => { onConfigChange({...config, useAI: false}); setActiveExplanation('arch_static'); }}
                            className={`p-6 rounded-2xl border text-left transition-all ${!config.useAI ? 'bg-accent/10 border-accent' : 'dark:bg-white/5 bg-white border-black/5 dark:border-white/5 opacity-60 hover:opacity-100'}`}
                        >
                            <Ban className="w-6 h-6 mb-4 dark:text-white text-primary" />
                            <div className="font-bold text-sm mb-1 dark:text-white text-primary">Web Estática</div>
                            <div className="text-xs opacity-60">Informativa y rápida. Sin costes variables.</div>
                        </button>

                        <button
                            onClick={() => { onConfigChange({...config, useAI: true}); setActiveExplanation('arch_ai'); }}
                            className={`p-6 rounded-2xl border text-left transition-all relative overflow-hidden ${config.useAI ? 'bg-accent text-bg-dark border-accent shadow-lg scale-[1.02]' : 'dark:bg-white/5 bg-white border-black/5 dark:border-white/5 hover:border-accent/50'}`}
                        >
                            {config.useAI && <div className="absolute top-0 right-0 px-3 py-1 bg-black/10 text-[9px] font-bold uppercase tracking-widest rounded-bl-xl">Recomendado</div>}
                            <Brain className="w-6 h-6 mb-4" />
                            <div className="font-bold text-sm mb-1">Web Cognitiva (IA)</div>
                            <div className="text-xs opacity-80">Interactiva. Genera respuestas y contenido.</div>
                        </button>
                    </div>
                </section>

                <AnimatePresence>
                    {config.useAI && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="space-y-12 overflow-hidden"
                        >
                            {/* STEP 2: PRIVACY & SECURITY */}
                            <section>
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center text-accent font-bold text-xs">02</div>
                                    <h3 className="text-xl font-serif dark:text-white text-primary">Protocolo de Datos</h3>
                                </div>
                                
                                <div className="p-1 rounded-[1.5rem] dark:bg-white/5 bg-black/5 border dark:border-white/10 border-black/5 flex relative mb-4">
                                    <motion.div 
                                        className="absolute top-1 bottom-1 bg-white dark:bg-accent rounded-[1.2rem] shadow-sm z-0"
                                        initial={false}
                                        animate={{ 
                                            left: config.privacy === 'public' ? '4px' : '50%', 
                                            width: 'calc(50% - 4px)' 
                                        }}
                                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                    />
                                    <button 
                                        onClick={() => { onConfigChange({...config, privacy: 'public'}); setActiveExplanation('privacy_public'); }}
                                        className={`flex-1 py-4 text-xs font-bold uppercase tracking-widest relative z-10 transition-colors flex items-center justify-center gap-2 ${config.privacy === 'public' ? 'text-primary dark:text-bg-dark' : 'opacity-50'}`}
                                    >
                                        <Eye className="w-3 h-3" /> Nube Pública
                                    </button>
                                    <button 
                                        onClick={() => { onConfigChange({...config, privacy: 'private'}); setActiveExplanation('privacy_private'); }}
                                        className={`flex-1 py-4 text-xs font-bold uppercase tracking-widest relative z-10 transition-colors flex items-center justify-center gap-2 ${config.privacy === 'private' ? 'text-primary dark:text-bg-dark' : 'opacity-50'}`}
                                    >
                                        <EyeOff className="w-3 h-3" /> Nube Blindada
                                    </button>
                                </div>

                                {/* Descripción Contextual In-Situ */}
                                <AnimatePresence mode="wait">
                                    <motion.div 
                                        key={config.privacy}
                                        initial={{ opacity: 0, y: -5 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -5 }}
                                        className="px-4"
                                    >
                                        {config.privacy === 'public' ? (
                                            <p className="text-xs opacity-60 flex gap-2">
                                                <span className="text-accent font-bold">INFO:</span>
                                                Tus datos viajan encriptados por la API estándar. Es más barato, pero Google/OpenAI pueden usar metadatos anónimos para entrenar sus sistemas globales. Ideal para webs de marketing sin datos sensibles.
                                            </p>
                                        ) : (
                                            <p className="text-xs opacity-60 flex gap-2">
                                                <span className="text-accent font-bold">INFO:</span>
                                                Política "Zero-Retention". Pagamos servidores dedicados donde los datos se borran de la memoria RAM inmediatamente tras procesarse. 0% Rastro. 0% Entrenamiento. Obligatorio para datos médicos/legales.
                                            </p>
                                        )}
                                    </motion.div>
                                </AnimatePresence>
                            </section>

                            {/* STEP 3: MODEL SELECTION */}
                            <section>
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center text-accent font-bold text-xs">03</div>
                                    <h3 className="text-xl font-serif dark:text-white text-primary">Motor de Inteligencia</h3>
                                </div>
                                
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {AI_BRANDS[0].models.slice(0, 4).map((model) => (
                                        <div 
                                            key={model.id}
                                            onClick={() => handleModelChange(model)}
                                            className={`cursor-pointer p-5 rounded-2xl border transition-all ${config.model.id === model.id ? 'bg-accent/10 border-accent' : 'dark:bg-white/5 bg-white border-black/5 dark:border-white/5 hover:bg-black/5 dark:hover:bg-white/10'}`}
                                        >
                                            <div className="flex justify-between items-start mb-2">
                                                <span className={`text-[9px] uppercase font-black tracking-widest px-2 py-1 rounded bg-black/5 dark:bg-white/5 ${config.model.id === model.id ? 'text-accent' : 'opacity-50'}`}>
                                                    {model.modality}
                                                </span>
                                                {config.model.id === model.id && <CheckCircle2 className="w-4 h-4 text-accent" />}
                                            </div>
                                            <h4 className="font-bold text-sm mb-1 dark:text-white text-primary">{model.name}</h4>
                                            <p className="text-xs opacity-60 mb-3">{model.tagline}</p>
                                            <div className="text-[10px] font-mono opacity-50">
                                                {model.costPerUnit.toFixed(3)}€ / {model.unitName.substring(0,3)}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Thinking Mode Toggle */}
                                {config.modality === 'texto' && (
                                    <div 
                                        onClick={() => { onConfigChange({...config, isThinking: !config.isThinking}); setActiveExplanation('thinking'); }}
                                        className={`mt-4 p-4 rounded-xl border flex items-center gap-4 cursor-pointer transition-all ${config.isThinking ? 'bg-purple-500/10 border-purple-500/50' : 'dark:bg-white/5 bg-white border-black/5 dark:border-white/5 opacity-60 hover:opacity-100'}`}
                                    >
                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${config.isThinking ? 'bg-purple-500 text-white' : 'bg-black/10 dark:bg-white/10'}`}>
                                            <Brain className="w-5 h-5" />
                                        </div>
                                        <div className="flex-1">
                                            <h4 className={`text-sm font-bold ${config.isThinking ? 'text-purple-400' : 'dark:text-white text-primary'}`}>Activar Thinking Mode</h4>
                                            <p className="text-xs opacity-60">Habilita razonamiento profundo antes de responder (Cadena de Pensamiento).</p>
                                        </div>
                                        <div className={`w-12 h-6 rounded-full relative transition-colors ${config.isThinking ? 'bg-purple-500' : 'bg-gray-600'}`}>
                                            <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${config.isThinking ? 'left-7' : 'left-1'}`} />
                                        </div>
                                    </div>
                                )}
                            </section>

                            {/* STEP 4: VOLUME */}
                            <section>
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center text-accent font-bold text-xs">04</div>
                                    <h3 className="text-xl font-serif dark:text-white text-primary">Volumen Estimado</h3>
                                </div>
                                
                                <div className="p-6 rounded-2xl dark:bg-white/5 bg-white border dark:border-white/5 border-black/5">
                                    <div className="flex justify-between items-end mb-4">
                                        <span className="text-xs font-bold uppercase tracking-widest opacity-60">Interacciones / Mes</span>
                                        <span className="text-2xl font-serif text-accent">{config.volume.toLocaleString()}</span>
                                    </div>
                                    <input 
                                        type="range" 
                                        min={100} 
                                        max={50000} 
                                        step={100}
                                        value={config.volume}
                                        onChange={(e) => onConfigChange({...config, volume: Number(e.target.value)})}
                                        className="w-full h-2 bg-black/10 dark:bg-white/10 rounded-full appearance-none cursor-pointer accent-accent"
                                    />
                                    <div className="mt-4 flex justify-between text-[9px] opacity-40 uppercase font-bold tracking-widest">
                                        <span>Startup (100)</span>
                                        <span>Enterprise (50k+)</span>
                                    </div>
                                </div>
                            </section>

                            {/* STEP 5: EXTRAS */}
                            <section>
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center text-accent font-bold text-xs">05</div>
                                    <h3 className="text-xl font-serif dark:text-white text-primary">Módulos Extra</h3>
                                </div>
                                <div className="space-y-3">
                                    {SIMULATOR_FEATURES.map(feature => (
                                        <div 
                                            key={feature.id}
                                            onClick={() => toggleFeature(feature.id)}
                                            className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all ${config.features.includes(feature.id) ? 'bg-accent/10 border-accent' : 'dark:bg-white/5 bg-white border-black/5 dark:border-white/5 hover:bg-black/5 dark:hover:bg-white/10'}`}
                                        >
                                            <div className="flex items-center gap-3">
                                                <div className={`w-5 h-5 rounded border flex items-center justify-center ${config.features.includes(feature.id) ? 'bg-accent border-accent text-bg-dark' : 'border-gray-500'}`}>
                                                    {config.features.includes(feature.id) && <CheckCircle2 className="w-3.5 h-3.5" />}
                                                </div>
                                                <div>
                                                    <div className="text-sm font-bold dark:text-white text-primary">{feature.label}</div>
                                                    <div className="text-xs opacity-60">{feature.description}</div>
                                                </div>
                                            </div>
                                            <div className="text-xs font-mono font-bold text-accent">
                                                {feature.price === 0 ? 'GRATIS' : `+${feature.price}€`}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </section>

                        </motion.div>
                    )}
                </AnimatePresence>

            </div>

        </div>

    </section>
  );
};

export default Simulator;
