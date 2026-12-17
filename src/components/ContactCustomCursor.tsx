import React, { useEffect, useRef } from 'react';

interface ContactCustomCursorProps {
  active: boolean;
}

/**
 * Custom cursor for the Contact section ONLY (Reference Video 5 / last video).
 * - Crisp white ring + small center dot that follows the pointer smoothly.
 * - Morphs/snaps to a rounded-square outline around hovered links/buttons.
 * - Never blocks clicks (pointer-events-none).
 * - Disabled on touch devices and prefers-reduced-motion.
 */
export const ContactCustomCursor: React.FC<ContactCustomCursorProps> = ({ active }) => {
  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!active) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    if (reducedMotion || isCoarsePointer) return;

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    const parent = ring.parentElement;
    if (!parent) return;

    let rafId = 0;
    let visible = false;
    const target = { x: 0, y: 0, w: 34, h: 34, radius: 9999 };
    const current = { x: 0, y: 0, w: 34, h: 34, radius: 9999 };
    const dotPos = { x: 0, y: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const rect = parent.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      if (x < 0 || y < 0 || x > rect.width || y > rect.height) {
        visible = false;
        ring.style.opacity = '0';
        dot.style.opacity = '0';
        return;
      }

      if (!visible) {
        current.x = x;
        current.y = y;
        dotPos.x = x;
        dotPos.y = y;
        visible = true;
        ring.style.opacity = '1';
        dot.style.opacity = '1';
      }

      dotPos.x = x;
      dotPos.y = y;

      const hoveredEl = (e.target as HTMLElement | null)?.closest('a, button, [role="button"]');
      if (hoveredEl) {
        const elRect = hoveredEl.getBoundingClientRect();
        target.x = elRect.left - rect.left + elRect.width / 2;
        target.y = elRect.top - rect.top + elRect.height / 2;
        target.w = elRect.width + 10;
        target.h = elRect.height + 10;
        target.radius = 18;
      } else {
        target.x = x;
        target.y = y;
        target.w = 34;
        target.h = 34;
        target.radius = 9999;
      }
    };

    const handlePointerLeave = () => {
      visible = false;
      ring.style.opacity = '0';
      dot.style.opacity = '0';
    };

    const render = () => {
      current.x += (target.x - current.x) * 0.22;
      current.y += (target.y - current.y) * 0.22;
      current.w += (target.w - current.w) * 0.22;
      current.h += (target.h - current.h) * 0.22;
      current.radius += (target.radius - current.radius) * 0.22;

      ring.style.transform = `translate3d(${current.x - current.w / 2}px, ${current.y - current.h / 2}px, 0)`;
      ring.style.width = `${current.w}px`;
      ring.style.height = `${current.h}px`;
      ring.style.borderRadius = `${current.radius}px`;

      dot.style.transform = `translate3d(${dotPos.x - 2.5}px, ${dotPos.y - 2.5}px, 0)`;

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    parent.addEventListener('pointermove', handlePointerMove, { passive: true });
    parent.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      cancelAnimationFrame(rafId);
      parent.removeEventListener('pointermove', handlePointerMove);
      parent.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [active]);

  if (!active) return null;

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 z-30 border-[1.5px] border-white/85 opacity-0 transition-opacity duration-200"
        style={{ width: 34, height: 34, borderRadius: 9999 }}
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 z-30 h-[5px] w-[5px] rounded-full bg-white opacity-0 transition-opacity duration-150"
      />
    </>
  );
};
