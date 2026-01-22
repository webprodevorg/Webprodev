
import React from 'react';
import { Lock } from 'lucide-react';

interface FooterProps {
  onOpenPrivacy: () => void;
  onOpenClientLogin?: () => void;
}

const Footer: React.FC<FooterProps> = ({ onOpenPrivacy, onOpenClientLogin }) => {
  return (
    <footer className="dark:bg-bg-dark bg-bg-light text-secondary dark:text-secondary/30 py-24 text-center border-t border-black/5 dark:border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12">
            <span className="font-serif text-accent text-3xl tracking-tightest">Webprodev</span>
            <p className="text-[9px] uppercase tracking-ultra mt-4 font-black dark:opacity-50 text-text-light/40">Gerard Web Solutions © 2026</p>
        </div>
        
        <div className="flex flex-wrap justify-center gap-6 md:gap-12 text-[10px] uppercase tracking-widest font-black dark:text-secondary text-text-light/60 mb-12">
            <button onClick={onOpenPrivacy} className="hover:text-accent cursor-hover transition-colors">Aviso Legal</button>
            <span className="hidden md:block opacity-20">•</span>
            <button onClick={onOpenPrivacy} className="hover:text-accent cursor-hover transition-colors">Privacidad</button>
            <span className="hidden md:block opacity-20">•</span>
            <button onClick={onOpenPrivacy} className="hover:text-accent cursor-hover transition-colors">Cookies</button>
            <span className="hidden md:block opacity-20">•</span>
            <span className="hover:text-accent transition-colors">Cardedeu, Barcelona</span>
        </div>

        {/* Client Access Trigger */}
        <div className="mb-12">
            <button 
                onClick={onOpenClientLogin}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-transparent hover:border-accent/20 hover:bg-accent/5 transition-all group"
            >
                <Lock className="w-3 h-3 opacity-30 group-hover:text-accent group-hover:opacity-100 transition-all" />
                <span className="text-[9px] uppercase tracking-ultra font-bold opacity-30 group-hover:text-accent group-hover:opacity-100 transition-all">Acceso Privado</span>
            </button>
        </div>

        <div className="text-[9px] dark:opacity-20 text-text-light/20 uppercase tracking-ultra max-w-sm mx-auto leading-loose font-medium">
            Diseño exclusivo para marcas de alto valor estratégico. <br/>
            Privacidad Garantizada • Arquitectura IA Zero-Retention.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
