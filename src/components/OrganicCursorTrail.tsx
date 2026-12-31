import React, { useEffect, useRef } from 'react';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';

interface OrganicCursorTrailProps {
  active: boolean;
}

interface TrailPoint {
  x: number;
  y: number;
  age: number;
  widthScale: number;
}

/**
 * Demand-driven organic hand-drawn ribbon trail for desktop fine pointers.
 * - Sleeps completely (zero RAF ticks) when pointer is idle & trail has faded.
 * - Disabled on touch/coarse pointers and prefers-reduced-motion.
 * - Uses ResizeObserver so backing buffer stays synced across dynamic content heights.
 */
export const OrganicCursorTrail: React.FC<OrganicCursorTrailProps> = ({ active }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { canHover, reducedMotion } = useDeviceCapabilities();
  const enabled = active && canHover && !reducedMotion;

  useEffect(() => {
    if (!enabled) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const parent = canvas.parentElement;
    if (!parent) return;

    let rafId = 0;
    let running = false;
    const points: TrailPoint[] = [];
    const target = { x: 0, y: 0, initialized: false };
    const current = { x: 0, y: 0 };
    let isOverInteractive = false;

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      ctx.clearRect(0, 0, parent.clientWidth, parent.clientHeight);

      let moving = false;
      if (target.initialized) {
        current.x += (target.x - current.x) * 0.24;
        current.y += (target.y - current.y) * 0.24;
        const dist = Math.hypot(target.x - current.x, target.y - current.y);
        if (dist > 0.45) {
          moving = true;
          points.push({
            x: current.x,
            y: current.y,
            age: 0,
            widthScale: isOverInteractive ? 0.35 : 1,
          });
        }
      }

      for (let i = points.length - 1; i >= 0; i--) {
        points[i].age += 1;
        if (points[i].age > 24) {
          points.splice(i, 1);
        }
      }

      if (points.length > 2) {
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (let i = 1; i < points.length; i++) {
          const p0 = points[i - 1];
          const p1 = points[i];
          const life = 1 - p1.age / 24;
          if (life <= 0) continue;

          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.strokeStyle = `rgba(216, 180, 254, ${life * 0.45})`;
          ctx.lineWidth = Math.max(1, life * 7 * p1.widthScale);
          ctx.stroke();
        }
      }

      // Sleep RAF loop completely once idle and trail has faded out
      if (moving || points.length > 0) {
        rafId = requestAnimationFrame(draw);
      } else {
        running = false;
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (!running) {
        running = true;
        rafId = requestAnimationFrame(draw);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const rect = parent.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x < 0 || y < 0 || x > rect.width || y > rect.height) return;

      if (!target.initialized) {
        current.x = x;
        current.y = y;
        target.initialized = true;
      }
      target.x = x;
      target.y = y;

      const el = e.target as HTMLElement | null;
      isOverInteractive = Boolean(el?.closest('a, button, [role="button"]'));
      startLoop();
    };

    const handlePointerLeave = () => {
      target.initialized = false;
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(parent);
    parent.addEventListener('pointermove', handlePointerMove, { passive: true });
    parent.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      parent.removeEventListener('pointermove', handlePointerMove);
      parent.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 h-full w-full"
    />
  );
};
