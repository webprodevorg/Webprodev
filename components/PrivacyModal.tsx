

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShieldCheck, Lock, EyeOff, Scale, UserCheck } from 'lucide-react';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PrivacyModal: React.FC<PrivacyModalProps> = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 md:p-10">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-bg-dark/90 backdrop-blur-2xl"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30 }}
            className="relative w-full max-w-5xl max-h-[90vh] overflow-hidden glass rounded-[2.5rem] border border-accent/20 flex flex-col shadow-[0_0_100px_rgba(201,169,110,0.1)]"
          >
            {/* Header */}
            <div className="p-8 md:p-12 border-b border-black/10 dark:border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center text-accent">
                    <ShieldCheck className="w-8 h-8" />
                </div>
                <div>
                  <h2 className="text-3xl font-serif dark:text-text-dark text-text-light">Cumplimiento Normativo Estricto</h2>
                  <p className="text-[10px] uppercase tracking-ultra font-bold text-accent">RGPD (UE) 2016/679 • LOPDGDD 3/2018 • LSSI-CE</p>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="w-14 h-14 rounded-full border border-black/10 dark:border-white/10 flex items-center justify-center hover:bg-accent hover:text-bg-dark transition-all cursor-hover"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Content Body */}
            <div className="flex-1 overflow-y-auto p-8 md:p-16 space-y-16 custom-scrollbar text-left">
              
              <section className="space-y-6">
                <div className="flex items-center gap-4 text-accent">
                  <UserCheck className="w-5 h-5" />
                  <h3 className="text-xs uppercase tracking-ultra font-black">1. Responsable del Tratamiento & DPO</h3>
                </div>
                <div className="p-8 rounded-3xl dark:bg-white/5 bg-black/5 border border-black/5 dark:border-white/5 space-y-4">
                    <p className="text-sm dark:text-text-dark text-text-light font-bold">Identidad Jurídica: Gerard Web Solutions (Webprodev)</p>
                    <p className="text-sm dark:text-text-dark/70 text-text-light/80 leading-relaxed">
                        Sede Operativa: Cardedeu, Barcelona (España). <br/>
                        Canal Protección de Datos: webprodev.eu@gmail.com <br/>
                        Base de Legitimación: Consentimiento explícito (Art. 6.1.a RGPD) y ejecución de contrato (Art. 6.1.b RGPD).
                    </p>
                </div>
              </section>

              <section className="space-y-6">
                <div className="flex items-center gap-4 text-accent">
                  <Lock className="w-5 h-5" />
                  <h3 className="text-xs uppercase tracking-ultra font-black">2. Finalidad, Minimización y Plazos</h3>
                </div>
                <p className="text-sm leading-relaxed dark:text-text-dark/70 text-text-light/80">
                  En cumplimiento del principio de minimización de datos, solo solicitamos la información estrictamente necesaria para la prestación del servicio. 
                  <br/><br/>
                  Los datos fiscales se conservarán durante 5 años (Art. 1964 Código Civil). Los datos de contacto y preferencias técnicas se conservarán mientras dure la relación comercial o hasta que usted solicite su supresión. No se realizan decisiones automatizadas con efectos jurídicos basadas en perfiles.
                </p>
              </section>

              <section className="space-y-6">
                <div className="flex items-center gap-4 text-accent">
                  <EyeOff className="w-5 h-5" />
                  <h3 className="text-xs uppercase tracking-ultra font-black">3. Política de Cookies Técnica</h3>
                </div>
                <p className="text-sm leading-relaxed dark:text-text-dark/70 text-text-light/80">
                  Esta plataforma utiliza tecnologías de almacenamiento local para garantizar la seguridad de la sesión.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="p-6 rounded-2xl border border-accent/10 bg-accent/5">
                        <h4 className="text-[10px] font-black uppercase mb-3">Estrictamente Necesarias</h4>
                        <p className="text-[11px] opacity-60">Gestión de sesión y seguridad anti-fraude (Tokens).</p>
                    </div>
                    <div className="p-6 rounded-2xl border border-black/10 dark:border-white/10">
                        <h4 className="text-[10px] font-black uppercase mb-3">Analíticas Anónimas</h4>
                        <p className="text-[11px] opacity-60">Google Analytics 4 (IP anonimizada).</p>
                    </div>
                    <div className="p-6 rounded-2xl border border-black/10 dark:border-white/10">
                        <h4 className="text-[10px] font-black uppercase mb-3">Persistencia UX</h4>
                        <p className="text-[11px] opacity-60">Estado del tutorial y preferencias de IA.</p>
                    </div>
                </div>
              </section>

              <section className="space-y-6">
                <div className="flex items-center gap-4 text-accent">
                  <Scale className="w-5 h-5" />
                  <h3 className="text-xs uppercase tracking-ultra font-black">4. Ejercicio de Derechos (ARCO+)</h3>
                </div>
                <p className="text-sm leading-relaxed dark:text-text-dark/70 text-text-light/80">
                  Usted puede ejercer en cualquier momento sus derechos de Acceso, Rectificación, Supresión, Oposición, Limitación del Tratamiento y Portabilidad escribiendo a nuestro email oficial. Tiene derecho a presentar una reclamación ante la AEPD si considera vulnerados sus derechos.
                </p>
              </section>
            </div>

            {/* Modal Footer */}
            <div className="p-10 border-t border-black/10 dark:border-white/5 dark:bg-black/40 bg-white/40 flex justify-between items-center">
              <span className="text-[9px] uppercase tracking-widest font-bold opacity-30">© 2026 Webprodev Legal Department</span>
              <button 
                onClick={onClose}
                className="px-8 py-3 dark:bg-text-dark bg-primary dark:text-bg-dark text-white rounded-full text-[10px] uppercase tracking-ultra font-black transition-all hover:scale-[1.05]"
              >He leído y acepto</button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default PrivacyModal;
