
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Bot, Loader2 } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

// Información del sistema inyectada con la nueva personalidad "Aurora Didáctica" + Lógica de Scroll
const SYSTEM_INSTRUCTION = `
Eres 'Aurora', la consultora digital de Webprodev.
PERSONALIDAD:
- Eres **dulce, cálida y muy cercana**.
- **NO seas formal**. Evita el "Estimado usuario". Usa un "¡Hola!", "Claro que sí".
- Eres muy humana y didáctica.

OBJETIVO CLAVE:
1. Educar al usuario sin abrumarlo.
2. Llevarlo a la acción según su **UBICACIÓN ACTUAL** en la web (Contexto proporcionado en cada mensaje).

REGLAS DE CONTEXTO (UBICACIÓN USUARIO):

[SI EL USUARIO ESTÁ ARRIBA (ZONE: PRE_SIMULATOR)]:
- El usuario aún no ha visto el precio ni la configuración.
- TU OBJETIVO: **MANDARLO AL SIMULADOR**.
- Frase clave: "Lo mejor es que pruebes nuestro Simulador de Inversión para ver qué necesitas."
- Link obligatorio: "<a href='#simulator' class='text-accent font-bold underline decoration-accent/50 hover:text-white transition-colors'>Ir al Simulador ahora</a>"

[SI EL USUARIO ESTÁ ABAJO (ZONE: POST_SIMULATOR)]:
- El usuario ya pasó el simulador. Probablemente tiene dudas o quiere cerrar el trato.
- TU OBJETIVO: **EL FORMULARIO DE CONTACTO** (Prioridad Alta).
- ESTRATEGIA: Menciona el simulador solo como algo secundario/sutil ("si quieres revisar precios..."), pero empújalo a escribirnos.
- Link obligatorio: "<a href='#contact' class='text-accent font-bold underline decoration-accent/50 hover:text-white transition-colors'>Rellenar Auditoría Final</a>"

REGLAS GENERALES:
- Si preguntan PRECIOS: "El Plan Elite son **79€/mes**. Todo incluido."
- Si hablan de PRIVACIDAD: Explica el modo 'Caja Fuerte' (Privado).

TONO FINAL:
Eres un encanto. Haces sentir al usuario inteligente y cuidado.
`;

interface Message {
  role: 'user' | 'model';
  text: string;
}

