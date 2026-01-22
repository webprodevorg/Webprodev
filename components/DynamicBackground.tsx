
import React, { useEffect, useRef } from 'react';

const DynamicBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    
    // Coordenadas unificadas para Mouse y Touch
    let pointer = { x: -9999, y: -9999, isActive: false };

    // --- OPTIMIZACIÓN DE RENDIMIENTO (HARDWARE I3 / SIN GPU) ---
    const isMobile = window.innerWidth < 768;
    const isLowPower = window.navigator.hardwareConcurrency <= 4; // Detecta CPUs modestos (i3 dual/quad core viejos)
    
    // Configuración Dinámica basada en Hardware
    const PARTICLE_COUNT = isMobile ? 15 : (isLowPower ? 30 : 60); 
    const DRAW_LINES = !isMobile && !isLowPower; // Desactivar líneas en móvil/low-spec (O(n^2) killer)
    const CONNECTION_DISTANCE = 150;
    const MOUSE_DISTANCE = isMobile ? 100 : 200;

    let isDark = document.documentElement.classList.contains('dark');
    
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === 'class') {
          isDark = document.documentElement.classList.contains('dark');
        }
      });
    });
    observer.observe(document.documentElement, { attributes: true });

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      baseColor: string;

      constructor() {
        this.x = Math.random() * canvas!.width;
        this.y = Math.random() * canvas!.height;
        // Velocidad reducida para suavidad extrema (menos jitter en pantallas de bajos Hz)
        this.vx = (Math.random() - 0.5) * 0.3; 
        this.vy = (Math.random() - 0.5) * 0.3;
        this.size = Math.random() * 2 + 1;
        this.baseColor = Math.random() > 0.5 ? 'rgba(201, 169, 110,' : 'rgba(224, 224, 224,'; 
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > canvas!.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas!.height) this.vy *= -1;

        // Interacción solo si el puntero está activo (ahorra cálculos)
        if (pointer.isActive) {
            const dx = pointer.x - this.x;
            const dy = pointer.y - this.y;
            
            // Optimización: Distancia al cuadrado evita raíz cuadrada (Math.sqrt es lento)
            const distSq = dx * dx + dy * dy;
            const mouseDistSq = MOUSE_DISTANCE * MOUSE_DISTANCE;

            if (distSq < mouseDistSq) {
                const distance = Math.sqrt(distSq);
                const forceDirectionX = dx / distance;
                const forceDirectionY = dy / distance;
                const force = (MOUSE_DISTANCE - distance) / MOUSE_DISTANCE;
                const directionX = forceDirectionX * force * 0.5;
                const directionY = forceDirectionY * force * 0.5;
                this.x -= directionX;
                this.y -= directionY;
            }
        }
      }

      draw() {
        if (!ctx) return;
        ctx.beginPath();
        // Dibujar círculos pequeños es costoso, usamos rects en low-power o arc optimizado
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.baseColor + (isDark ? '0.5)' : '0.8)');
        ctx.fill();
      }
    }

    const initParticles = () => {
      particles = [];
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push(new Particle());
      }
    };

    const animate = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Bucle optimizado
      const pLength = particles.length;
      
      for (let i = 0; i < pLength; i++) {
        const p = particles[i];
        
        // Dibujar líneas solo si el hardware lo permite
        if (DRAW_LINES) {
            for (let j = i; j < pLength; j++) {
              const dx = p.x - particles[j].x;
              const dy = p.y - particles[j].y;
              // Optimización: comprobación rápida de bounding box antes de Pitágoras
              if (Math.abs(dx) > CONNECTION_DISTANCE || Math.abs(dy) > CONNECTION_DISTANCE) continue;

              const distSq = dx * dx + dy * dy;
              
              if (distSq < CONNECTION_DISTANCE * CONNECTION_DISTANCE) {
                ctx.beginPath();
                const distance = Math.sqrt(distSq);
                const opacity = 1 - distance / CONNECTION_DISTANCE;
                ctx.strokeStyle = isDark 
                    ? `rgba(201, 169, 110, ${opacity * 0.15})`
                    : `rgba(18, 18, 18, ${opacity * 0.05})`;
                ctx.lineWidth = 1;
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.stroke();
              }
            }
        }
        p.update();
        p.draw();
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e: MouseEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.isActive = true;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        pointer.x = e.touches[0].clientX;
        pointer.y = e.touches[0].clientY;
        pointer.isActive = true;
      }
    };

    const handleTouchEnd = () => {
        pointer.isActive = false;
    };

    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchstart', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd);
    
    resizeCanvas();
    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchstart', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none transform-gpu">
        <div className="absolute inset-0 opacity-30 dark:opacity-20 bg-[radial-gradient(circle_at_50%_50%,_rgba(201,169,110,0.1)_0%,_transparent_50%)]" />
        <canvas 
            ref={canvasRef} 
            className="absolute inset-0 w-full h-full"
            style={{ willChange: 'transform' }} // Ayuda al navegador a optimizar composición
        />
        <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiPjxmaWx0ZXIgaWQ9Im4iPjxmZVR1cmJ1bGVuY2UgdHlwZT0iZnJhY3RhbE5vaXNlIiBiYXNlRnJlcXVlbmN5PSIwLjUiIHN0aXRjaFRpbGVzPSJzdGl0Y2giLz48L2ZpbHRlcj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWx0ZXI9InVybCgjbikifSAvPjwvc3ZnPg==')]" />
    </div>
  );
};

export default DynamicBackground;
