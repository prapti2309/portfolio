import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  RESUME_CORE_AREAS,
  RESUME_SKILLS,
  RESUME_SOFT_SKILLS,
  ResumeSkillCategory,
} from '../data/resume';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';
import { GlitchDecodeText } from './GlitchDecodeText';

const CINEMA_EASE = [0.16, 1, 0.3, 1] as const;

const SkillMatrixCard: React.FC<{
  category: ResumeSkillCategory;
  index: number;
  isHighlighted: boolean;
  canHover: boolean;
  use3D: boolean;
}> = ({ category, index, isHighlighted, canHover, use3D }) => {
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!canHover || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, rotateX: use3D ? 10 : 0 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.6, delay: index * 0.05, ease: CINEMA_EASE }}
      onPointerMove={canHover ? handleMove : undefined}
      onPointerLeave={canHover ? () => setSpot((s) => ({ ...s, active: false })) : undefined}
      className={`group relative overflow-hidden rounded-[6px] border p-5 sm:p-6 transition-all duration-300 ${
        isHighlighted
          ? 'border-[#c4b5fd]/55 bg-[#140a28]/90 shadow-[0_0_36px_rgba(124,58,237,0.2)]'
          : 'border-[#a78bfa]/18 bg-[#0b0616]/85 hover:border-[#c4b5fd]/45'
      }`}
    >
      {canHover && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: spot.active ? 1 : 0,
            background: `radial-gradient(240px circle at ${spot.x}% ${spot.y}%, rgba(167,139,250,0.18), transparent 70%)`,
          }}
        />
      )}

      <div className="relative z-10">
        <div className="flex items-center justify-between gap-2 border-b border-[#a78bfa]/15 pb-3">
          <h3 className="font-mono-label text-[11px] font-medium uppercase tracking-[0.2em] text-[#d8b4fe]">
            <GlitchDecodeText text={category.label} scrambleOnHover={canHover} />
          </h3>
          <span className="font-mono-label text-[10px] tracking-[0.16em] text-[#a78bfa]/65">
            {category.code}
          </span>
        </div>

        <div className="mt-4 flex flex-wrap gap-2 sm:mt-5">
          {category.items.map((item) => (
            <motion.span
              key={item}
              whileHover={canHover ? { y: -2, scale: 1.03 } : undefined}
              transition={{ duration: 0.2 }}
              className="rounded border border-[#a78bfa]/24 bg-[#1a0e32]/70 px-3 py-1.5 font-mono-label text-[11px] text-[#f3e8ff] transition-colors hover:border-[#e9d5ff]/60 hover:bg-[#7c3aed]/35"
            >
              {item}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export const SkillsSection: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('all');
  const { isMobile, canHover, reducedMotion } = useDeviceCapabilities();
  const use3D = !isMobile && !reducedMotion;

  return (
    <section
      id="skills"
      aria-label="Technical Skills Visualisation"
      className="cinema-section-pad relative overflow-x-clip overflow-y-hidden border-t border-[#a78bfa]/15 bg-[#05030b]"
    >
      {/* Animated Perspective Technical Grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="cinema-wire-grid cinema-grid-pulse absolute -inset-x-[15%] bottom-[-15%] h-[85%] opacity-45"
          style={
            use3D
              ? {
                  transform: 'perspective(760px) rotateX(48deg)',
                  transformOrigin: 'center bottom',
                }
              : undefined
          }
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_62%_50%_at_50%_24%,rgba(124,58,237,0.18),rgba(5,3,11,0.92)_74%)]" />
        <div className="crt-scanlines absolute inset-0 opacity-30" />
      </div>

      <div className="cinema-container relative z-10">
        {/* Header & Touch-Friendly Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: CINEMA_EASE }}
          className="flex flex-col justify-between gap-6 border-b border-[#a78bfa]/18 pb-7 lg:flex-row lg:items-end"
        >
          <div>
            <div className="flex flex-wrap items-baseline gap-3 sm:gap-4">
              <span className="cinema-outline-num font-display font-bold">
                03
              </span>
              <span className="font-mono-label text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#c4b5fd]">
                <GlitchDecodeText text="Skills // Technical Grid" />
              </span>
            </div>
            <h2 className="cinema-heading mt-3 font-display font-semibold text-white sm:mt-4">
              Technical foundation.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Highlight skill category"
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedId === 'all'}
              onClick={() => setSelectedId('all')}
              className={`min-h-[44px] sm:min-h-[38px] rounded-full border px-4 py-2 font-mono-label text-[10px] uppercase tracking-[0.16em] transition-all ${
                selectedId === 'all'
                  ? 'border-[#e9d5ff] bg-[#7c3aed]/35 text-white'
                  : 'border-white/12 bg-white/[0.03] text-zinc-400 hover:border-[#c4b5fd]/40 hover:text-white'
              }`}
            >
              All
            </button>
            {RESUME_SKILLS.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selectedId === cat.id}
                onClick={() => setSelectedId(cat.id)}
                className={`min-h-[44px] sm:min-h-[38px] rounded-full border px-4 py-2 font-mono-label text-[10px] uppercase tracking-[0.16em] transition-all ${
                  selectedId === cat.id
                    ? 'border-[#e9d5ff] bg-[#7c3aed]/35 text-white'
                    : 'border-white/12 bg-white/[0.03] text-zinc-400 hover:border-[#c4b5fd]/40 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Technical Skill Cards Matrix (no progress bars / no invented percentages) */}
        <div
          className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3"
          style={use3D ? { perspective: '1200px' } : undefined}
        >
          {RESUME_SKILLS.map((cat, idx) => (
            <SkillMatrixCard
              key={cat.id}
              category={cat}
              index={idx}
              isHighlighted={selectedId === cat.id}
              canHover={canHover}
              use3D={use3D}
            />
          ))}

          <motion.div
            initial={{ opacity: 0, y: 20, rotateX: use3D ? 10 : 0 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.6, delay: RESUME_SKILLS.length * 0.05, ease: CINEMA_EASE }}
            className="rounded-[6px] border border-[#c084fc]/28 bg-[linear-gradient(155deg,rgba(46,16,101,0.45),rgba(11,6,22,0.92))] p-5 sm:p-6"
          >
            <div className="flex items-center justify-between gap-2 border-b border-[#a78bfa]/18 pb-3">
              <h3 className="font-mono-label text-[11px] font-medium uppercase tracking-[0.2em] text-[#e9d5ff]">
                Core Areas
              </h3>
              <span className="font-mono-label text-[10px] tracking-[0.16em] text-[#c4b5fd]/65">
                SYS.06
              </span>
            </div>
            <div className="mt-4 flex flex-wrap gap-2 sm:mt-5">
              {RESUME_CORE_AREAS.map((area) => (
                <span
                  key={area}
                  className="rounded border border-[#e9d5ff]/25 bg-[#7c3aed]/18 px-3 py-1.5 font-mono-label text-[11px] text-white"
                >
                  {area}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Soft Skills Minimal Rail */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: CINEMA_EASE }}
          className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#a78bfa]/15 pt-6 font-mono-label text-[10px] uppercase tracking-[0.18em] text-zinc-400"
        >
          <span className="text-[#c4b5fd]/85">Strengths //</span>
          {RESUME_SOFT_SKILLS.map((skill, idx) => (
            <React.Fragment key={skill}>
              <span>{skill}</span>
              {idx < RESUME_SOFT_SKILLS.length - 1 && (
                <span aria-hidden="true" className="text-[#a78bfa]/40">
                  ·
                </span>
              )}
            </React.Fragment>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