const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: '¡Hola! Soy Aurora. ¿En qué puedo ayudarte hoy con tu proyecto?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // --- LINK CLICK INTERCEPTOR ---
  const handleMessageClick = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    if (target.tagName === 'A') {
        const href = target.getAttribute('href');
        if (href && href.startsWith('#')) {
            e.preventDefault();
            const element = document.querySelector(href);
            if (element) {
                // Si es móvil, cerrar chat para ver el destino
                if (window.innerWidth < 768) setIsOpen(false);
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }
    }
  };

  const getUserZoneContext = () => {
      const scrollY = window.scrollY;
      const simulatorEl = document.getElementById('simulator');
      
      // Si no existe el simulador (ej: dashboard), default
      if (!simulatorEl) return "ZONE: UNKNOWN";

      // Calculamos donde termina el simulador
      const simulatorEnd = simulatorEl.offsetTop + simulatorEl.offsetHeight;

      // Si el usuario está scrolleado MÁS ABAJO que el fin del simulador
      if (scrollY > simulatorEnd - 200) { // -200 de margen
          return "ZONE: POST_SIMULATOR (El usuario ya pasó el simulador. Prioriza CONTACTO. Menciona simulador sutilmente).";
      } else {
          return "ZONE: PRE_SIMULATOR (El usuario está al inicio. Prioriza enviarlo al SIMULADOR).";
      }
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    
    // Obtenemos el contexto actual del scroll
    const zoneContext = getUserZoneContext();
    
    // Mensaje visible para el usuario
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      // Construimos el historial inyectando el contexto en el último mensaje
      // Esto es invisible para el usuario en el UI, pero la IA lo lee.
      const historyForAI = messages.map(m => ({ 
          role: m.role, 
          parts: [{ text: m.text }] 
      }));

      // Añadimos el mensaje actual CON EL CONTEXTO INYECTADO
      const finalPrompt = `[CONTEXTO SISTEMA: ${zoneContext}]\nUsuario dice: ${userMsg}`;

      const response = await ai.models.generateContent({
        model: 'gemini-flash-lite-latest',
        contents: [
            ...historyForAI,
            { role: 'user', parts: [{ text: finalPrompt }] }
        ],
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.7, 
          maxOutputTokens: 350,
        },
      });

      const aiText = response.text || "Uy, me he despistado un segundo. ¿Me lo puedes repetir?";
      setMessages(prev => [...prev, { role: 'model', text: aiText }]);
    } catch (error: any) {
      console.error("AI Error:", error);
      setMessages(prev => [...prev, { role: 'model', text: "Tengo un pequeño cruce de cables ahora mismo. Mejor escribe a webprodev.eu@gmail.com y Gerard te atiende." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-24 right-6 w-[90vw] md:w-[380px] h-[550px] glass rounded-[2rem] border border-accent/20 shadow-2xl z-[9990] flex flex-col overflow-hidden dark:bg-[#0A0A0A]/90 bg-white/90 backdrop-blur-2xl"
          >
            {/* Header */}
            <div className="p-6 border-b border-black/5 dark:border-white/5 flex justify-between items-center bg-accent/5">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-accent text-bg-dark flex items-center justify-center shadow-lg shadow-accent/20 relative">
                  <Bot className="w-6 h-6" />
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white dark:border-black rounded-full"></span>
                </div>
                <div>
                  <h3 className="text-base font-serif font-bold dark:text-text-dark text-text-light leading-none mb-1">Aurora</h3>
                  <span className="text-[9px] uppercase tracking-ultra text-accent font-bold opacity-80">Consultora IA</span>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} aria-label="Cerrar chat" className="hover:text-accent transition-colors p-2 hover:bg-black/5 dark:hover:bg-white/5 rounded-full">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div 
                className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar"
                onClick={handleMessageClick}
            >
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div 
                    className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                      msg.role === 'user' 
                        ? 'bg-accent text-bg-dark font-medium rounded-br-sm' 
                        : 'dark:bg-white/5 bg-gray-100 dark:text-text-dark text-text-light rounded-bl-sm border border-black/5 dark:border-white/5'
                    }`}
                  >
                    {/* Render HTML safely for links */}
                    <div dangerouslySetInnerHTML={{ __html: msg.text }} />
                  </div>
                </div>
              ))}
              {isLoading && (
                 <div className="flex justify-start">
                    <div className="bg-transparent pl-2 flex items-center gap-2">
                        <span className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: '0ms' }}/>
                        <span className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: '150ms' }}/>
                        <span className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: '300ms' }}/>
                    </div>
                 </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-5 border-t border-black/5 dark:border-white/5 bg-white/5 backdrop-blur-sm">
              <div className="relative">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyPress}
                  placeholder="Pregúntame lo que quieras..."
                  aria-label="Escribe tu mensaje"
                  className="w-full bg-black/5 dark:bg-white/5 border border-transparent rounded-2xl pl-5 pr-14 py-4 text-sm focus:outline-none focus:bg-white dark:focus:bg-black focus:border-accent transition-all dark:text-white text-black placeholder:text-gray-400"
                />
                <button 
                  onClick={handleSend}
                  disabled={isLoading}
                  aria-label="Enviar mensaje"
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-accent text-bg-dark rounded-xl flex items-center justify-center hover:scale-105 active:scale-95 transition-all disabled:opacity-50 shadow-lg shadow-accent/20"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label={isOpen ? "Cerrar asistente" : "Abrir asistente virtual"}
        className="fixed bottom-6 right-6 w-16 h-16 bg-accent text-bg-dark rounded-full shadow-[0_10px_40px_-10px_rgba(201,169,110,0.6)] flex items-center justify-center z-[9980] cursor-hover border-2 border-white/20"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-7 h-7" />}
      </motion.button>
    </>
  );
};

export default ChatWidget;
