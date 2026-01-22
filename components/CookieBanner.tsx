
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, X, Settings, Check } from 'lucide-react';

interface CookieBannerProps {
  onOpenPrivacy: () => void;
}

const CookieBanner: React.FC<CookieBannerProps> = ({ onOpenPrivacy }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [preferences, setPreferences] = useState({
    essential: true,
    analytics: true,
    personalization: false
  });

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent-v4');
    if (!consent) {
      const timer = setTimeout(() => setIsVisible(true), 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const saveConsent = (all = false) => {
    const finalPrefs = all ? { essential: true, analytics: true, personalization: true } : preferences;
    localStorage.setItem('cookie-consent-v4', JSON.stringify(finalPrefs));
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-md z-[9998] pointer-events-none"
          />
          
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-6 left-6 right-6 md:left-1/2 md:-translate-x-1/2 z-[9999] w-auto max-w-4xl"
          >
            <div className="glass p-8 md:p-10 rounded-[3rem] shadow-[0_30px_100px_rgba(0,0,0,0.5)] flex flex-col gap-8 overflow-hidden relative border border-accent/20">
              
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
                <div className="flex-1 space-y-4">
                  <div className="flex items-center gap-3 text-accent">
                    <ShieldCheck className="w-6 h-6" />
                    <span className="text-[11px] uppercase tracking-ultra font-black">Centro de Consentimiento</span>
                  </div>
                  <h3 className="text-xl font-serif dark:text-text-dark text-text-light">Privacidad por <span className="italic">Diseño</span>.</h3>
                  <p className="text-xs dark:text-text-dark/60 text-text-light/70 leading-relaxed font-medium">
                    Webprodev utiliza cookies para garantizar la excelencia técnica de tu visita. Según la normativa europea, tú tienes el control total de qué datos permites procesar.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 shrink-0">
                  <button 
                    onClick={() => setShowSettings(!showSettings)}
                    className="px-6 py-3 border border-black/10 dark:border-white/10 hover:border-accent text-secondary hover:text-accent rounded-full text-[10px] uppercase tracking-widest font-black transition-all flex items-center gap-2"
                  >
                    <Settings className="w-3 h-3" /> Configurar
                  </button>
                  <button 
                    onClick={() => saveConsent(true)}
                    className="px-10 py-4 dark:bg-accent bg-primary text-bg-light dark:text-bg-dark rounded-full text-[10px] uppercase tracking-ultra font-black transition-all hover:scale-[1.05] active:scale-[0.95] shadow-xl shadow-accent/20"
                  >
                    Aceptar Todas
                  </button>
                </div>
              </div>

              {showSettings && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-8 border-t border-black/5 dark:border-white/5"
                >
                  {[
                    { id: 'essential', label: 'Esenciales', desc: 'Sistema & Sesión', locked: true },
                    { id: 'analytics', label: 'Analíticas', desc: 'Rendimiento Anónimo', locked: false },
                    { id: 'personalization', label: 'IA Context', desc: 'Memoria de Simulador', locked: false },
                  ].map(item => (
                    <div 
                      key={item.id}
                      onClick={() => !item.locked && setPreferences(p => ({...p, [item.id]: !p[item.id as keyof typeof p]}))}
                      className={`p-6 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between h-32 ${
                        preferences[item.id as keyof typeof preferences] 
                          ? 'border-accent bg-accent/5' 
                          : 'border-black/10 dark:border-white/5 opacity-50'
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <span className="text-[10px] uppercase font-black tracking-widest">{item.label}</span>
                        {preferences[item.id as keyof typeof preferences] && <Check className="w-3 h-3 text-accent" />}
                      </div>
                      <span className="text-[9px] opacity-60 leading-tight">{item.desc}</span>
                    </div>
                  ))}
                  <button 
                    onClick={() => saveConsent(false)}
                    className="md:col-span-3 py-4 text-[10px] uppercase tracking-ultra font-black text-accent hover:underline mt-4"
                  >
                    Guardar Preferencias Seleccionadas
                  </button>
                </motion.div>
              )}

              <div className="flex justify-between items-center text-[9px] opacity-40 font-bold uppercase tracking-widest">
                <button onClick={onOpenPrivacy} className="hover:text-accent underline transition-colors">Ver Detalles Legales Completos</button>
                <span>GDPR Compliant 2026</span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CookieBanner;
