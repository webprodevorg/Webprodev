
import { LucideIcon } from 'lucide-react';

export type IAModality = 'texto' | 'imagen' | 'video';

export interface AIModel {
  id: string;
  name: string;
  description: string;
  specialty: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface ShowcaseItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  image: string;
  url?: string;
  challenge: string;
  solution: string;
  techStack: string[];
  primaryMetric: {
    value: string;
    label: string;
  };
}

export interface SimulatorFeature {
  id: string;
  label: string;
  price: number;
  description: string;
  metric?: string;
}

export interface SimulatorAIModel {
  id: string;
  name: string;
  tagline: string;
  
  // PRECIOS DE VENTA (PÚBLICOS)
  costPerUnit: number; 
  thinkingCostPerUnit?: number; // Coste con Thinking Mode activo (por 1k conversacion)
  
  // COSTES BASE (PRIVADOS - SOLO ADMIN)
  baseCostPerUnit?: number; 
  thinkingBaseCostPerUnit?: number;

  unitName: string; 
  maxVolume: number;
  details: string;
  modality: IAModality;
  isGoogle?: boolean;
  pros?: string[];
  cons?: string[];
  idealUse?: string;
}

export interface AIBrand {
  id: string;
  name: string;
  description: string;
  models: SimulatorAIModel[];
}

// --- TIPOS NUEVOS PARA DASHBOARD PRIVADO ---

export type RequestStatus = 'queue' | 'progress' | 'done';

export interface ClientRequest {
  id: string;
  userId: string; // ID del cliente
  userEmail?: string; // Para identificar visualmente en el Admin
  title: string;
  date: string;
  status: RequestStatus;
  description: string;
  adminResponse?: string; 
  priority?: 'normal' | 'high';
}

export interface UserPlanConfig {
    isCustom: boolean;
    basePrice: number;
    aiModelId?: string;
    monthlyVolume?: number;
    activePlugins?: string[];
    estimatedCost?: number; // Coste para la agencia (API + Server)
    
    // Nuevos campos financieros
    hostingPrice?: number;
    hostingCost?: number;
    domainPrice?: number;
    domainCost?: number;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  companyName: string;
  plan: 'Elite Standard' | 'Custom Enterprise';
  monthlyFee: number; // Precio final al cliente
  config?: UserPlanConfig;
  joinedAt: any;
  status: 'active' | 'suspended';
  projectPhase?: number;
  deliveryDate?: string;
}

export interface InvitationToken {
  id: string;
  code: string;
  assignedCompany: string;
  assignedPlan: 'Elite Standard' | 'Custom Enterprise';
  planConfig: UserPlanConfig;
  monthlyFee: number;
  isUsed: boolean;
  createdAt: any;
}

// Actualizada para el nuevo sistema
export interface UserNotification {
  id: string;
  targetUserId: string;
  message: string;
  type: 'info' | 'alert' | 'success';
  read: boolean;
  createdAt: any; // Firestore Timestamp
}

// --- GLOBAL SIMULATOR STATE ---
export interface ConfigState {
  useAI: boolean;
  isThinking: boolean;
  modality: IAModality;
  model: SimulatorAIModel;
  privacy: 'public' | 'private';
  volume: number;
  features: string[];
  totalPrice?: number; // Added for email reporting
}

// --- CRM / LEADS ---
export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  status: 'new' | 'contacted' | 'archived' | 'converted';
  source: 'web_form';
  simulatorConfig?: ConfigState; // Si viene del simulador
  createdAt: any;
}
