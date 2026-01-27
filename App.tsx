
import React, { useState, useEffect, Suspense, lazy } from 'react';
import CustomCursor from './components/CustomCursor';
import DynamicBackground from './components/DynamicBackground';
import Hero from './components/Hero';
import PainPoints from './components/PainPoints';
import Showcase from './components/Showcase';
import Pricing from './components/Pricing';
import Process from './components/Process';
import Simulator from './components/Simulator';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ThemeToggle from './components/ThemeToggle';
import { Lock, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebaseConfig';
import { ConfigState } from './types';
import { AI_BRANDS } from './constants';

// --- LAZY LOADING PARA REDUCIR TBT Y LCP ---
// Solo cargamos los componentes críticos de inicio. El resto bajo demanda.
const CookieBanner = lazy(() => import('./components/CookieBanner'));
const PrivacyModal = lazy(() => import('./components/PrivacyModal'));
const ChatWidget = lazy(() => import('./components/ChatWidget'));
const ClientLogin = lazy(() => import('./components/ClientLogin'));
const ClientDashboard = lazy(() => import('./components/ClientDashboard'));
const AdminDashboard = lazy(() => import('./components/AdminDashboard'));

// Email del Super Admin
const ADMIN_EMAIL = 'webprodev.eu@gmail.com';

function App() {
  const [isDark, setIsDark] = useState(false); // Default false (Claro)
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  
  // Estados para el Portal
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isAuthChecking, setIsAuthChecking] = useState(true);

  // Estado para controlar la animación de "Encendido de TV" al salir
  const [justLoggedOut, setJustLoggedOut] = useState(false);

  // Estado Compartido del Simulador (para enviarlo por email)
  const [simulatorConfig, setSimulatorConfig] = useState<ConfigState>({
    useAI: true,
    isThinking: false,
    modality: 'texto',
    model: AI_BRANDS[0].models[0],
    privacy: 'public',
    volume: 1000,
    features: [],
    totalPrice: 79
  });

  // Theme Init
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const isDarkTheme = savedTheme === 'dark';
    
    setIsDark(isDarkTheme);
    if (isDarkTheme) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  // Session Persistence Listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setIsLoggedIn(true);
        if (user.email === ADMIN_EMAIL) {
            setIsAdmin(true);
        } else {
            setIsAdmin(false);
        }
      } else {
        setIsLoggedIn(false);
        setIsAdmin(false);
      }
      setIsAuthChecking(false);
    });

    return () => unsubscribe();
  }, []);

  const toggleTheme = () => {
    const newIsDark = !isDark;
    setIsDark(newIsDark);
    
    if (newIsDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const handleLogoutSequence = () => {
      setJustLoggedOut(true);
      setIsLoggedIn(false);
      setTimeout(() => {
          setJustLoggedOut(false);
      }, 2500);
  };

  if (isAuthChecking) {
    return (
        <div className="min-h-screen dark:bg-bg-dark bg-bg-light flex items-center justify-center">
            <Loader2 className="w-8 h-8 text-accent animate-spin" />
        </div>
    );
  }

  // --- DASHBOARDS (LAZY LOADED) ---
  if (isLoggedIn) {
    return (
      <main className="w-full min-h-screen transition-colors duration-1000 dark:bg-bg-dark bg-bg-light dark:text-white text-primary selection:bg-accent/20 selection:text-accent">
        <DynamicBackground />
        <CustomCursor />
        <Suspense fallback={<div className="flex h-screen items-center justify-center"><Loader2 className="animate-spin w-8 h-8 text-accent"/></div>}>
          {isAdmin ? (
              <AdminDashboard 
                  onLogout={handleLogoutSequence} 
                  isDark={isDark}
                  toggleTheme={toggleTheme}
              />
          ) : (
              <ClientDashboard 
                  onLogout={handleLogoutSequence} 
                  isDark={isDark}
                  toggleTheme={toggleTheme}
              />
          )}
        </Suspense>
      </main>
    );
  }

  return (
    <main className={`w-full min-h-screen transition-colors duration-1000 selection:bg-accent/20 selection:text-accent ${isDark ? 'bg-bg-dark text-text-dark' : 'bg-bg-light text-text-light'}`}>
      
      {/* --- TV TURN ON EFFECT (REVERSE VOID) --- */}
      <AnimatePresence>
        {justLoggedOut && (
            <motion.div 
                className="fixed inset-0 z-[10000] pointer-events-none flex items-center justify-center"
            >
                <motion.div 
                    initial={{ scaleY: 1 }}
                    animate={{ scaleY: 0 }}
                    transition={{ duration: 0.8, delay: 0.5, ease: [0.7, 0, 0.2, 1] }}
                    className="absolute inset-0 bg-black z-50 origin-center"
                />
                <motion.div 
                    initial={{ scaleX: 0, height: "2px", opacity: 0 }}
                    animate={{ 
                        scaleX: [0, 1, 1], 
                        height: ["2px", "2px", "0px"],
                        opacity: [0, 1, 0]
                    }}
                    transition={{ duration: 0.8, times: [0, 0.3, 1], ease: "circOut" }}
                    className="w-full bg-white z-[60] shadow-[0_0_50px_rgba(255,255,255,1)]"
                />
            </motion.div>
        )}
      </AnimatePresence>

      <DynamicBackground />
      
      {/* Lazy Loaded Heavy Components */}
      <Suspense fallback={null}>
        <CookieBanner onOpenPrivacy={() => setIsPrivacyOpen(true)} />
        <PrivacyModal isOpen={isPrivacyOpen} onClose={() => setIsPrivacyOpen(false)} />
        <ChatWidget />
        
        <AnimatePresence>
          {isLoginOpen && (
              <ClientLogin 
                  onLogin={() => {
                      setIsLoginOpen(false);
                  }} 
                  onClose={() => setIsLoginOpen(false)} 
              />
          )}
        </AnimatePresence>
      </Suspense>
      
      <ThemeToggle isDark={isDark} toggle={toggleTheme} />
      
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsLoginOpen(true)}
        className="fixed top-8 right-24 z-[1000] p-4 rounded-full glass border border-accent/20 dark:border-white/10 hover:border-accent transition-all group cursor-hover text-accent"
        aria-label="Acceso Club Privado"
      >
        <Lock className="w-6 h-6 opacity-70 group-hover:opacity-100" />
      </motion.button>

      <CustomCursor />

      <div className="relative z-10">
        <Hero />
        <div className="max-w-[1440px] mx-auto">
            <PainPoints />
            <Showcase />
            <Pricing />
            <Process />
            <Simulator 
              config={simulatorConfig} 
              onConfigChange={setSimulatorConfig} 
            />
            <FAQ />
            <Contact 
              onOpenPrivacy={() => setIsPrivacyOpen(true)} 
              simulatorConfig={simulatorConfig}
            />
        </div>
        <Footer 
            onOpenPrivacy={() => setIsPrivacyOpen(true)} 
            onOpenClientLogin={() => setIsLoginOpen(true)}
        />
      </div>
    </main>
  );
}

export default App;
