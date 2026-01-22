
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutDashboard, Users, Ticket, BarChart3, LogOut, Loader2, Plus, Trash2, CheckCircle, Clock, Save, Search, Sun, Moon, ArrowLeft, MoreHorizontal, Ban, CheckCircle2, Calculator, Cpu, Zap, Box, AlertTriangle, X, Megaphone, TrendingUp, TrendingDown, Activity, Calendar, Bell, Send, Lock, Magnet, Mail, Smartphone, Eye, Pencil, User, Building } from 'lucide-react';
import { db, auth } from '../firebaseConfig';
import { collection, addDoc, query, onSnapshot, serverTimestamp, doc, updateDoc, deleteDoc, writeBatch, where, getDocs, orderBy } from 'firebase/firestore';
import { signOut } from 'firebase/auth';
import { UserProfile, InvitationToken, ClientRequest, RequestStatus, Lead } from '../types';
import { AI_BRANDS, SIMULATOR_FEATURES } from '../constants';

interface AdminDashboardProps {
  onLogout: () => void;
  isDark: boolean;
  toggleTheme: () => void;
}

// Interfaz local para Broadcast
interface BroadcastMsg {
    id: string;
    message: string;
    active: boolean;
    createdAt: any;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onLogout, isDark, toggleTheme }) => {
  const [activeTab, setActiveTab] = useState<'leads' | 'clients' | 'tokens' | 'metrics' | 'broadcast'>('leads');
  const [selectedClientId, setSelectedClientId] = useState<string | null>(null);
  
  // Data States
  const [requests, setRequests] = useState<ClientRequest[]>([]);
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [tokens, setTokens] = useState<InvitationToken[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);

  // --- Realtime Listeners ---
  useEffect(() => {
    // 1. Requests
    const qRequests = query(collection(db, 'requests'));
    const unsubRequests = onSnapshot(qRequests, (snapshot) => {
      const data = snapshot.docs.map(doc => {
          const d = doc.data();
          return { id: doc.id, ...d, _ts: d.createdAt?.seconds || 0 } as ClientRequest & { _ts: number };
      });
      data.sort((a, b) => b._ts - a._ts);
      setRequests(data);
    });

    // 2. Users
    const qUsers = query(collection(db, 'users'));
    const unsubUsers = onSnapshot(qUsers, (snapshot) => {
      const data = snapshot.docs.map(doc => {
          const d = doc.data();
          return { 
              uid: doc.id, 
              ...d, 
              projectPhase: d.projectPhase || 0,
              deliveryDate: d.deliveryDate || 'Pendiente',
              _ts: d.joinedAt?.seconds || 0 
          } as UserProfile & { _ts: number, projectPhase: number, deliveryDate: string };
      });
      data.sort((a, b) => b._ts - a._ts);
      setUsers(data);
    });

    // 3. Tokens
    const qTokens = query(collection(db, 'invitationTokens'));
    const unsubTokens = onSnapshot(qTokens, (snapshot) => {
      const data = snapshot.docs.map(doc => {
          const d = doc.data();
          return { id: doc.id, ...d, _ts: d.createdAt?.seconds || 0 } as InvitationToken & { _ts: number };
      });
      data.sort((a, b) => b._ts - a._ts);
      setTokens(data);
    });

    // 4. Leads (NUEVO)
    const qLeads = query(collection(db, 'leads'));
    const unsubLeads = onSnapshot(qLeads, (snapshot) => {
      const data = snapshot.docs.map(doc => {
          const d = doc.data();
          return { id: doc.id, ...d, _ts: d.createdAt?.seconds || 0 } as Lead & { _ts: number };
      });
      data.sort((a, b) => b._ts - a._ts);
      setLeads(data);
      setLoading(false);
    });

    return () => { unsubRequests(); unsubUsers(); unsubTokens(); unsubLeads(); };
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    onLogout();
  };

  const selectedUser = users.find(u => u.uid === selectedClientId);

  // Safety check: Deselect client if user no longer exists in list (e.g. deleted)
  useEffect(() => {
    if (!loading && selectedClientId && !selectedUser) {
        setSelectedClientId(null);
    }
  }, [loading, selectedClientId, selectedUser]);

  return (
    <div className="min-h-screen pt-24 pb-12 px-6 md:px-12 font-sans transition-colors duration-500">
      
      {/* Header Premium */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 border-b dark:border-white/5 border-black/5 pb-8 gap-6">
        <div>
            <div className="flex items-center gap-3 mb-2">
                <div className="px-2 py-0.5 bg-accent/20 border border-accent/50 rounded text-[9px] font-black text-accent uppercase tracking-widest">
                    Admin OS v3.0
                </div>
                <span className="text-[10px] uppercase tracking-ultra opacity-40 font-bold dark:text-white text-primary">Webprodev</span>
            </div>
            <h1 className="text-4xl font-serif dark:text-white text-primary">
                {selectedClientId && selectedUser ? (
                    <span className="flex items-center gap-3">
                        <span className="opacity-40">{selectedUser.companyName}</span>
                        <span className="text-accent">/ Workspace</span>
                    </span>
                ) : (
                    "Centro de Comando"
                )}
            </h1>
        </div>
        
        <div className="flex items-center gap-4">
            <button 
                onClick={toggleTheme}
                className="w-10 h-10 rounded-full border dark:border-white/10 border-black/10 flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/5 transition-colors dark:text-white text-primary"
            >
                {isDark ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>

            <div className="h-8 w-px dark:bg-white/10 bg-black/10 mx-2" />

            <button 
                onClick={handleLogout}
                className="flex items-center gap-2 px-6 py-3 rounded-full border dark:border-white/10 border-black/10 hover:bg-red-500/10 hover:border-red-500/50 hover:text-red-500 transition-all text-[10px] font-bold uppercase tracking-widest dark:text-white text-primary"
            >
                <LogOut className="w-3 h-3" /> Salir
            </button>
        </div>
      </header>

      {/* Navigation (Only show if no client selected) */}
      {!selectedClientId && (
          <nav className="flex gap-4 mb-12 overflow-x-auto pb-4 custom-scrollbar">
            {[
                { id: 'leads', label: 'Pipeline & Ventas', icon: Magnet },
                { id: 'clients', label: 'Clientes & Kanban', icon: Users },
                { id: 'tokens', label: 'Generar Accesos', icon: Ticket },
                { id: 'metrics', label: 'Finanzas & Métricas', icon: BarChart3 },
                { id: 'broadcast', label: 'Notificaciones Globales', icon: Megaphone },
            ].map((tab) => (
                <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center gap-3 px-6 py-4 rounded-xl border transition-all whitespace-nowrap group ${
                        activeTab === tab.id 
                        ? 'dark:bg-white bg-primary dark:text-primary text-white border-transparent shadow-xl font-bold' 
                        : 'dark:bg-white/5 bg-white border-black/5 dark:border-white/5 dark:text-white/60 text-primary/60 hover:border-accent/50'
                    }`}
                >
                    <tab.icon className={`w-4 h-4 ${activeTab === tab.id ? 'text-accent' : 'opacity-50 group-hover:text-accent'}`} />
                    <span className="text-xs uppercase tracking-widest">{tab.label}</span>
                </button>
            ))}
          </nav>
      )}

      {/* Main View Area */}
      <div className="relative min-h-[600px] grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3">
            {loading ? (
                <div className="absolute inset-0 flex items-center justify-center">
                    <Loader2 className="w-10 h-10 text-accent animate-spin" />
                </div>
            ) : (
                <AnimatePresence mode="wait">
                    {selectedClientId && selectedUser ? (
                        <ClientDetailView 
                            user={selectedUser} 
                            requests={requests.filter(r => r.userId === selectedClientId)}
                            onBack={() => setSelectedClientId(null)}
                        />
                    ) : (
                        <>
                            {activeTab === 'leads' && <LeadsView leads={leads} />}
                            {activeTab === 'clients' && (
                                <ClientsGridView 
                                    users={users} 
                                    requests={requests}
                                    onSelectClient={setSelectedClientId} 
                                />
                            )}
                            {activeTab === 'tokens' && <TokensView tokens={tokens} />}
                            {activeTab === 'metrics' && <MetricsView users={users} requests={requests} />}
                            {activeTab === 'broadcast' && <BroadcastView />}
                        </>
                    )}
                </AnimatePresence>
            )}
        </div>

        {/* --- ACTIVITY SIDEBAR (RIGHT) --- */}
        {!selectedClientId && (
             <div className="lg:col-span-1 border-l dark:border-white/5 border-black/5 pl-8 hidden lg:block">
                 <h3 className="text-[10px] uppercase tracking-ultra font-black opacity-40 mb-6 dark:text-white text-primary">Live Activity Feed</h3>
                 <div className="space-y-6">
                     {leads.slice(0, 3).map(lead => (
                        <div key={lead.id} className="relative pl-6 border-l dark:border-white/10 border-black/10">
                             <div className="absolute -left-1 top-1 w-2 h-2 rounded-full bg-accent animate-pulse" />
                             <p className="text-xs font-serif dark:text-white text-primary mb-1">Nuevo Lead: {lead.name}</p>
                             <div className="flex items-center justify-between text-[9px] opacity-50 dark:text-white text-primary">
                                 <span>{lead.email}</span>
                             </div>
                        </div>
                     ))}
                     {requests.slice(0, 3).map(req => (
                         <div key={req.id} className="relative pl-6 border-l dark:border-white/10 border-black/10">
                             <div className="absolute -left-1 top-1 w-2 h-2 rounded-full bg-blue-500" />
                             <p className="text-xs font-serif dark:text-white text-primary mb-1">{req.title}</p>
                             <div className="flex items-center justify-between text-[9px] opacity-50 dark:text-white text-primary">
                                 <span>{req.userEmail?.split('@')[0]}</span>
                                 <span>{req.date}</span>
                             </div>
                         </div>
                     ))}
                 </div>
             </div>
        )}
      </div>

    </div>
  );
};

// --- SUBVIEWS ---

const BroadcastView = () => {
    const [msg, setMsg] = useState('');
    const [isSent, setIsSent] = useState(false);
    const [isSending, setIsSending] = useState(false);
    const [activeBroadcasts, setActiveBroadcasts] = useState<BroadcastMsg[]>([]);

    useEffect(() => {
        const q = query(collection(db, 'broadcasts'), orderBy('createdAt', 'desc'));
        const unsub = onSnapshot(q, (snapshot) => {
            const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as BroadcastMsg));
            setActiveBroadcasts(data);
        });
        return () => unsub();
    }, []);

    const handleSend = async () => {
        if (!msg.trim()) return;
        setIsSending(true);
        try {
            await addDoc(collection(db, 'broadcasts'), {
                message: msg,
                createdAt: serverTimestamp(),
                active: true
            });
            setIsSent(true);
            setTimeout(() => setIsSent(false), 3000);
            setMsg('');
        } catch (e) {
            console.error("Error sending broadcast", e);
        } finally {
            setIsSending(false);
        }
    };

    const deleteBroadcast = async (id: string) => {
        // Fallback robusto si confirm falla (aunque raro)
        if(window.confirm ? window.confirm("¿Eliminar este mensaje global?") : true) {
            try {
                await deleteDoc(doc(db, 'broadcasts', id));
            } catch (e: any) {
                alert("ERROR DE PERMISOS:\n" + e.message);
            }
        }
    }

    return (
        <div className="max-w-xl mx-auto space-y-8">
            <div className="p-8 rounded-[2rem] bg-accent/10 border border-accent/20">
                <div className="flex items-center gap-3 mb-4 text-accent">
                    <Megaphone className="w-6 h-6" />
                    <h3 className="text-xl font-serif">Anuncio Global (Primera Plana)</h3>
                </div>
                <p className="text-sm dark:text-white/60 text-primary/60 mb-6">
                    Este mensaje aparecerá como un <b>MODAL BLOQUEANTE</b> en la primera pantalla de TODOS los clientes al iniciar sesión, obligando su lectura.
                </p>
                <textarea 
                    value={msg}
                    onChange={e => setMsg(e.target.value)}
                    placeholder="Ej: Mantenimiento Crítico en 10 minutos. Guarden su trabajo..."
                    rows={4}
                    className="w-full bg-bg-dark border border-white/10 rounded-xl p-4 text-white text-sm focus:border-accent outline-none resize-none"
                />
                <button 
                    onClick={handleSend}
                    disabled={!msg.trim() || isSending}
                    className="mt-4 w-full py-3 bg-accent text-bg-dark font-bold uppercase tracking-widest text-[10px] rounded-xl hover:bg-white transition-colors flex justify-center items-center gap-2"
                >
                    {isSending ? <Loader2 className="w-4 h-4 animate-spin" /> : isSent ? 'Desplegado en Red' : 'Publicar Alerta Máxima'}
                </button>
            </div>

            <div className="space-y-4">
                <h4 className="text-[10px] uppercase font-bold tracking-widest opacity-50 ml-2 dark:text-white text-primary">Historial de Alertas</h4>
                {activeBroadcasts.length === 0 ? (
                    <p className="text-xs opacity-40 text-center py-4">No hay alertas activas.</p>
                ) : (
                    activeBroadcasts.map(b => (
                        <div key={b.id} className="flex justify-between items-center p-4 rounded-xl border border-black/5 dark:border-white/5 bg-white/5 group hover:border-red-500/30 transition-colors">
                            <div className="flex-1 mr-4 overflow-hidden">
                                <p className="text-xs opacity-80 truncate dark:text-white text-primary">{b.message}</p>
                                <p className="text-[9px] opacity-40 mt-1 font-mono">ID: {b.id}</p>
                            </div>
                            <button 
                                onClick={() => deleteBroadcast(b.id)} 
                                className="text-red-500 hover:bg-red-500/10 p-2 rounded-lg transition-colors flex items-center gap-2"
                                title="Borrar Notificación Global"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

const MetricsView = ({ users, requests }: { users: UserProfile[], requests: ClientRequest[] }) => {
    const mrr = users.reduce((acc, user) => acc + (user.monthlyFee || (user.plan === 'Elite Standard' ? 79 : 79)), 0);
    const totalCost = users.reduce((acc, user) => acc + (user.config?.estimatedCost || 20), 0);
    const profit = mrr - totalCost;
    const marginPercent = mrr > 0 ? (profit / mrr) * 100 : 0;
    const activeClients = users.filter(u => u.status === 'active').length;
    const pendingRequests = requests.filter(r => r.status === 'queue').length;
  
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-8 rounded-[2.5rem] bg-accent text-bg-dark shadow-xl relative overflow-hidden group">
              <div className="absolute right-0 top-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 transition-transform group-hover:scale-150" />
              <div className="flex items-center gap-2 mb-4 opacity-60 relative z-10">
                  <TrendingUp className="w-4 h-4" />
                  <h3 className="text-[10px] uppercase tracking-ultra font-black">MRR (Ingresos)</h3>
              </div>
              <div className="text-5xl font-serif tracking-tight relative z-10">{mrr.toLocaleString()}€</div>
              <p className="text-xs mt-2 font-bold opacity-60 relative z-10">Recurrente Mensual</p>
          </div>
  
          <div className="p-8 rounded-[2.5rem] dark:bg-white/5 bg-white border dark:border-white/10 border-black/10 relative overflow-hidden">
               <div className="flex justify-between items-start mb-4">
                  <h3 className="text-[10px] uppercase tracking-ultra font-black opacity-60 dark:text-white text-primary">Beneficio Neto</h3>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${marginPercent > 50 ? 'bg-success/20 text-success' : 'bg-orange-500/20 text-orange-500'}`}>
                      {marginPercent.toFixed(0)}% Margen
                  </span>
               </div>
               <div className="text-5xl font-serif tracking-tight text-success">{profit.toLocaleString()}€</div>
               <p className="text-xs mt-2 font-bold opacity-40 dark:text-white text-primary">Después de Costes IA</p>
          </div>
          
          <div className="p-8 rounded-[2.5rem] dark:bg-white/5 bg-white border dark:border-white/10 border-black/10">
              <h3 className="text-[10px] uppercase tracking-ultra font-black mb-4 opacity-60 dark:text-white text-primary">Cartera Activa</h3>
              <div className="text-5xl font-serif tracking-tight dark:text-white text-primary">{activeClients}</div>
              <p className="text-xs mt-2 font-bold opacity-60 dark:text-white text-primary">Empresas Elite</p>
          </div>
  
          <div className="p-8 rounded-[2.5rem] dark:bg-white/5 bg-white border dark:border-white/10 border-black/10">
              <div className="flex items-center gap-2 mb-4 opacity-60">
                   <Activity className="w-4 h-4" />
                   <h3 className="text-[10px] uppercase tracking-ultra font-black">Carga Trabajo</h3>
              </div>
              <div className="text-5xl font-serif tracking-tight dark:text-white text-primary">{pendingRequests}</div>
              <p className="text-xs mt-2 font-bold opacity-60 text-orange-400">Tickets en Cola</p>
          </div>
      </div>
    );
};

const ClientsGridView = ({ users, requests, onSelectClient }: { users: UserProfile[], requests: ClientRequest[], onSelectClient: (id: string) => void }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {users.map(user => {
                const pendingCount = requests.filter(r => r.userId === user.uid && r.status !== 'done').length;
                return (
                    <div 
                        key={user.uid}
                        onClick={() => onSelectClient(user.uid)}
                        className="group dark:bg-white/[0.02] bg-white p-8 rounded-[2rem] border dark:border-white/5 border-black/5 hover:border-accent hover:shadow-2xl transition-all cursor-pointer relative overflow-hidden"
                    >
                        <div className="flex justify-between items-start mb-8">
                            <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent text-lg font-serif">
                                {user.companyName.charAt(0)}
                            </div>
                            <span className={`px-3 py-1 rounded-full text-[9px] uppercase font-bold border ${user.status === 'suspended' ? 'text-red-500 border-red-500/20' : 'text-success border-success/20'}`}>
                                {user.status === 'suspended' ? 'Suspended' : 'Active'}
                            </span>
                        </div>
                        
                        <h3 className="text-2xl font-serif mb-1 dark:text-white text-primary group-hover:text-accent transition-colors truncate">{user.companyName}</h3>
                        <p className="text-xs opacity-50 dark:text-white text-primary mb-6 truncate">{user.email}</p>
                        
                        <div className="flex items-center gap-4 text-xs font-mono opacity-60 border-t dark:border-white/5 border-black/5 pt-6 dark:text-white text-primary">
                            <span className="flex items-center gap-2">
                                <Clock className="w-3 h-3" /> {pendingCount} Pending
                            </span>
                            <span className="flex items-center gap-2">
                                <Ticket className="w-3 h-3" /> {user.plan}
                            </span>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

const LeadsView = ({ leads }: { leads: Lead[] }) => {
  const updateStatus = async (id: string, newStatus: string) => {
    await updateDoc(doc(db, 'leads', id), { status: newStatus });
  };

  const deleteLead = async (id: string) => {
    if (confirm('¿Borrar lead permanentemente?')) {
      await deleteDoc(doc(db, 'leads', id));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4 mb-6">
        <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center text-accent">
          <Magnet className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-2xl font-serif dark:text-white text-primary">Pipeline de Ventas</h2>
          <p className="text-xs opacity-50 dark:text-white text-primary">Solicitudes entrantes desde la web.</p>
        </div>
      </div>

      <div className="grid gap-4">
        {leads.length === 0 ? (
           <div className="text-center py-12 opacity-40">No hay leads pendientes.</div>
        ) : (
          leads.map((lead) => (
            <div key={lead.id} className="p-6 rounded-2xl bg-white dark:bg-white/[0.02] border border-black/5 dark:border-white/5 hover:border-accent/30 transition-all">
              <div className="flex justify-between items-start mb-4">
                <div>
                   <h3 className="text-lg font-bold dark:text-white text-primary">{lead.name}</h3>
                   <div className="flex gap-4 text-xs opacity-60 mt-1 dark:text-white text-primary">
                     <span>{lead.email}</span>
                     <span>{lead.phone}</span>
                   </div>
                </div>
                <div className="flex gap-2">
                   <select 
                      value={lead.status}
                      onChange={(e) => updateStatus(lead.id, e.target.value)}
                      className="bg-black/5 dark:bg-white/5 border-none rounded-lg text-xs font-bold uppercase py-2 px-3 focus:ring-1 focus:ring-accent outline-none dark:text-white text-primary"
                   >
                      <option value="new">Nuevo</option>
                      <option value="contacted">Contactado</option>
                      <option value="converted">Convertido</option>
                      <option value="archived">Archivado</option>
                   </select>
                   <button onClick={() => deleteLead(lead.id)} className="p-2 hover:bg-red-500/10 text-red-500 rounded-lg transition-colors">
                      <Trash2 className="w-4 h-4" />
                   </button>
                </div>
              </div>
              
              <div className="p-4 rounded-xl bg-black/5 dark:bg-white/5 text-sm leading-relaxed mb-4 dark:text-white/80 text-primary/80">
                 {lead.message}
              </div>

              {lead.simulatorConfig && (
                <div className="mt-4 pt-4 border-t border-black/5 dark:border-white/5">
                   <span className="text-[9px] uppercase font-bold tracking-widest text-accent mb-2 block">Interés Detectado (Simulador)</span>
                   <div className="flex flex-wrap gap-2 text-xs font-mono opacity-60 dark:text-white text-primary">
                      <span className="bg-accent/10 px-2 py-1 rounded">{lead.simulatorConfig.model.name}</span>
                      <span className="bg-accent/10 px-2 py-1 rounded">{lead.simulatorConfig.privacy}</span>
                      <span className="bg-accent/10 px-2 py-1 rounded">~{lead.simulatorConfig.totalPrice?.toFixed(0)}€/mes</span>
                   </div>
                </div>
              )}
              
              <div className="mt-4 text-[9px] uppercase font-bold tracking-widest opacity-30 text-right dark:text-white text-primary">
                {lead.createdAt ? new Date(lead.createdAt.seconds * 1000).toLocaleString() : 'Reciente'}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

const TokensView = ({ tokens }: { tokens: InvitationToken[] }) => {
  const [newCompany, setNewCompany] = useState('');
  const [newPrice, setNewPrice] = useState(79);
  const [loading, setLoading] = useState(false);

  const createToken = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const code = Math.random().toString(36).substring(2, 10).toUpperCase(); // Simple random code
    
    try {
        await addDoc(collection(db, 'invitationTokens'), {
            code,
            assignedCompany: newCompany,
            assignedPlan: 'Elite Standard', // Default for now
            monthlyFee: Number(newPrice),
            planConfig: {
                isCustom: false,
                basePrice: Number(newPrice)
            },
            isUsed: false,
            createdAt: serverTimestamp()
        });
        setNewCompany('');
        setNewPrice(79);
    } catch (e) {
        console.error(e);
    } finally {
        setLoading(false);
    }
  };

  const deleteToken = async (id: string) => {
      if(confirm('¿Revocar token?')) {
          await deleteDoc(doc(db, 'invitationTokens', id));
      }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Create Form */}
      <div className="p-8 rounded-[2rem] bg-white dark:bg-white/[0.02] border border-black/5 dark:border-white/5 h-fit">
         <div className="flex items-center gap-3 mb-6 text-accent">
            <Ticket className="w-6 h-6" />
            <h3 className="text-xl font-serif">Generar Acceso</h3>
         </div>
         <form onSubmit={createToken} className="space-y-6">
            <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold tracking-widest opacity-50 dark:text-white text-primary">Cliente / Empresa</label>
                <input 
                    value={newCompany} 
                    onChange={e => setNewCompany(e.target.value)} 
                    className="w-full bg-black/5 dark:bg-white/5 border border-transparent focus:border-accent rounded-xl p-3 text-sm outline-none dark:text-white text-primary"
                    placeholder="Ej: Quatre40 Optics"
                    required
                />
            </div>
            <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold tracking-widest opacity-50 dark:text-white text-primary">Fee Mensual (€)</label>
                <input 
                    type="number"
                    value={newPrice} 
                    onChange={e => setNewPrice(Number(e.target.value))} 
                    className="w-full bg-black/5 dark:bg-white/5 border border-transparent focus:border-accent rounded-xl p-3 text-sm outline-none dark:text-white text-primary"
                    required
                />
            </div>
            <button 
                disabled={loading}
                className="w-full py-4 bg-accent text-bg-dark font-bold uppercase tracking-widest text-xs rounded-xl hover:bg-white transition-colors flex justify-center items-center gap-2"
            >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Crear Invitación'}
            </button>
         </form>
      </div>

      {/* List */}
      <div className="space-y-4">
         <h4 className="text-[10px] uppercase font-bold tracking-widest opacity-50 ml-2 dark:text-white text-primary">Tokens Activos</h4>
         {tokens.map(token => (
             <div key={token.id} className={`p-4 rounded-xl border flex justify-between items-center ${token.isUsed ? 'bg-black/5 dark:bg-white/5 border-transparent opacity-50' : 'bg-accent/5 border-accent/20'}`}>
                 <div>
                     <div className="flex items-center gap-2 mb-1">
                        <span className="font-mono text-lg font-bold tracking-widest dark:text-white text-primary">{token.code}</span>
                        {token.isUsed && <span className="text-[9px] bg-black/20 dark:bg-white/20 px-2 py-0.5 rounded uppercase font-bold">Usado</span>}
                     </div>
                     <p className="text-xs opacity-60 dark:text-white text-primary">{token.assignedCompany} • {token.monthlyFee}€/mes</p>
                 </div>
                 {!token.isUsed && (
                     <button onClick={() => deleteToken(token.id)} className="text-red-500 p-2 hover:bg-red-500/10 rounded-lg transition-colors">
                         <Trash2 className="w-4 h-4" />
                     </button>
                 )}
             </div>
         ))}
      </div>
    </div>
  );
};

const ClientDetailView = ({ user, requests, onBack }: { user: UserProfile, requests: ClientRequest[], onBack: () => void }) => {
    const [sendNotifOpen, setSendNotifOpen] = useState(false);
    
    // Estados para Modales Personalizados (Evitan bugs de navegador)
    const [editModalOpen, setEditModalOpen] = useState(false);
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);

    // Update Project Status
    const updatePhase = async (newPhase: number) => {
        await updateDoc(doc(db, 'users', user.uid), { projectPhase: newPhase });
    };
    
    // Update Request Status
    const updateRequestStatus = async (reqId: string, newStatus: string) => {
        await updateDoc(doc(db, 'requests', reqId), { status: newStatus });
    };

    // Reply to Request
    const replyToRequest = async (reqId: string, response: string) => {
        const txt = prompt("Respuesta del Admin:", response || "");
        if (txt !== null) {
            await updateDoc(doc(db, 'requests', reqId), { adminResponse: txt });
        }
    };

    return (
        <div className="animate-in slide-in-from-right duration-500 pb-20">
            {/* Header Toolbar */}
            <div className="flex items-center gap-4 mb-8">
                <button onClick={onBack} className="p-3 rounded-full border border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/5 transition-colors dark:text-white text-primary">
                    <ArrowLeft className="w-5 h-5" />
                </button>
                <div className="flex-1">
                    <div className="flex items-center gap-3">
                        <h2 className="text-2xl font-serif dark:text-white text-primary">{user.companyName}</h2>
                        <button 
                            onClick={() => setEditModalOpen(true)}
                            className="p-1.5 hover:bg-black/5 dark:hover:bg-white/10 rounded-lg transition-colors text-accent"
                            title="Renombrar Empresa / Apodo"
                        >
                            <Pencil className="w-4 h-4" />
                        </button>
                    </div>
                    <p className="text-xs opacity-50 dark:text-white text-primary">
                        {user.displayName ? `${user.displayName} • ` : ''}{user.email}
                    </p>
                </div>
                <div className="flex gap-2">
                    <button 
                        onClick={() => setSendNotifOpen(true)}
                        className="px-4 py-2 bg-accent/10 text-accent border border-accent/20 rounded-lg text-[10px] uppercase font-bold tracking-widest hover:bg-accent hover:text-bg-dark transition-colors flex items-center gap-2"
                    >
                        <Bell className="w-3 h-3" /> Notificar
                    </button>
                    <button 
                        onClick={() => setDeleteModalOpen(true)}
                        className="px-4 py-2 bg-red-500/10 text-red-500 border border-red-500/20 rounded-lg text-[10px] uppercase font-bold tracking-widest hover:bg-red-500 hover:text-white transition-colors flex items-center gap-2"
                        title="Eliminar Cliente"
                    >
                        <Trash2 className="w-3 h-3" />
                    </button>
                </div>
            </div>

            {/* Project Controls */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                 <div className="p-6 rounded-2xl bg-white dark:bg-white/[0.02] border border-black/5 dark:border-white/5">
                     <h4 className="text-[10px] uppercase font-bold tracking-widest opacity-50 mb-4 dark:text-white text-primary">Fase del Proyecto</h4>
                     <div className="flex justify-between items-center bg-black/5 dark:bg-white/5 rounded-xl p-2">
                         <button onClick={() => updatePhase(Math.max(0, (user.projectPhase || 0) - 1))} className="p-2 hover:bg-black/10 dark:hover:bg-white/10 rounded-lg dark:text-white text-primary">-</button>
                         <span className="font-mono text-xl font-bold dark:text-white text-primary">{user.projectPhase || 0}</span>
                         <button onClick={() => updatePhase(Math.min(4, (user.projectPhase || 0) + 1))} className="p-2 hover:bg-black/10 dark:hover:bg-white/10 rounded-lg dark:text-white text-primary">+</button>
                     </div>
                 </div>
                 
                 <div className="p-6 rounded-2xl bg-white dark:bg-white/[0.02] border border-black/5 dark:border-white/5">
                     <h4 className="text-[10px] uppercase font-bold tracking-widest opacity-50 mb-4 dark:text-white text-primary">Plan Config</h4>
                     <div className="flex flex-col gap-1">
                         <span className="text-lg font-serif dark:text-white text-primary">{user.plan}</span>
                         <span className="text-xs opacity-50 dark:text-white text-primary">{user.monthlyFee}€ / mes</span>
                     </div>
                 </div>

                 <div className="p-6 rounded-2xl bg-white dark:bg-white/[0.02] border border-black/5 dark:border-white/5">
                     <h4 className="text-[10px] uppercase font-bold tracking-widest opacity-50 mb-4 dark:text-white text-primary">Health Check</h4>
                     <div className="flex items-center gap-2 text-success">
                         <Activity className="w-4 h-4" />
                         <span className="text-sm font-bold">Sistema Operativo</span>
                     </div>
                 </div>
            </div>

            {/* Requests Kanban-ish List */}
            <div className="space-y-6">
                <h3 className="text-lg font-serif border-b border-black/5 dark:border-white/5 pb-2 mb-4 dark:text-white text-primary">Solicitudes de Trabajo</h3>
                {requests.length === 0 ? (
                    <div className="text-center py-10 opacity-30 italic dark:text-white text-primary">No hay tickets activos</div>
                ) : (
                    requests.map(req => (
                        <div key={req.id} className="group p-6 rounded-2xl bg-white dark:bg-white/[0.02] border border-black/5 dark:border-white/5 hover:border-accent/30 transition-all">
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex items-center gap-3">
                                    <select 
                                        value={req.status}
                                        onChange={(e) => updateRequestStatus(req.id, e.target.value)}
                                        className={`text-[9px] uppercase font-bold tracking-widest py-1 px-2 rounded cursor-pointer border-none outline-none focus:ring-1 focus:ring-accent ${
                                            req.status === 'done' ? 'bg-success/20 text-success' : 
                                            req.status === 'progress' ? 'bg-accent/20 text-accent' : 
                                            'bg-gray-500/20 text-gray-500'
                                        }`}
                                    >
                                        <option value="queue">En Cola</option>
                                        <option value="progress">En Progreso</option>
                                        <option value="done">Completado</option>
                                    </select>
                                    <span className="text-[9px] opacity-30 dark:text-white text-primary">{req.date}</span>
                                </div>
                                <button onClick={() => replyToRequest(req.id, req.adminResponse || "")} className="text-xs text-accent hover:underline">
                                    {req.adminResponse ? 'Editar Respuesta' : 'Responder'}
                                </button>
                            </div>
                            
                            <h4 className="text-base font-bold mb-2 dark:text-white text-primary">{req.title}</h4>
                            <p className="text-sm opacity-60 font-light mb-4 dark:text-white text-primary">{req.description}</p>
                            
                            {req.adminResponse && (
                                <div className="pl-4 border-l-2 border-accent/50 text-sm italic opacity-80 dark:text-white text-primary">
                                    Admin: "{req.adminResponse}"
                                </div>
                            )}
                        </div>
                    ))
                )}
            </div>

            {/* --- MODALES --- */}
            
            {/* Notification Modal */}
            <SendNotificationModal 
                isOpen={sendNotifOpen} 
                onClose={() => setSendNotifOpen(false)} 
                targetUserId={user.uid} 
            />

            {/* Edit User Modal */}
            <EditUserModal 
                isOpen={editModalOpen}
                onClose={() => setEditModalOpen(false)}
                user={user}
            />

            {/* Delete User Modal */}
            <DeleteUserModal
                isOpen={deleteModalOpen}
                onClose={() => setDeleteModalOpen(false)}
                user={user}
                onSuccess={onBack}
            />

        </div>
    );
};

// --- COMPONENTES DE MODAL (NUEVOS PARA ROBUSTEZ) ---

const EditUserModal = ({ isOpen, onClose, user }: { isOpen: boolean, onClose: () => void, user: UserProfile }) => {
    const [companyName, setCompanyName] = useState(user.companyName);
    const [displayName, setDisplayName] = useState(user.displayName);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSave = async () => {
        setLoading(true);
        setError(null);
        try {
            await updateDoc(doc(db, 'users', user.uid), {
                companyName,
                displayName
            });
            onClose();
        } catch (e: any) {
            setError(e.message || "Error al actualizar. Revisa permisos.");
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[12000] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
             <div className="bg-bg-dark border border-white/10 p-8 rounded-2xl w-full max-w-md shadow-2xl relative">
                <h3 className="text-xl font-serif text-white mb-6 flex items-center gap-2">
                    <Pencil className="w-5 h-5 text-accent" /> Editar Cliente
                </h3>
                
                <div className="space-y-4 mb-6">
                    <div className="space-y-2">
                        <label className="text-[10px] uppercase font-bold tracking-widest text-white/50 flex items-center gap-2"><Building className="w-3 h-3" /> Nombre Empresa</label>
                        <input 
                            value={companyName} 
                            onChange={e => setCompanyName(e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white text-sm outline-none focus:border-accent"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] uppercase font-bold tracking-widest text-white/50 flex items-center gap-2"><User className="w-3 h-3" /> Apodo / Contacto</label>
                        <input 
                            value={displayName} 
                            onChange={e => setDisplayName(e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white text-sm outline-none focus:border-accent"
                        />
                    </div>
                </div>

                {error && (
                    <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-500 text-xs font-bold flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4" /> {error}
                    </div>
                )}

                <div className="flex justify-end gap-3">
                    <button onClick={onClose} className="px-4 py-2 text-xs uppercase font-bold text-white/40 hover:text-white">Cancelar</button>
                    <button onClick={handleSave} disabled={loading} className="px-6 py-2 bg-accent text-bg-dark rounded-lg text-xs uppercase font-bold hover:bg-white transition-colors flex items-center gap-2">
                        {loading ? <Loader2 className="w-3 h-3 animate-spin" /> : 'Guardar Cambios'}
                    </button>
                </div>
             </div>
        </div>
    );
};

const DeleteUserModal = ({ isOpen, onClose, user, onSuccess }: { isOpen: boolean, onClose: () => void, user: UserProfile, onSuccess: () => void }) => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleDelete = async () => {
        setLoading(true);
        setError(null);
        try {
            await deleteDoc(doc(db, 'users', user.uid));
            onSuccess(); // Vuelve atrás
            onClose(); // Cierra el modal (aunque onSuccess probablemente desmonte el componente)
        } catch (e: any) {
            setLoading(false);
            // Mensaje amigable si son las reglas
            if (e.message.includes("permission")) {
                setError("PERMISO DENEGADO: Firebase Rules impide borrar este usuario. Verifica que estés logueado como Admin Principal (webprodev.eu@gmail.com).");
            } else {
                setError(e.message);
            }
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[12000] flex items-center justify-center bg-black/90 backdrop-blur-md p-4">
             <div className="bg-[#120505] border border-red-500/30 p-8 rounded-2xl w-full max-w-md shadow-2xl relative overflow-hidden">
                {/* Background pulse */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/10 rounded-full blur-3xl" />

                <h3 className="text-xl font-serif text-red-500 mb-4 flex items-center gap-2">
                    <AlertTriangle className="w-6 h-6" /> Zona de Peligro
                </h3>
                
                <p className="text-white/80 text-sm mb-6 leading-relaxed">
                    Estás a punto de eliminar permanentemente el workspace de <b>{user.companyName}</b>.
                    <br/><br/>
                    Esta acción es <b>IRREVERSIBLE</b>. Se perderá el acceso del cliente y sus datos asociados.
                </p>

                {error && (
                    <div className="mb-6 p-4 bg-red-900/20 border border-red-500/50 rounded-lg text-red-400 text-xs font-mono break-words">
                         {error}
                    </div>
                )}

                <div className="flex justify-end gap-3 pt-4 border-t border-white/5">
                    <button onClick={onClose} className="px-4 py-3 text-xs uppercase font-bold text-white/40 hover:text-white">Cancelar</button>
                    <button 
                        onClick={handleDelete} 
                        disabled={loading} 
                        className="px-6 py-3 bg-red-600 text-white rounded-lg text-xs uppercase font-bold tracking-widest hover:bg-red-500 transition-colors flex items-center gap-2 shadow-lg shadow-red-900/20"
                    >
                        {loading ? <Loader2 className="w-3 h-3 animate-spin" /> : 'Confirmar Eliminación'}
                    </button>
                </div>
             </div>
        </div>
    );
};

// Notification Modal
const SendNotificationModal = ({ isOpen, onClose, targetUserId }: { isOpen: boolean, onClose: () => void, targetUserId: string }) => {
    const [msg, setMsg] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSend = async () => {
        if (!msg.trim()) return;
        setLoading(true);
        try {
            await addDoc(collection(db, 'notifications'), {
                targetUserId,
                message: msg,
                type: 'info',
                read: false,
                createdAt: serverTimestamp()
            });
            onClose();
            setMsg('');
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[12000] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
            <div className="bg-bg-dark border border-white/10 p-8 rounded-2xl w-full max-w-md shadow-2xl">
                <h3 className="text-xl font-serif text-white mb-4">Enviar Notificación Directa</h3>
                <textarea 
                    value={msg}
                    onChange={e => setMsg(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white text-sm mb-6 h-32 resize-none outline-none focus:border-accent"
                    placeholder="Escribe el mensaje..."
                    autoFocus
                />
                <div className="flex justify-end gap-4">
                    <button onClick={onClose} className="text-xs uppercase font-bold text-white/40 hover:text-white transition-colors">Cancelar</button>
                    <button 
                        onClick={handleSend}
                        disabled={loading}
                        className="bg-accent text-bg-dark px-6 py-2 rounded-lg text-xs uppercase font-bold tracking-widest hover:scale-105 transition-transform"
                    >
                        {loading ? 'Enviando...' : 'Enviar'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
