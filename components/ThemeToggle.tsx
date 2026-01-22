
import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { motion } from 'framer-motion';

interface ThemeToggleProps {
  isDark: boolean;
  toggle: () => void;
}

const ThemeToggle: React.FC<ThemeToggleProps> = ({ isDark, toggle }) => {
  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={(e) => {
        e.preventDefault();
        toggle();
      }}
      className="fixed top-8 right-8 z-[1000] p-4 rounded-full glass border border-accent/20 dark:border-white/10 hover:border-accent transition-all group cursor-hover"
      aria-label={isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
    >
      <div className="relative w-6 h-6 flex items-center justify-center">
        <motion.div
          initial={false}
          animate={{ 
            rotate: isDark ? 0 : 90, 
            opacity: isDark ? 1 : 0, 
            scale: isDark ? 1 : 0.5 
          }}
          transition={{ duration: 0.3 }}
          className="absolute text-accent"
        >
          <Moon className="w-6 h-6" />
        </motion.div>
        <motion.div
          initial={false}
          animate={{ 
            rotate: isDark ? -90 : 0, 
            opacity: isDark ? 0 : 1, 
            scale: isDark ? 0.5 : 1 
          }}
          transition={{ duration: 0.3 }}
          className="absolute text-accent"
        >
          <Sun className="w-6 h-6" />
        </motion.div>
      </div>
    </motion.button>
  );
};

export default ThemeToggle;
