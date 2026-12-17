import React, { useState } from 'react';
import { motion } from 'framer-motion';

export interface DeckCard {
  src: string;
  alt: string;
  caption: string;
  isMockup?: boolean;
}

interface FannedProjectDeckProps {
  cards: DeckCard[];
}

export const FannedProjectDeck: React.FC<FannedProjectDeckProps> = ({ cards }) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [activeMobileIdx, setActiveMobileIdx] = useState<number>(0);

  if (!cards.length) return null;

  const visibleCards = cards.slice(0, 6);
  const mid = (visibleCards.length - 1) / 2;

  return (
    <div className="w-full">
      {/* Desktop & Tablet Fanned 3D Deck */}
      <div
        className="relative hidden md:flex h-[400px] lg:h-[440px] w-full items-center justify-center overflow-visible py-8"
        style={{ perspective: '1200px' }}
        onMouseLeave={() => setHoveredIdx(null)}
      >
        {visibleCards.map((card, idx) => {
          const offset = idx - mid;
          const baseRotate = offset * 7.5;
          const baseX = offset * 78;
          const baseY = Math.abs(offset) * 14;
          const isHovered = hoveredIdx === idx;
          const anyHovered = hoveredIdx !== null;
          const shiftAway = anyHovered && !isHovered ? (idx < hoveredIdx! ? -18 : 18) : 0;

          return (
            <motion.button
              key={card.src}
              type="button"
              onMouseEnter={() => setHoveredIdx(idx)}
              onFocus={() => setHoveredIdx(idx)}
              onBlur={() => setHoveredIdx(null)}
              aria-label={`Inspect ${card.caption}`}
              className="group absolute w-[195px] lg:w-[225px] aspect-[9/16] rounded-2xl overflow-hidden border border-white/15 bg-[#111114] shadow-[0_24px_60px_rgba(0,0,0,0.75)] focus-visible:ring-2 focus-visible:ring-white text-left cursor-pointer"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{
                opacity: 1,
                x: baseX + shiftAway,
                y: isHovered ? -22 : baseY,
                rotate: isHovered ? 0 : baseRotate,
                scale: isHovered ? 1.06 : 1,
                zIndex: isHovered ? 30 : 10 + (visibleCards.length - Math.abs(Math.round(offset))),
              }}
              viewport={{ once: true, amount: 0.2 }}
              animate={{
                x: baseX + shiftAway,
                y: isHovered ? -22 : baseY,
                rotate: isHovered ? 0 : baseRotate,
                scale: isHovered ? 1.06 : 1,
                zIndex: isHovered ? 30 : 10 + (visibleCards.length - Math.abs(Math.round(offset))),
              }}
              transition={{
                duration: 0.45,
                delay: hoveredIdx === null ? idx * 0.05 : 0,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <img
                src={card.src}
                alt={card.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-3.5 pt-10">
                <p className="text-xs font-medium tracking-wide text-white/95">
                  {card.caption}
                </p>
                {card.isMockup && (
                  <span className="mt-0.5 inline-block text-[10px] uppercase tracking-widest text-zinc-400">
                    Mockup
                  </span>
                )}
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Mobile Touch-Friendly Card Switcher */}
      <div className="md:hidden">
        <div className="relative mx-auto aspect-[9/16] w-full max-w-[260px] overflow-hidden rounded-2xl border border-white/15 bg-[#111114] shadow-2xl">
          <img
            src={visibleCards[activeMobileIdx].src}
            alt={visibleCards[activeMobileIdx].alt}
            loading="lazy"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent p-4 pt-12">
            <p className="text-sm font-medium text-white">
              {visibleCards[activeMobileIdx].caption}
            </p>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {visibleCards.map((card, idx) => (
            <button
              key={card.src}
              type="button"
              onClick={() => setActiveMobileIdx(idx)}
              className={`rounded-full px-3 py-1.5 text-xs transition-colors ${
                activeMobileIdx === idx
                  ? 'bg-white text-black font-medium'
                  : 'border border-white/15 bg-white/5 text-zinc-300 hover:bg-white/10'
              }`}
            >
              {card.caption}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
