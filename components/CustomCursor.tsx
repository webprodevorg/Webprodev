

import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

const CustomCursor: React.FC = () => {
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // FÍSICA DE PRECISIÓN (CRITICALLY DAMPED)
  // Stiffness alto = respuesta rápida
  // Damping alto = sin rebote/oscilación
  // Ratio de amortiguamiento > 1 elimina el efecto "elástico"
  const springConfig = { damping: 50, stiffness: 1000, mass: 0.1 }; 
  
  const cursorX = useSpring(0, springConfig);
  const cursorY = useSpring(0, springConfig);

  useEffect(() => {
    const checkPointerType = () => {
        const isFine = window.matchMedia('(pointer: fine)').matches;
        setIsVisible(isFine);
    };

    checkPointerType();
    window.matchMedia('(pointer: fine)').addEventListener('change', checkPointerType);

    const updatePosition = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      // Detectar elementos interactivos
      if ((e.target as HTMLElement).closest('a, button, input, select, textarea, .cursor-hover')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    if (isVisible) {
      window.addEventListener('mousemove', updatePosition);
      window.addEventListener('mouseover', handleMouseOver);
    }

    return () => {
      window.matchMedia('(pointer: fine)').removeEventListener('change', checkPointerType);
      window.removeEventListener('mousemove', updatePosition);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [cursorX, cursorY, isVisible]);

  if (!isVisible) return null;

  return (
    <>
      {/* Puntero central (Dot) - Respuesta instantánea */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-accent rounded-full pointer-events-none z-[11001]"
        style={{ x: cursorX, y: cursorY, translateX: '-50%', translateY: '-50%' }}
      />
      
      {/* Anillo reactivo (Ring) - Seguimiento suave SIN rebote exagerado */}
      <motion.div
        className="fixed top-0 left-0 w-10 h-10 border border-accent/20 rounded-full pointer-events-none z-[11000]"
        animate={{
          scale: isHovering ? 1.5 : 1,
          opacity: isHovering ? 0.8 : 0.3,
          backgroundColor: isHovering ? 'rgba(201, 169, 110, 0.05)' : 'transparent'
        }}
        style={{ x: cursorX, y: cursorY, translateX: '-50%', translateY: '-50%' }}
        // Transición más rígida para que parezca magnético pero no elástico
        transition={{ type: "spring", stiffness: 400, damping: 40, mass: 0.5 }}
      />
    </>
  );
};

export default CustomCursor;
