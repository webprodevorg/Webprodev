
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, ArrowRight, AlertCircle, Loader2, Key } from 'lucide-react';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { auth, db } from '../firebaseConfig';
import { collection, query, where, getDocs, updateDoc, doc, setDoc, serverTimestamp, getDoc } from 'firebase/firestore';

interface ClientLoginProps {
  onLogin: () => void;
  onClose: () => void;
}

type AuthMode = 'login' | 'register';

const ClientLogin: React.FC<ClientLoginProps> = ({ onLogin, onClose }) => {
  const [mode, setMode] = useState<AuthMode>('login');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form States
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [token, setToken] = useState(''); 

  // Función Auxiliar: Reconstruir perfil de usuario (Para cuentas nuevas o reactivadas)
  const provisionUserProfile = async (uid: string, userEmail: string | null, tokenData: any, tokenId: string) => {
      // 1. Crear/Sobrescribir Perfil de Usuario en Firestore
      await setDoc(doc(db, 'users', uid), {
          uid: uid,
          email: userEmail,
          displayName: userEmail?.split('@')[0], // Nombre temporal
          companyName: tokenData.assignedCompany,
          plan: tokenData.assignedPlan,
          joinedAt: serverTimestamp(),
          status: 'active',
          projectPhase: 0, // Init Phase
          deliveryDate: 'Pendiente',
          // Guardar config del plan desde el token
          config: tokenData.planConfig || {}
      });

      // 2. Marcar Token como usado
      await updateDoc(doc(db, 'invitationTokens', tokenId), {
          isUsed: true,
          usedBy: userEmail,
          usedAt: serverTimestamp()
      });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (mode === 'register') {
        // --- PROCESO DE REGISTRO / REACTIVACIÓN ---
        
        // 1. Verificar Token en Firestore
        const tokensRef = collection(db, 'invitationTokens');
        const q = query(tokensRef, where('code', '==', token), where('isUsed', '==', false));
        const querySnapshot = await getDocs(q);

        if (querySnapshot.empty) {
            throw new Error('Token inválido o ya utilizado.');
        }

        const tokenDoc = querySnapshot.docs[0];
        const tokenData = tokenDoc.data();

        // 2. Intentar Crear usuario en Auth
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;
            
            // Actualizar nombre en Auth
            await updateProfile(user, { displayName: tokenData.assignedCompany });
            
            // Provisionar Firestore
            await provisionUserProfile(user.uid, user.email, tokenData, tokenDoc.id);
            onLogin();

        } catch (authError: any) {
            // MANEJO DE CUENTAS ZOMBIE (Borradas por Admin, Vivas en Auth)
            if (authError.code === 'auth/email-already-in-use') {
                // Intentamos Login Silencioso con la contraseña proveída
                try {
                    const userCredential = await signInWithEmailAndPassword(auth, email, password);
                    const user = userCredential.user;
                    
                    // Verificamos si realmente le falta el perfil en Firestore (Zombie)
                    const userProfileRef = doc(db, 'users', user.uid);
                    const userProfileSnap = await getDoc(userProfileRef);

                    if (!userProfileSnap.exists()) {
                         // ES UN ZOMBIE: Admin lo borró, pero Auth sigue vivo.
                         // RECONSTRUIMOS SU PERFIL con el nuevo Token.
                         await updateProfile(user, { displayName: tokenData.assignedCompany });
                         await provisionUserProfile(user.uid, user.email, tokenData, tokenDoc.id);
                         onLogin();
                    } else {
                        throw new Error('Esta cuenta ya existe y está activa. Por favor, ve a "Iniciar Sesión".');
                    }
                } catch (loginError: any) {
                    if (loginError.code === 'auth/wrong-password') {
                         throw new Error('Este email ya existe. Si fuiste borrado, introduce tu contraseña antigua para reactivar la cuenta.');
                    } else {
                         throw loginError; // Relanzar otros errores (o el de cuenta activa)
                    }
                }
            } else {
                throw authError; // Relanzar errores que no sean email-in-use
            }
        }

      } else {
        // --- PROCESO DE LOGIN NORMAL ---
        await signInWithEmailAndPassword(auth, email, password);
        onLogin();
      }
    } catch (err: any) {
        let msg = 'Error de autenticación.';
        
        // Manejo específico de errores
        if (err.code === 'auth/invalid-credential') msg = 'Credenciales incorrectas.';
        if (err.code === 'auth/user-not-found') msg = 'Usuario no registrado.';
        if (err.code === 'auth/wrong-password') msg = 'Contraseña incorrecta.';
        if (err.code === 'auth/email-already-in-use') msg = 'Este email ya está registrado.';
        if (err.code === 'auth/weak-password') msg = 'La contraseña debe tener al menos 6 caracteres.';
        if (err.message) msg = err.message;
        
        setError(msg);
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center p-6 bg-bg-dark/90 dark:bg-bg-dark/95 backdrop-blur-xl">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full max-w-[420px] relative"
      >
        <button 
            onClick={onClose}
            className="absolute -top-12 right-0 dark:text-white/40 text-black/40 hover:text-accent dark:hover:text-white transition-colors text-[10px] uppercase tracking-widest font-bold"
        >
            Cerrar
        </button>

        <div className="glass border border-accent/20 dark:border-accent/20 rounded-[2.5rem] p-10 shadow-[0_0_60px_rgba(201,169,110,0.15)] overflow-hidden relative dark:bg-black/40 bg-white/80">
            
            <div className="flex flex-col items-center mb-8 relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center text-accent mb-6 border border-accent/20 shadow-inner">
                    <AnimatePresence mode="wait">
                        {mode === 'login' ? (
                            <motion.div key="lock" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                                <Lock className="w-6 h-6" />
                            </motion.div>
                        ) : (
                            <motion.div key="key" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                                <Key className="w-6 h-6" />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
                <h2 className="text-2xl font-serif dark:text-white text-bg-dark mb-2 text-center">
                    {mode === 'login' ? 'Acceso Privado' : 'Validar Invitación'}
                </h2>
                <p className="dark:text-white/40 text-black/40 text-[10px] uppercase tracking-widest font-bold text-center">
                    {mode === 'login' ? 'Solo Miembros Autorizados' : 'Requiere Token de Acceso'}
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
                
                <AnimatePresence mode="popLayout">
                    {mode === 'register' && (
                        <motion.div
                            initial={{ opacity: 0, y: -20, height: 0 }}
                            animate={{ opacity: 1, y: 0, height: 'auto' }}
                            exit={{ opacity: 0, y: -20, height: 0 }}
                            className="space-y-2 overflow-hidden"
                        >
                            <label className="text-[9px] uppercase tracking-ultra font-black text-accent block ml-2">Token de Seguridad</label>
                            <input 
                                type="text" 
                                value={token}
                                onChange={(e) => { setToken(e.target.value); setError(null); }}
                                placeholder="XXXXXXXXXXXXXXXX"
                                className="w-full bg-black/5 dark:bg-black/40 border border-accent/30 rounded-xl px-5 py-3 dark:text-white text-bg-dark text-center font-mono tracking-widest focus:outline-none focus:border-accent transition-colors text-xs uppercase shadow-inner dark:placeholder:text-white/20 placeholder:text-black/30"
                                autoFocus
                            />
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="space-y-2">
                    <label className="text-[9px] uppercase tracking-ultra font-black dark:text-white/50 text-black/50 block ml-2">Email Corporativo</label>
                    <input 
                        type="email" 
                        required
                        value={email}
                        onChange={(e) => { setEmail(e.target.value); setError(null); }}
                        placeholder="ceo@empresa.com"
                        className="w-full bg-black/5 dark:bg-white/10 border border-black/10 dark:border-white/10 rounded-xl px-5 py-3 dark:text-white text-bg-dark text-sm focus:outline-none focus:border-accent transition-colors dark:placeholder:text-white/20 placeholder:text-black/30"
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-[9px] uppercase tracking-ultra font-black dark:text-white/50 text-black/50 block ml-2">
                        {mode === 'register' ? 'Definir Contraseña' : 'Contraseña'}
                    </label>
                    <input 
                        type="password" 
                        required
                        value={password}
                        onChange={(e) => { setPassword(e.target.value); setError(null); }}
                        placeholder="••••••••"
                        className="w-full bg-black/5 dark:bg-white/10 border border-black/10 dark:border-white/10 rounded-xl px-5 py-3 dark:text-white text-bg-dark text-sm focus:outline-none focus:border-accent transition-colors dark:placeholder:text-white/20 placeholder:text-black/30 tracking-widest"
                    />
                </div>

                {error && (
                    <motion.div 
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center gap-2 text-red-500 text-[10px] justify-center bg-red-500/10 p-2 rounded-lg border border-red-500/20 font-bold"
                    >
                        <AlertCircle className="w-3 h-3" />
                        <span>{error}</span>
                    </motion.div>
                )}

                <button 
                    disabled={loading}
                    className="w-full bg-accent text-bg-dark py-4 rounded-xl font-bold uppercase tracking-widest text-[10px] hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-4 shadow-lg shadow-accent/20"
                >
                    {loading ? (
                        <Loader2 className="w-4 h-4 animate-spin" /> 
                    ) : (
                        <>
                            {mode === 'login' ? 'Entrar al Club' : 'Validar y Acceder'} 
                            <ArrowRight className="w-3 h-3" />
                        </>
                    )}
                </button>
            </form>

            <div className="mt-8 pt-6 border-t border-black/5 dark:border-white/5 text-center">
                <button 
                    onClick={() => {
                        setMode(mode === 'login' ? 'register' : 'login');
                        setError(null);
                        setToken('');
                    }}
                    className="text-[10px] uppercase tracking-widest dark:text-white/40 text-black/40 hover:text-accent dark:hover:text-accent transition-colors flex items-center justify-center gap-2 mx-auto font-medium"
                >
                    {mode === 'login' ? (
                        <>¿Tienes un token? <span className="dark:text-white text-bg-dark underline decoration-accent/50">Activar Membresía</span></>
                    ) : (
                        <>¿Ya eres miembro? <span className="dark:text-white text-bg-dark underline decoration-accent/50">Iniciar Sesión</span></>
                    )}
                </button>
            </div>
            
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-accent/5 blur-[80px] -z-10 pointer-events-none" />
        </div>
      </motion.div>
    </div>
  );
};

export default ClientLogin;
