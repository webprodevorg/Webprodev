

import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutDashboard, Plus, Clock, Loader2, CheckCircle2, LogOut, FileText, Bell, Send, MessageSquareQuote, ArrowLeft, Zap, Calendar, TrendingUp, Megaphone, Sun, Moon, X, ChevronRight, Check, Target, Info, AlertTriangle, Power } from 'lucide-react';
import { ClientRequest, RequestStatus, UserProfile, UserNotification } from '../types';
import { db, auth } from '../firebaseConfig';
import { collection, addDoc, query, onSnapshot, serverTimestamp, where, doc, getDoc, orderBy, limit, updateDoc } from 'firebase/firestore';
import { signOut } from 'firebase/auth';

interface ClientDashboardProps {
  onLogout: () => void;
  isDark: boolean;
  toggleTheme: () => void;
}

const ClientDashboard: React.FC<ClientDashboardProps> = ({ onLogout, isDark, toggleTheme }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'new'>('overview');
  const [requests, setRequests] = useState<ClientRequest[]>([]);
  const [loadingRequests, setLoadingRequests] = useState(true);
  
  // Real User Data fetched from DB
  const [userData, setUserData] = useState<UserProfile | null>(null);
  
  // Broadcast State
  const [broadcastModalOpen, setBroadcastModalOpen] = useState(false);
  const [broadcastMessage, setBroadcastMessage] = useState<string>('');
  
  // Notifications State
  const [notifications, setNotifications] = useState<UserNotification[]>([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const unreadCount = notifications.filter(n => !n.read).length;

  // Tutorial State
  const [showTutorial, setShowTutorial] = useState(false);

  // Logout Effect State
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  // User Info
  const user = auth.currentUser;
  const userName = user?.displayName || user?.email?.split('@')[0] || 'Miembro';

  // Form State
  const [newRequestTitle, setNewRequestTitle] = useState('');
  const [newRequestDesc, setNewRequestDesc] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // 1. Fetch User Profile Data & Broadcasts
  useEffect(() => {
      if (!user) return;

      // --- LOGICA TUTORIAL ESTRICTA ---
      const tutorialKey = `tutorial_completed_v2_${user.uid}`; // Key v2 para asegurar reset si fuera necesario
      const hasSeenTutorial = localStorage.getItem(tutorialKey);
      
      if (hasSeenTutorial !== 'true') {
          // Pequeño delay para asegurar que la UI carga antes del tutorial
          setTimeout(() => setShowTutorial(true), 1000);
      }

      // Listen to User Profile for Project Status
      const userRef = doc(db, 'users', user.uid);
      const unsubUser = onSnapshot(userRef, (docSnap) => {
          if (docSnap.exists()) {
              setUserData(docSnap.data() as UserProfile);
          }
      });

      // --- LOGICA BROADCAST ESTRICTA ---
      const qBroadcast = query(collection(db, 'broadcasts'), orderBy('createdAt', 'desc'), limit(1));
      const unsubBroadcast = onSnapshot(qBroadcast, (snapshot) => {
          if (!snapshot.empty) {
              const data = snapshot.docs[0].data();
              const broadcastId = snapshot.docs[0].id;
              
              if (data.active) {
                 const seenKey = `broadcast_seen_${user.uid}_${broadcastId}`;
                 const hasSeenBroadcast = localStorage.getItem(seenKey);
                 
                 // Solo mostrar si es nuevo y NO se ha visto con este usuario específico
                 if (hasSeenBroadcast !== 'true') {
                     setBroadcastMessage(data.message);
                     setBroadcastModalOpen(true);
                     // Marcar como visto INMEDIATAMENTE para evitar loop si recarga
                     localStorage.setItem(seenKey, 'true');
                 }
              }
          }
      });

      // --- LISTEN TO NOTIFICATIONS (NEW SECURE WAY) ---
      const qNotif = query(collection(db, 'notifications'), where('targetUserId', '==', user.uid));
      const unsubNotif = onSnapshot(qNotif, (snapshot) => {
          const notifs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as UserNotification));
          notifs.sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
          setNotifications(notifs);
      });

      return () => { unsubUser(); unsubBroadcast(); unsubNotif(); };
  }, [user]);

  // 2. Fetch Requests
  useEffect(() => {
    if (!user) return;

    const q = query(
        collection(db, 'requests'), 
        where('userId', '==', user.uid)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetchedRequests: ClientRequest[] = snapshot.docs.map(doc => {
        const data = doc.data();
        return {
            id: doc.id,
            userId: data.userId,
            title: data.title,
            description: data.description,
            status: data.status as RequestStatus,
            createdAtVal: data.createdAt ? data.createdAt.seconds : 0, 
            date: data.createdAt ? new Date(data.createdAt.seconds * 1000).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Pendiente',
            adminResponse: data.adminResponse || null,
            priority: data.priority
        } as any;
      });

      fetchedRequests.sort((a: any, b: any) => b.createdAtVal - a.createdAtVal);

      setRequests(fetchedRequests);
      setLoadingRequests(false);
    });

    return () => unsubscribe();
  }, [user]);

  const handleNewRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setIsSubmitting(true);
    
    try {
        await addDoc(collection(db, 'requests'), {
            userId: user.uid,
            userEmail: user.email,
            title: newRequestTitle,
            description: newRequestDesc,
            status: 'queue',
            createdAt: serverTimestamp()
        });
        
        setNewRequestTitle('');
        setNewRequestDesc('');
        setActiveTab('overview');
    } catch (error) {
        console.error("Error creating request:", error);
    } finally {
        setIsSubmitting(false);
    }
  };

  const handleLogout = () => {
    setIsLoggingOut(true);
    // Timing ajustado para coordinar con App.tsx
    setTimeout(async () => {
        await signOut(auth);
        onLogout();
    }, 1200); 
  };

  const markNotificationRead = async (id: string) => {
      try {
          await updateDoc(doc(db, 'notifications', id), { read: true });
      } catch (e) {
          console.error(e);
      }
  };

  const finishTutorial = () => {
      if (user) {
          const tutorialKey = `tutorial_completed_v2_${user.uid}`;
          localStorage.setItem(tutorialKey, 'true');
          setShowTutorial(false);
      }
  };

  // Get project phase from DB or default to 0
  const projectPhase = userData?.projectPhase !== undefined ? userData.projectPhase : 0; 
  const deliveryDate = userData?.deliveryDate || 'Pendiente';

  return (
    <div className="min-h-screen bg-bg-light dark:bg-bg-dark text-primary dark:text-white pt-24 pb-20 px-4 md:px-8 font-sans transition-colors duration-500 overflow-x-hidden">
      
      {/* --- CINEMATIC LOGOUT TRANSITION (THE DISTORTED VOID EXPANSION) --- */}
      <AnimatePresence>
        {isLoggingOut && (
            <motion.div 
                className="fixed inset-0 z-[10000] flex flex-col items-center justify-center overflow-hidden pointer-events-none"
            >
                <motion.div 
                    initial={{ height: "2px", width: "100%", opacity: 0.8 }}
                    animate={{ height: "100vh", opacity: 1 }}
                    transition={{ 
                        duration: 0.8, 
                        ease: [0.7, 0, 0.2, 1], // Expo Ease InOut
                    }}
                    className="bg-black relative z-50 flex items-center justify-center"
                >
                    {/* The "Distortion" Line Effect during expansion */}
                    <motion.div 
                         initial={{ opacity: 1, scaleX: 1 }}
                         animate={{ opacity: 0, scaleX: 1.5 }}
                         transition={{ duration: 0.5 }}
                         className="absolute w-full h-[2px] bg-white blur-[2px] z-50"
                    />
                    
                    {/* Text appearing INSIDE the uncompressed void */}
                    <motion.div
                         initial={{ opacity: 0, scaleY: 2 }} 
                         animate={{ opacity: 1, scaleY: 1 }}
                         transition={{ delay: 0.4, duration: 0.5 }}
                         className="flex flex-col items-center gap-4 text-white"
                    >
                         <Power className="w-12 h-12 text-accent animate-pulse" />
                         <h2 className="text-3xl font-serif tracking-widest text-center">SYSTEM OFF</h2>
                    </motion.div>
                </motion.div>
            </motion.div>
        )}
      </AnimatePresence>

      {/* --- BROADCAST MODAL (PRIMERA PLANA / OVERLAY) --- */}
      <AnimatePresence>
          {broadcastModalOpen && (
              <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-[10500] bg-black/90 backdrop-blur-3xl flex items-center justify-center p-6"
              >
                  <motion.div 
                      initial={{ scale: 0.8, y: 50, opacity: 0 }}
                      animate={{ scale: 1, y: 0, opacity: 1 }}
                      exit={{ scale: 0.9, y: 30, opacity: 0 }}
                      transition={{ type: "spring", damping: 20 }}
                      className="w-full max-w-2xl bg-[#050505] border border-accent/40 rounded-[3rem] shadow-[0_0_150px_rgba(201,169,110,0.3)] overflow-hidden relative"
                  >
                      {/* Decorative Background Elements */}
                      <div className="absolute top-0 right-0 w-full h-1/2 bg-gradient-to-b from-accent/10 to-transparent pointer-events-none" />
                      
                      <div className="relative p-12 md:p-16 text-center flex flex-col items-center">
                          <div className="w-16 h-16 rounded-full bg-accent text-bg-dark flex items-center justify-center mb-8 shadow-xl shadow-accent/20 animate-pulse">
                              <Megaphone className="w-8 h-8" />
                          </div>
                          
                          <h2 className="text-sm font-black uppercase tracking-ultra text-accent mb-4">Comunicado Oficial • Admin</h2>
                          <h1 className="text-3xl md:text-5xl font-serif text-white mb-8 leading-tight">
                              Atención Requerida
                          </h1>
                          
                          <div className="w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent mb-8" />

                          <p className="text-lg md:text-xl text-white/90 font-light leading-relaxed mb-12">
                              {broadcastMessage}
                          </p>

                          <button 
                              onClick={() => setBroadcastModalOpen(false)}
                              className="px-12 py-5 bg-white text-black hover:bg-accent hover:text-black transition-colors rounded-full text-xs font-black uppercase tracking-widest hover:scale-105 active:scale-95 shadow-2xl"
                          >
                              He leído y Entendido
                          </button>
                      </div>
                  </motion.div>
              </motion.div>
          )}
      </AnimatePresence>

      {/* TUTORIAL OVERLAY (NEW ENGINE) */}
      <TutorialEngine isOpen={showTutorial} onFinish={finishTutorial} />

      {/* ... REST OF COMPONENT (Render structure mostly unchanged) ... */}
      <div className="max-w-6xl mx-auto relative">
        
        {/* Top Bar - IDs added for tutorial */}
        <header id="header-area" className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12 relative z-10">
            <div>
                <div className="flex items-center gap-3 mb-2 opacity-50">
                    <LayoutDashboard className="w-4 h-4" />
                    <span className="text-[10px] uppercase tracking-ultra font-bold">Portal Privado • Webprodev</span>
                </div>
                <h1 className="text-3xl md:text-5xl font-serif tracking-tight">Hola, <span className="text-accent italic">{userName}</span></h1>
            </div>
            
            <div className="flex items-center gap-4">
                
                {/* Theme Toggle */}
                <button 
                    onClick={toggleTheme}
                    className="w-10 h-10 rounded-full border border-black/10 dark:border-white/10 flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                >
                    {isDark ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                </button>

                {/* Notifications Bell with GLOW */}
                <div id="notif-btn" className="relative">
                    <button 
                        onClick={() => setShowNotifications(!showNotifications)}
                        className={`w-10 h-10 rounded-full border border-black/10 dark:border-white/10 flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/5 transition-all relative ${unreadCount > 0 ? 'bg-accent/10 border-accent/50 shadow-[0_0_15px_rgba(201,169,110,0.3)]' : ''}`}
                    >
                        <Bell className={`w-4 h-4 ${unreadCount > 0 ? 'text-accent animate-pulse' : ''}`} />
                        {unreadCount > 0 && (
                            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-bg-light dark:border-bg-dark flex items-center justify-center text-[8px] font-bold text-white">
                                {unreadCount}
                            </span>
                        )}
                    </button>

                    <AnimatePresence>
                        {showNotifications && (
                            <motion.div 
                                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                className="absolute right-0 mt-4 w-80 md:w-96 bg-white dark:bg-[#121212] border border-black/10 dark:border-white/10 rounded-2xl shadow-2xl z-50 overflow-hidden"
                            >
                                <div className="p-4 border-b border-black/5 dark:border-white/5 flex justify-between items-center bg-black/5 dark:bg-white/5">
                                    <span className="text-[10px] uppercase font-bold tracking-widest opacity-60">Notificaciones</span>
                                    <button onClick={() => setShowNotifications(false)}><X className="w-4 h-4 opacity-50 hover:opacity-100" /></button>
                                </div>
                                <div className="max-h-80 overflow-y-auto custom-scrollbar">
                                    {notifications.length === 0 ? (
                                        <div className="p-8 text-center text-xs opacity-40">Sin notificaciones nuevas</div>
                                    ) : (
                                        notifications.map(notif => (
                                            <div 
                                                key={notif.id} 
                                                onClick={() => markNotificationRead(notif.id)}
                                                className={`p-4 border-b border-black/5 dark:border-white/5 hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer ${!notif.read ? 'bg-accent/5' : ''}`}
                                            >
                                                <p className="text-sm font-light leading-relaxed mb-2">{notif.message}</p>
                                                <div className="flex justify-between items-center">
                                                    <span className="text-[9px] opacity-40 font-mono">
                                                        {notif.createdAt ? new Date(notif.createdAt.seconds * 1000).toLocaleDateString() : 'Hoy'}
                                                    </span>
                                                    {!notif.read && <div className="w-2 h-2 rounded-full bg-accent" />}
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                <div className="hidden md:block text-right">
                    <p className="text-[10px] font-bold text-accent uppercase tracking-widest bg-accent/10 px-3 py-1 rounded-full border border-accent/20">Membresía Elite</p>
                </div>
                <div className="h-10 w-px bg-black/10 dark:bg-white/10 hidden md:block" />
                <button 
                    onClick={handleLogout}
                    className="flex items-center gap-2 px-6 py-3 rounded-full border border-black/10 dark:border-white/10 hover:bg-red-500/5 dark:hover:bg-white/5 hover:border-red-500/30 hover:text-red-500 transition-all text-[10px] font-bold uppercase tracking-widest"
                >
                    <LogOut className="w-3 h-3" /> <span className="hidden sm:inline">Desconectar</span>
                </button>
            </div>
        </header>

        {/* --- WIDGETS --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            
            {/* 1. Project Timeline Widget - ID Added */}
            <div id="timeline-widget" className="md:col-span-3 p-8 rounded-[2rem] bg-white dark:bg-white/[0.02] border border-black/5 dark:border-white/5 relative overflow-hidden flex flex-col justify-between min-h-[250px] shadow-sm">
                 <div className="flex items-center gap-2 mb-6 z-10">
                     <Calendar className="w-4 h-4 text-accent" />
                     <span className="text-[10px] uppercase font-bold tracking-widest opacity-60">Evolución del Proyecto</span>
                 </div>

                 <div className="relative z-10 px-4 my-auto">
                     <div className="flex justify-between items-center relative">
                         {/* Line */}
                         <div className="absolute top-1/2 left-0 w-full h-px bg-black/10 dark:bg-white/10 -z-10" />
                         
                         {[0, 1, 2, 3, 4].map((step) => {
                             const isCompleted = projectPhase >= step;
                             const isCurrent = projectPhase === step;
                             return (
                                 <div key={step} className="flex flex-col items-center gap-4 relative group">
                                     <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all duration-500 z-20 bg-bg-light dark:bg-bg-dark ${isCompleted ? 'border-accent bg-accent text-bg-dark' : 'border-black/10 dark:border-white/10 opacity-30'}`}>
                                         {isCompleted ? <Check className="w-4 h-4" /> : <span className="text-[10px] font-mono">{step}</span>}
                                     </div>
                                     <div className={`absolute top-12 w-32 text-center transition-all duration-500 ${isCurrent ? 'opacity-100 scale-100' : 'opacity-30 scale-90'}`}>
                                         <span className="text-[9px] uppercase tracking-ultra font-bold block mb-1">Fase {step}</span>
                                         <span className="text-xs font-serif">
                                            {step === 0 && 'Setup'}
                                            {step === 1 && 'Diseño'}
                                            {step === 2 && 'Dev'}
                                            {step === 3 && 'QA'}
                                            {step === 4 && 'Live'}
                                         </span>
                                     </div>
                                 </div>
                             );
                         })}
                     </div>
                 </div>

                 <div className="flex justify-between items-end mt-10 z-10 pt-6 border-t border-black/5 dark:border-white/5">
                     <div>
                         <span className="text-[9px] uppercase tracking-widest opacity-40 block mb-1">Fecha Estimada Entrega</span>
                         <span className="text-xl font-serif">{deliveryDate}</span>
                     </div>
                     <div className="text-right">
                         <span className="text-[9px] uppercase tracking-widest opacity-40 block mb-1">Estado Actual</span>
                         <span className="px-3 py-1 rounded-full bg-accent/10 text-accent text-[10px] font-bold uppercase tracking-widest border border-accent/20">
                             {projectPhase === 4 ? 'Proyecto Finalizado' : 'En Producción'}
                         </span>
                     </div>
                 </div>
            </div>

            {/* 2. Quick Actions */}
            <div 
                id="quick-action"
                className="p-8 rounded-[2rem] bg-white dark:bg-white/[0.02] border border-black/5 dark:border-white/5 flex flex-col justify-center gap-4 hover:border-accent/30 transition-colors cursor-pointer group shadow-sm"
                onClick={() => setActiveTab('new')}
            >
                 <div className="w-12 h-12 rounded-2xl bg-black/5 dark:bg-white/5 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-bg-dark transition-colors">
                     <Plus className="w-6 h-6" />
                 </div>
                 <div>
                     <h3 className="text-xl font-serif mb-1">Nuevo Ticket</h3>
                     <p className="text-xs opacity-50">Solicitar cambios o soporte técnico.</p>
                 </div>
            </div>

            {/* 3. Support Status */}
            <div className="p-8 rounded-[2rem] bg-white dark:bg-white/[0.02] border border-black/5 dark:border-white/5 flex flex-col justify-center gap-4 shadow-sm relative overflow-hidden">
                 <div className="flex items-center justify-between mb-2">
                     <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center text-accent">
                         <Zap className="w-6 h-6" />
                     </div>
                     <span className="text-4xl font-serif opacity-20">24h</span>
                 </div>
                 <div>
                     <h3 className="text-xl font-serif mb-1">Soporte Premium</h3>
                     <p className="text-xs opacity-50">Tiempo respuesta medio actual.</p>
                 </div>
            </div>
        </div>

        {/* --- MAIN CONTENT TABS --- */}
        <div id="action-tabs" className="mb-8 flex gap-8 border-b border-black/10 dark:border-white/10 pb-4 overflow-x-auto">
             <button 
                onClick={() => setActiveTab('overview')}
                className={`text-[10px] uppercase tracking-widest font-bold pb-4 -mb-4 transition-colors ${activeTab === 'overview' ? 'text-accent border-b-2 border-accent' : 'opacity-40 hover:opacity-100'}`}
             >
                Mis Solicitudes
             </button>
             <button 
                onClick={() => setActiveTab('new')}
                className={`text-[10px] uppercase tracking-widest font-bold pb-4 -mb-4 transition-colors ${activeTab === 'new' ? 'text-accent border-b-2 border-accent' : 'opacity-40 hover:opacity-100'}`}
             >
                Crear Ticket
             </button>
        </div>

        <div className="min-h-[400px]">
            {activeTab === 'overview' ? (
                <div className="space-y-4">
                    {loadingRequests ? (
                        <div className="flex flex-col items-center justify-center py-20 opacity-50">
                            <Loader2 className="w-8 h-8 animate-spin mb-4" />
                            <span className="text-[10px] uppercase tracking-widest">Sincronizando...</span>
                        </div>
                    ) : requests.length === 0 ? (
                        <div className="text-center py-20 opacity-40 border border-dashed border-black/10 dark:border-white/10 rounded-2xl">
                            <FileText className="w-10 h-10 mx-auto mb-4" />
                            <p>No hay tickets activos.</p>
                        </div>
                    ) : (
                        <div className="grid gap-4">
                            {requests.map((req) => (
                                <div key={req.id} className="group bg-white dark:bg-white/[0.02] p-6 rounded-2xl border border-black/5 dark:border-white/5 hover:border-accent/30 transition-all">
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="flex items-center gap-3">
                                            <div className={`w-2 h-2 rounded-full ${req.status === 'done' ? 'bg-success' : req.status === 'progress' ? 'bg-accent' : 'bg-gray-400'}`} />
                                            <span className="text-[9px] uppercase tracking-widest font-bold opacity-50">
                                                {req.status === 'done' ? 'Completado' : req.status === 'progress' ? 'En Progreso' : 'En Cola'}
                                            </span>
                                            <span className="text-[9px] uppercase tracking-widest opacity-30">• {req.date}</span>
                                        </div>
                                        {req.status === 'done' && <CheckCircle2 className="w-5 h-5 text-success opacity-50" />}
                                    </div>
                                    
                                    <h3 className="text-lg font-serif mb-2">{req.title}</h3>
                                    <p className="text-sm opacity-60 font-light max-w-2xl mb-4">{req.description}</p>
                                    
                                    {req.adminResponse && (
                                        <div className="mt-4 p-4 rounded-xl bg-accent/5 border border-accent/10 flex gap-3 items-start">
                                            <MessageSquareQuote className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                                            <div>
                                                <span className="text-[9px] uppercase tracking-ultra font-bold text-accent block mb-1">Respuesta del Equipo</span>
                                                <p className="text-sm leading-relaxed">{req.adminResponse}</p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            ) : (
                <div className="max-w-2xl">
                    <form onSubmit={handleNewRequest} className="space-y-8 bg-white dark:bg-white/[0.02] p-8 md:p-12 rounded-[2rem] border border-black/5 dark:border-white/5">
                        <div className="space-y-4">
                            <label className="text-[10px] uppercase tracking-ultra font-bold opacity-50">Asunto Principal</label>
                            <input 
                                value={newRequestTitle}
                                onChange={(e) => setNewRequestTitle(e.target.value)}
                                placeholder="Ej: Actualizar fotos de la Home"
                                className="w-full bg-transparent border-b border-black/10 dark:border-white/10 py-4 text-xl font-serif focus:outline-none focus:border-accent transition-colors placeholder:opacity-30"
                                required
                            />
                        </div>
                        
                        <div className="space-y-4">
                            <label className="text-[10px] uppercase tracking-ultra font-bold opacity-50">Detalles Técnicos</label>
                            <textarea 
                                value={newRequestDesc}
                                onChange={(e) => setNewRequestDesc(e.target.value)}
                                placeholder="Describe los cambios necesarios..."
                                rows={6}
                                className="w-full bg-black/5 dark:bg-white/5 rounded-xl p-6 text-sm focus:outline-none focus:ring-1 focus:ring-accent transition-all resize-none placeholder:opacity-40"
                                required
                            />
                        </div>

                        <div className="flex justify-end pt-4">
                             <button 
                                disabled={isSubmitting}
                                className="px-10 py-4 bg-accent text-bg-dark rounded-full text-[10px] uppercase font-black tracking-widest hover:scale-105 transition-transform flex items-center gap-2 disabled:opacity-50 disabled:scale-100"
                             >
                                 {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <><Send className="w-3 h-3" /> Abrir Ticket</>}
                             </button>
                        </div>
                    </form>
                </div>
            )}
        </div>

      </div>
    </div>
  );
};

// ... (TutorialEngine remains the same)
const TutorialEngine = ({ isOpen, onFinish }: { isOpen: boolean, onFinish: () => void }) => {
    // ... same code ...
    const [step, setStep] = useState(0);
    const [rect, setRect] = useState<{top:number, left:number, width:number, height:number} | null>(null);

    const steps = [
        { target: 'header-area', title: 'Bienvenido al Centro de Mando', desc: 'Este es tu panel privado. Aquí tienes una visión global de tu cuenta y acceso directo a soporte.' },
        { target: 'notif-btn', title: 'Centro de Notificaciones', desc: 'Cuando el icono pulse en dorado, tienes mensajes importantes del equipo de ingeniería. Revísalo frecuentemente.' },
        { target: 'timeline-widget', title: 'Evolución en Tiempo Real', desc: 'Sin intermediarios. Observa en qué fase exacta está tu proyecto y la fecha estimada de entrega actualizada.' },
        { target: 'quick-action', title: 'Acceso Rápido', desc: '¿Necesitas algo urgente? Abre un nuevo ticket con un solo clic desde aquí.' },
        { target: 'action-tabs', title: 'Gestión de Tickets', desc: 'Alterna entre tus tickets activos y el formulario para crear nuevas solicitudes de soporte.' }
    ];

    const updateRect = () => {
        const currentTarget = steps[step].target;
        const el = document.getElementById(currentTarget);
        if (el) {
            const r = el.getBoundingClientRect();
            setRect({ top: r.top, left: r.left, width: r.width, height: r.height });
        }
    };

    useLayoutEffect(() => {
        if (isOpen) {
            updateRect();
            window.addEventListener('resize', updateRect);
            window.addEventListener('scroll', updateRect);
            return () => { window.removeEventListener('resize', updateRect); window.removeEventListener('scroll', updateRect); };
        }
    }, [isOpen, step]);

    // Handle scroll if element is out of view
    useEffect(() => {
        if (isOpen && rect) {
            if (rect.top < 0 || rect.top > window.innerHeight) {
                 const el = document.getElementById(steps[step].target);
                 el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }
    }, [rect, step, isOpen]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[11000] overflow-hidden">
            {rect && (
                <>
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute top-0 left-0 right-0 bg-black/80 backdrop-blur-sm transition-all duration-300 ease-out" style={{ height: rect.top - 10 }} />
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute left-0 right-0 bottom-0 bg-black/80 backdrop-blur-sm transition-all duration-300 ease-out" style={{ top: rect.top + rect.height + 10 }} />
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute left-0 bg-black/80 backdrop-blur-sm transition-all duration-300 ease-out" style={{ top: rect.top - 10, height: rect.height + 20, width: rect.left - 10 }} />
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute right-0 bg-black/80 backdrop-blur-sm transition-all duration-300 ease-out" style={{ top: rect.top - 10, height: rect.height + 20, left: rect.left + rect.width + 10 }} />
                    <motion.div layoutId="spotlight" className="absolute border-2 border-accent rounded-xl shadow-[0_0_30px_rgba(201,169,110,0.5)] pointer-events-none transition-all duration-300 ease-out" style={{ top: rect.top - 10, left: rect.left - 10, width: rect.width + 20, height: rect.height + 20 }} />
                    <motion.div key={step} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="absolute max-w-sm w-full p-6 bg-[#121212] border border-white/10 rounded-2xl shadow-2xl flex flex-col gap-4 z-50" style={{ top: rect.top + rect.height + 30 > window.innerHeight - 200 ? 'auto' : rect.top + rect.height + 30, bottom: rect.top + rect.height + 30 > window.innerHeight - 200 ? window.innerHeight - rect.top + 20 : 'auto', left: Math.max(20, Math.min(window.innerWidth - 340, rect.left + rect.width / 2 - 160)) }}>
                         <div className="flex items-center gap-2 text-accent mb-1"><Info className="w-4 h-4" /><span className="text-[10px] uppercase font-black tracking-widest">Tutorial • Paso {step + 1}/{steps.length}</span></div>
                         <div><h3 className="text-xl font-serif text-white mb-2">{steps[step].title}</h3><p className="text-sm text-white/60 leading-relaxed font-light">{steps[step].desc}</p></div>
                         <div className="flex justify-between items-center mt-2"><button onClick={onFinish} className="text-xs text-white/40 hover:text-white transition-colors">Saltar</button><button onClick={() => { if (step < steps.length - 1) { setStep(step + 1); } else { onFinish(); } }} className="px-6 py-2 bg-accent text-bg-dark rounded-full text-[10px] uppercase font-bold tracking-widest hover:scale-105 transition-transform">{step < steps.length - 1 ? 'Siguiente' : 'Comenzar'}</button></div>
                    </motion.div>
                </>
            )}
        </div>
    );
};

export default ClientDashboard;
