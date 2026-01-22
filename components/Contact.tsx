
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, CheckCircle2, Send, Sparkles, AlertCircle } from 'lucide-react';
import { ConfigState } from '../types';
import { db } from '../firebaseConfig';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

interface ContactProps {
  onOpenPrivacy: () => void;
  simulatorConfig?: ConfigState;
}

const Contact: React.FC<ContactProps> = ({ onOpenPrivacy, simulatorConfig }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    gdpr: false
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const value = e.target.type === 'checkbox' ? (e.target as HTMLInputElement).checked : e.target.value;
    setFormData(prev => ({ ...prev, [e.target.name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.gdpr) return;
    
    setStatus('submitting');
    setErrorMessage('');

    try {
      // Guardar Lead directamente en Firebase Firestore
      await addDoc(collection(db, 'leads'), {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        message: formData.message,
        status: 'new',
        source: 'web_form',
        createdAt: serverTimestamp(),
        // Si hay configuración de IA y supera el precio base, la adjuntamos
        simulatorConfig: (simulatorConfig && simulatorConfig.totalPrice && simulatorConfig.totalPrice > 79) ? simulatorConfig : null
      });

      // Éxito inmediato
      setFormData({ name: '', email: '', phone: '', message: '', gdpr: false });
      setStatus('success');

    } catch (error: any) {
      console.error("Firebase Error:", error);
      setErrorMessage("Error de conexión con la base de datos. Inténtalo de nuevo.");
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-48 px-6 dark:bg-bg-dark bg-bg-light text-center relative overflow-hidden">
      {/* Background Ambient */}
      <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[150px]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto">
        <div className="mb-24">
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-1.5 border border-accent/20 rounded-full text-accent text-[10px] font-bold uppercase tracking-ultra mb-10"
            >
                <Sparkles className="w-3 h-3" /> Membresía Digital Cerrada
            </motion.div>
            <h2 className="text-5xl md:text-8xl font-serif mb-10 tracking-tightest leading-none dark:text-text-dark text-text-light">
                ¿Construimos tu <br/> <span className="italic text-accent">Legado?</span>
            </h2>
            <p className="text-secondary dark:text-text-dark/80 text-text-light/80 text-lg max-w-2xl mx-auto leading-relaxed font-light">
                No necesitas saber de IA o infraestructuras. Solo cuéntame <span className="dark:text-text-dark text-text-light font-medium">tu visión</span> y yo diseñaré la arquitectura para materializarla.
            </p>
        </div>

        {/* Dynamic Container */}
        <motion.div 
            layout
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className={`glass rounded-[3rem] shadow-2xl relative overflow-hidden max-w-3xl mx-auto border border-black/5 dark:border-white/5 ${status === 'success' ? 'p-0 bg-accent' : 'p-8 md:p-20'}`}
        >
            <AnimatePresence mode="wait">
                {status === 'success' ? (
                    <SuccessAnimation onReset={() => setStatus('idle')} />
                ) : (
                    <motion.form 
                        key="form"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
                        className="space-y-12 text-left" 
                        onSubmit={handleSubmit}
                    >
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
                            <div className="space-y-3 group">
                                <label htmlFor="name" className="text-[10px] uppercase tracking-ultra dark:text-secondary/70 text-text-light/70 font-black group-focus-within:text-accent transition-colors">Tu Nombre</label>
                                <input 
                                    id="name"
                                    type="text" 
                                    name="name"
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full bg-transparent border-b border-black/10 dark:border-white/5 px-0 py-4 dark:text-text-dark text-text-light placeholder:text-secondary/40 focus:outline-none focus:border-accent transition-all font-serif text-xl" 
                                    placeholder="Nombre Completo"
                                />
                            </div>
                            <div className="space-y-3 group">
                                <label htmlFor="email" className="text-[10px] uppercase tracking-ultra dark:text-secondary/70 text-text-light/70 font-black group-focus-within:text-accent transition-colors">Email Corporativo</label>
                                <input 
                                    id="email"
                                    type="email" 
                                    name="email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full bg-transparent border-b border-black/10 dark:border-white/5 px-0 py-4 dark:text-text-dark text-text-light placeholder:text-secondary/40 focus:outline-none focus:border-accent transition-all font-serif text-xl" 
                                    placeholder="email@dominio.com"
                                />
                            </div>
                        </div>
                        
                        <div className="space-y-3 group">
                            <label htmlFor="phone" className="text-[10px] uppercase tracking-ultra dark:text-secondary/70 text-text-light/70 font-black group-focus-within:text-accent transition-colors">Teléfono</label>
                            <input 
                                id="phone"
                                type="tel" 
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                className="w-full bg-transparent border-b border-black/10 dark:border-white/5 px-0 py-4 dark:text-text-dark text-text-light placeholder:text-secondary/40 focus:outline-none focus:border-accent transition-all font-serif text-xl" 
                                placeholder="+34 000 000 000"
                            />
                        </div>

                        <div className="space-y-3 group">
                            <label htmlFor="message" className="text-[10px] uppercase tracking-ultra dark:text-secondary/70 text-text-light/70 font-black group-focus-within:text-accent transition-colors">El Reto</label>
                            <textarea 
                                id="message"
                                name="message"
                                required
                                rows={2} 
                                value={formData.message}
                                onChange={handleChange}
                                className="w-full bg-transparent border-b border-black/10 dark:border-white/5 px-0 py-4 dark:text-text-dark text-text-light placeholder:text-secondary/40 focus:outline-none focus:border-accent transition-all resize-none font-serif text-xl"
                                placeholder="Cuéntame brevemente qué buscas lograr..."
                            />
                        </div>

                        {/* Simulator Indicator Badge */}
                        {simulatorConfig && simulatorConfig.totalPrice && simulatorConfig.totalPrice > 79 && (
                             <div className="p-4 rounded-xl bg-accent/5 border border-accent/20 flex flex-col gap-2 animate-in fade-in slide-in-from-top-4 duration-700">
                                 <div className="flex items-center gap-3">
                                     <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                                     <span className="text-[10px] uppercase tracking-widest text-accent font-bold">Configuración IA Adjunta</span>
                                 </div>
                                 <p className="text-[10px] opacity-70 ml-5 font-mono">
                                    Se incluirá en el informe: {simulatorConfig.model.name} • {simulatorConfig.privacy === 'private' ? 'Privado' : 'Público'} • {simulatorConfig.totalPrice.toFixed(0)}€/mes
                                 </p>
                             </div>
                        )}

                        <div className="flex items-start gap-4 p-4 rounded-2xl dark:bg-white/5 bg-black/5 border border-accent/10">
                            <div className="relative flex items-center h-5">
                                <input
                                    id="gdpr"
                                    name="gdpr"
                                    type="checkbox"
                                    required
                                    checked={formData.gdpr}
                                    onChange={handleChange}
                                    className="w-5 h-5 dark:bg-bg-dark bg-white border-accent/30 rounded focus:ring-accent accent-accent cursor-pointer"
                                />
                            </div>
                            <label htmlFor="gdpr" className="text-[10px] leading-relaxed dark:text-text-dark/70 text-text-light/80 uppercase tracking-widest font-medium cursor-pointer select-none">
                                Acepto el <button type="button" onClick={onOpenPrivacy} className="text-accent underline hover:text-white transition-colors font-bold">Protocolo de Privacidad</button> de Webprodev (GDPR).
                            </label>
                        </div>

                        {status === 'error' && (
                            <div className="flex items-center gap-2 text-red-500 text-xs bg-red-500/10 p-3 rounded-lg border border-red-500/20">
                                <AlertCircle className="w-4 h-4" />
                                {errorMessage}
                            </div>
                        )}

                        <button 
                            disabled={status === 'submitting'}
                            className="w-full dark:bg-accent bg-primary dark:text-bg-dark text-bg-light font-black py-6 rounded-full hover:scale-[1.01] active:scale-[0.99] transition-all cursor-hover disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 group uppercase tracking-ultra text-[10px] mt-10 shadow-2xl shadow-accent/30"
                        >
                            {status === 'submitting' ? (
                                <Loader2 className="w-5 h-5 animate-spin" />
                            ) : (
                                <>
                                    Solicitar Auditoría Prioritaria
                                    <Send className="w-3 h-3 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                </>
                            )}
                        </button>
                    </motion.form>
                )}
            </AnimatePresence>
        </motion.div>

        <div className="mt-24 pt-12 border-t border-black/5 dark:border-white/5 flex flex-col md:flex-row items-center justify-center gap-12">
            <div className="text-center">
                <p className="text-[9px] dark:text-secondary/70 text-text-light/60 uppercase tracking-ultra mb-4 font-black">Línea Directa</p>
                <a href="https://wa.me/34674979752" target="_blank" aria-label="Contactar por WhatsApp" className="text-accent hover:text-accent-light dark:hover:text-white transition-colors text-lg font-serif italic border-b border-accent/20 pb-1">
                    +34 674 97 97 52
                </a>
            </div>
            <div className="text-center">
                <p className="text-[9px] dark:text-secondary/70 text-text-light/60 uppercase tracking-ultra mb-4 font-black">Email Estratégico</p>
                <a href="mailto:webprodev.eu@gmail.com" aria-label="Enviar Email" className="text-accent hover:text-accent-light dark:hover:text-white transition-colors text-lg font-serif italic border-b border-accent/20 pb-1">
                    webprodev.eu@gmail.com
                </a>
            </div>
        </div>
      </div>
    </section>
  );
};

// --- CINEMATIC SUCCESS ANIMATION COMPONENT ---
const SuccessAnimation: React.FC<{ onReset: () => void }> = ({ onReset }) => {
    return (
        <motion.div 
            className="w-full h-[600px] relative overflow-hidden flex flex-col items-center justify-center bg-gradient-to-br from-accent via-yellow-600 to-amber-700 text-bg-dark"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
        >
            {/* Ambient Particles */}
            {[...Array(20)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute bg-white/40 rounded-full"
                    initial={{ 
                        x: Math.random() * 800 - 400, 
                        y: Math.random() * 600 - 300, 
                        scale: 0 
                    }}
                    animate={{ 
                        y: -400, 
                        scale: [0, 1, 0],
                        opacity: [0, 0.8, 0]
                    }}
                    transition={{ 
                        duration: Math.random() * 2 + 2, 
                        delay: Math.random() * 0.5,
                        repeat: Infinity 
                    }}
                    style={{
                        width: Math.random() * 4 + 1,
                        height: Math.random() * 4 + 1,
                    }}
                />
            ))}

            {/* Central Burst */}
            <motion.div 
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: [0, 1.5, 1], opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="w-32 h-32 rounded-full bg-white/20 blur-xl absolute"
            />

            <motion.div 
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="relative z-10 flex flex-col items-center"
            >
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-8 shadow-[0_0_50px_rgba(255,255,255,0.5)]">
                    <CheckCircle2 className="w-10 h-10 text-accent" />
                </div>
                
                <h3 className="text-5xl font-serif mb-4 text-white drop-shadow-md">Recibido.</h3>
                <p className="text-white/80 text-lg max-w-md leading-relaxed font-light drop-shadow-sm px-8">
                    Tu configuración ha sido inyectada en nuestro sistema. Gerard analizará tu arquitectura y te contactará en breve.
                </p>

                <motion.button 
                    onClick={onReset}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="mt-10 px-8 py-3 bg-bg-dark/20 hover:bg-bg-dark/30 text-white rounded-full text-[10px] uppercase font-black tracking-widest backdrop-blur-md border border-white/20 transition-all"
                >
                    Nueva Solicitud
                </motion.button>
            </motion.div>
        </motion.div>
    );
};

export default Contact;
