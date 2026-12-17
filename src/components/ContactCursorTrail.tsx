import React, { useEffect, useRef } from 'react';

interface ContactCursorTrailProps {
  active: boolean;
}

interface TrailPoint {
  x: number;
  y: number;
  age: number;
  widthScale: number;
}

/**
 * Organic hand-drawn white ribbon trail restricted strictly to the Contact section.
 * - Does NOT replace the global system cursor.
 * - Initializes listeners & RAF only when `active` is true.
 * - Cleans up all listeners & RAF immediately when `active` becomes false or on unmount.
 * - Disabled on touch devices and when `prefers-reduced-motion: reduce` is enabled.
 */
export const ContactCursorTrail: React.FC<ContactCursorTrailProps> = ({ active }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!active) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    if (reducedMotion || isCoarsePointer) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const points: TrailPoint[] = [];
    const target = { x: 0, y: 0, initialized: false };
    const current = { x: 0, y: 0 };
    let isOverInteractive = false;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      if (x < 0 || y < 0 || x > rect.width || y > rect.height) {
        return;
      }

      if (!target.initialized) {
        target.x = x;
        target.y = y;
        current.x = x;
        current.y = y;
        target.initialized = true;
      } else {
        target.x = x;
        target.y = y;
      }

      const el = e.target as HTMLElement | null;
      isOverInteractive = Boolean(el?.closest('a, button, [role="button"]'));
    };

    const handlePointerLeave = () => {
      target.initialized = false;
    };

    const draw = () => {
      const parent = canvas.parentElement;
      if (parent) {
        ctx.clearRect(0, 0, parent.clientWidth, parent.clientHeight);
      }

      if (target.initialized) {
        current.x += (target.x - current.x) * 0.22;
        current.y += (target.y - current.y) * 0.22;

        const dist = Math.hypot(target.x - current.x, target.y - current.y);
        if (dist > 0.35 || points.length === 0) {
          points.push({
            x: current.x,
            y: current.y,
            age: 0,
            widthScale: isOverInteractive ? 0.38 : 1,
          });
        }
      }

      // Age and prune points
      for (let i = points.length - 1; i >= 0; i--) {
        points[i].age += 1;
        if (points[i].age > 26) {
          points.splice(i, 1);
        }
      }

      if (points.length > 2) {
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        for (let i = 1; i < points.length; i++) {
          const p0 = points[i - 1];
          const p1 = points[i];
          const life = 1 - p1.age / 26;
          if (life <= 0) continue;

          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.strokeStyle = `rgba(255, 255, 255, ${life * 0.68})`;
          ctx.lineWidth = Math.max(1, life * 10 * p1.widthScale);
          ctx.shadowColor = 'rgba(255, 255, 255, 0.35)';
          ctx.shadowBlur = 10 * life;
          ctx.stroke();
        }
        ctx.shadowBlur = 0;
      }

      rafId = requestAnimationFrame(draw);
    };

    resize();
    rafId = requestAnimationFrame(draw);

    const parent = canvas.parentElement;
    window.addEventListener('resize', resize);
    parent?.addEventListener('pointermove', handlePointerMove);
    parent?.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      parent?.removeEventListener('pointermove', handlePointerMove);
      parent?.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [active]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 h-full w-full"
    />
  );
};
