import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface CarouselCardItem {
  id: string;
  src: string;
  alt: string;
  project: 'PartyHub' | 'Solace+';
  caption: string;
  href: string;
}

interface InfiniteCarousel3DProps {
  items: CarouselCardItem[];
}

export const InfiniteCarousel3D: React.FC<InfiniteCarousel3DProps> = ({ items }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const offsetRef = useRef(0);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartOffsetRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (!items.length || reducedMotion) return;

    let rafId = 0;
    let lastTime = performance.now();
    let lastReportedIdx = -1;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!isDraggingRef.current) {
        offsetRef.current += dt * 0.42; // Smooth continuous horizontal speed
      }

      const count = items.length;
      const spacing = window.innerWidth < 640 ? 230 : 320;
      let closestIdx = 0;
      let closestDist = Infinity;

      for (let i = 0; i < count; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        // Wrap relative position into [-count/2, count/2]
        let rel = (i - offsetRef.current) % count;
        if (rel > count / 2) rel -= count;
        if (rel < -count / 2) rel += count;

        const absRel = Math.abs(rel);
        if (absRel < closestDist) {
          closestDist = absRel;
          closestIdx = i;
        }

        const tx = rel * (spacing * 0.88);
        const tz = -absRel * 115;
        const rotateY = Math.max(-32, Math.min(32, -rel * 13));
        const rotateZ = Math.max(-3.5, Math.min(3.5, rel * 1.1));
        const scale = Math.max(0.7, 1.04 - absRel * 0.11);
        const opacity = Math.max(0.22, 1 - absRel * 0.25);
        const zIndex = Math.round(50 - absRel * 10);

        el.style.transform = `translate3d(${tx}px, 0px, ${tz}px) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg) scale(${scale})`;
        el.style.opacity = `${opacity}`;
        el.style.zIndex = `${zIndex}`;
      }

      if (closestIdx !== lastReportedIdx) {
        lastReportedIdx = closestIdx;
        setActiveIndex(closestIdx);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [items, reducedMotion]);

  const handlePointerDown = (e: React.PointerEvent) => {
    if (reducedMotion) return;
    isDraggingRef.current = true;
    dragStartXRef.current = e.clientX;
    dragStartOffsetRef.current = offsetRef.current;
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current || reducedMotion) return;
    const dx = e.clientX - dragStartXRef.current;
    offsetRef.current = dragStartOffsetRef.current - dx / 260;
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  const activeItem = items[activeIndex] ?? items[0];

  if (reducedMotion) {
    return (
      <div className="w-full">
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-zinc-400">
            {activeItem.project} · {activeItem.caption}
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => (prev - 1 + items.length) % items.length)}
              aria-label="Previous project visual"
              className="rounded-full border border-white/15 p-2 text-zinc-300 hover:bg-white/10"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => (prev + 1) % items.length)}
              aria-label="Next project visual"
              className="rounded-full border border-white/15 p-2 text-zinc-300 hover:bg-white/10"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
        <a
          href={activeItem.href}
          target="_blank"
          rel="noopener noreferrer"
          className="block overflow-hidden rounded-2xl border border-white/15 bg-[#0d101b]"
        >
          <img
            src={activeItem.src}
            alt={activeItem.alt}
            className="mx-auto max-h-[380px] w-auto object-contain"
          />
        </a>
      </div>
    );
  }

  return (
    <div className="w-full select-none">
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handlePointerUp}
        className="relative flex h-[320px] sm:h-[380px] w-full items-center justify-center overflow-hidden touch-pan-y cursor-grab active:cursor-grabbing"
        style={{ perspective: '1200px', transformStyle: 'preserve-3d' }}
      >
        {items.map((item, idx) => (
          <a
            key={item.id}
            ref={(el) => {
              cardRefs.current[idx] = el;
            }}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            draggable={false}
            aria-label={`${item.project}: ${item.caption}`}
            className="group absolute flex h-[220px] w-[260px] sm:h-[280px] sm:w-[340px] items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-[#0d101b] shadow-[0_24px_60px_rgba(0,0,0,0.7)] transition-colors duration-300 hover:border-[#9ec0d9]/45"
            style={{ willChange: 'transform, opacity' }}
          >
            <img
              src={item.src}
              alt={item.alt}
              loading={idx < 4 ? 'eager' : 'lazy'}
              draggable={false}
              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </a>
        ))}
      </div>
    </div>
  );
};
