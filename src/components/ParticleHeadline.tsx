import React, { useEffect, useRef, useState } from 'react';

interface ParticleHeadlineProps {
  text: string;
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  originX: number;
  originY: number;
  vx: number;
  vy: number;
  size: number;
  scatterFactor: number;
}

export const ParticleHeadline: React.FC<ParticleHeadlineProps> = ({ text, className = '' }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    let animationFrameId = 0;
    let particles: Particle[] = [];
    const pointer = { x: -9999, y: -9999, active: false };
    let width = 0;
    let height = 0;

    const buildParticles = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(280, Math.floor(rect.width));
      const isMobile = width < 640;
      const isTablet = width >= 640 && width < 1024;
      const fontSize = isMobile ? 42 : isTablet ? 64 : 84;
      const lineHeight = Math.round(fontSize * 1.12);

      // Word wrap text to fit container width
      const offscreen = document.createElement('canvas');
      const offCtx = offscreen.getContext('2d');
      if (!offCtx) return;

      offCtx.font = `700 ${fontSize}px "Space Grotesk", Inter, sans-serif`;
      const words = text.split(' ');
      const lines: string[] = [];
      let currentLine = '';

      for (const word of words) {
        const testLine = currentLine ? `${currentLine} ${word}` : word;
        if (offCtx.measureText(testLine).width > width - 16 && currentLine) {
          lines.push(currentLine);
          currentLine = word;
        } else {
          currentLine = testLine;
        }
      }
      if (currentLine) lines.push(currentLine);

      height = Math.max(120, lines.length * lineHeight + 24);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      offscreen.width = width;
      offscreen.height = height;
      offCtx.font = `700 ${fontSize}px "Space Grotesk", Inter, sans-serif`;
      offCtx.fillStyle = '#ffffff';
      offCtx.textBaseline = 'top';

      lines.forEach((line, idx) => {
        offCtx.fillText(line, 0, 12 + idx * lineHeight);
      });

      const imageData = offCtx.getImageData(0, 0, width, height).data;
      const gap = isMobile ? 4 : 5;
      const newParticles: Particle[] = [];

      for (let y = 0; y < height; y += gap) {
        for (let x = 0; x < width; x += gap) {
          const alpha = imageData[(y * width + x) * 4 + 3];
          if (alpha > 128) {
            const angle = Math.random() * Math.PI * 2;
            const dist = 30 + Math.random() * 90;
            newParticles.push({
              x: x + Math.cos(angle) * dist,
              y: y + Math.sin(angle) * dist,
              originX: x,
              originY: y,
              vx: 0,
              vy: 0,
              size: isMobile ? 1.5 : 1.85,
              scatterFactor: 1,
            });
          }
        }
      }
      particles = newParticles;
    };

    const render = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const radius = 85;
      const spring = 0.085;
      const friction = 0.8;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < radius * radius) {
            const dist = Math.sqrt(distSq) || 1;
            const force = (radius - dist) / radius;
            p.vx += (dx / dist) * force * 6.5;
            p.vy += (dy / dist) * force * 6.5;
          }
        }

        const homeDx = p.originX - p.x;
        const homeDy = p.originY - p.y;
        p.vx += homeDx * spring;
        p.vy += homeDy * spring;
        p.vx *= friction;
        p.vy *= friction;
        p.x += p.vx;
        p.y += p.vy;

        const displacement = Math.min(1, Math.hypot(homeDx, homeDy) / 45);
        p.scatterFactor = displacement;

        if (displacement > 0.12) {
          // Subtle warm coral/terracotta tint during scatter, matching reference 01
          const r = 245;
          const g = Math.round(245 - displacement * 110);
          const b = Math.round(247 - displacement * 130);
          ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
        } else {
          ctx.fillStyle = '#f5f5f7';
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    buildParticles();
    render();

    const resizeObserver = new ResizeObserver(() => {
      buildParticles();
    });
    resizeObserver.observe(container);

    canvas.addEventListener('pointermove', handlePointerMove);
    canvas.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      canvas.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [text, reducedMotion]);

  if (reducedMotion) {
    return (
      <h1
        className={`font-display text-4xl sm:text-6xl lg:text-[5.25rem] font-bold leading-[1.08] tracking-tight text-[#f5f5f7] ${className}`}
      >
        {text}
      </h1>
    );
  }

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      <h1 className="sr-only">{text}</h1>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="block w-full touch-pan-y select-none"
      />
    </div>
  );
};
