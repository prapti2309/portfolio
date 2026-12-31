import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  RESUME_CORE_AREAS,
  RESUME_SKILLS,
  RESUME_SOFT_SKILLS,
} from '../data/resume';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';
import { GlitchDecodeText } from './GlitchDecodeText';

const CINEMA_EASE = [0.16, 1, 0.3, 1] as const;

interface ToolKey {
  id: string;
  label: string;
  short: string;
  group: string;
  code: string;
  row: number;
}

// Flatten Prapti's exact resume skills into a 4-row 3D mechanical keyboard deck
const KEY_ROWS: ToolKey[][] = [
  RESUME_SKILLS[0].items.map((item, i) => ({
    id: `prog-${i}`,
    label: item,
    short: item.replace('JavaScript', 'JS').replace('TypeScript', 'TS'),
    group: RESUME_SKILLS[0].label,
    code: RESUME_SKILLS[0].code,
    row: 0,
  })),
  RESUME_SKILLS[1].items.slice(0, 6).map((item, i) => ({
    id: `aiml-${i}`,
    label: item,
    short: item.replace('Scikit-learn', 'Sklearn').replace('Generative AI', 'GenAI'),
    group: RESUME_SKILLS[1].label,
    code: RESUME_SKILLS[1].code,
    row: 1,
  })),
  [
    ...RESUME_SKILLS[1].items.slice(6).map((item, i) => ({
      id: `aiml2-${i}`,
      label: item,
      short: item.replace('Logistic Regression', 'LogReg'),
      group: RESUME_SKILLS[1].label,
      code: RESUME_SKILLS[1].code,
      row: 2,
    })),
    ...RESUME_SKILLS[2].items.slice(0, 4).map((item, i) => ({
      id: `web-${i}`,
      label: item,
      short: item.replace('.js', ''),
      group: RESUME_SKILLS[2].label,
      code: RESUME_SKILLS[2].code,
      row: 2,
    })),
  ],
  [
    ...RESUME_SKILLS[2].items.slice(4).map((item, i) => ({
      id: `web2-${i}`,
      label: item,
      short: item,
      group: RESUME_SKILLS[2].label,
      code: RESUME_SKILLS[2].code,
      row: 3,
    })),
    ...RESUME_SKILLS[3].items.map((item, i) => ({
      id: `db-${i}`,
      label: item,
      short: item.replace('PostgreSQL', 'Postgres'),
      group: RESUME_SKILLS[3].label,
      code: RESUME_SKILLS[3].code,
      row: 3,
    })),
    ...RESUME_SKILLS[4].items.slice(0, 3).map((item, i) => ({
      id: `tool-${i}`,
      label: item,
      short: item,
      group: RESUME_SKILLS[4].label,
      code: RESUME_SKILLS[4].code,
      row: 3,
    })),
  ],
];

const ALL_KEYS: ToolKey[] = KEY_ROWS.flat();

/**
 * Recreates Reference Video Sequence 3 (00:08.5–00:11.5):
 * "Every key is a tool I ship with."
 * Interactive 3D perspective mechanical keyboard deck where hovering or tapping
 * physically depresses the keycap and updates the live tool readout.
 */
export const SkillsSection: React.FC = () => {
  const [activeKey, setActiveKey] = useState<ToolKey>(ALL_KEYS[0]);
  const { isMobile, isTablet, reducedMotion } = useDeviceCapabilities();
  const use3D = !isMobile && !reducedMotion;

  return (
    <section
      id="skills"
      aria-label="Technical Skills Interactive Keyboard"
      className="cinema-section-pad relative overflow-x-clip overflow-y-hidden border-t border-[#a78bfa]/15 bg-[#05030b]"
    >
      {/* Perspective dark studio floor grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="cinema-wire-grid cinema-grid-pulse absolute -inset-x-[15%] bottom-[-18%] h-[82%] opacity-40"
          style={
            use3D
              ? { transform: 'perspective(760px) rotateX(52deg)', transformOrigin: 'center bottom' }
              : undefined
          }
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_62%_50%_at_65%_42%,rgba(124,58,237,0.22),rgba(5,3,11,0.94)_74%)]" />
        <div className="crt-scanlines absolute inset-0 opacity-28" />
      </div>

      <div className="cinema-container relative z-10">
        {/* Section Index */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: CINEMA_EASE }}
          className="mb-8 flex items-baseline gap-4 border-b border-[#a78bfa]/18 pb-5 sm:mb-12"
        >
          <span className="cinema-outline-num font-display font-bold">03</span>
          <span className="font-mono-label text-[10px] uppercase tracking-[0.24em] text-[#c4b5fd] sm:text-[11px]">
            <GlitchDecodeText text="The Toolkit // Interactive Deck" />
          </span>
        </motion.div>

        {/* Reference 2-Column Stage: Headline + Live Readout Left | 3D Keyboard Right */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* LEFT: Statement Headline & Dynamic Active Key Readout */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-[clamp(2rem,4.5vw,3.6rem)] font-bold leading-[1.02] tracking-[-0.04em] text-white">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={reducedMotion ? { y: 0 } : { y: '105%' }}
                  whileInView={{ y: '0%' }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.72, ease: CINEMA_EASE }}
                  className="block"
                >
                  Every key
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={reducedMotion ? { y: 0 } : { y: '105%' }}
                  whileInView={{ y: '0%' }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.72, delay: 0.1, ease: CINEMA_EASE }}
                  className="block text-[#c4b5fd]/90"
                >
                  is a tool I ship with.
                </motion.span>
              </span>
            </h2>

            {/* Live Selected Key Readout (matches reference 00:10.0) */}
            <div className="mt-8 min-h-[124px] rounded-xl border border-[#a78bfa]/25 bg-[#0c0718]/88 p-5 backdrop-blur-sm sm:p-6">
              <div className="flex items-center justify-between font-mono-label text-[10px] uppercase tracking-[0.2em] text-[#a78bfa]/80">
                <span>Hover or tap a key</span>
                <span>{activeKey.code}</span>
              </div>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeKey.id}
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: CINEMA_EASE }}
                  className="mt-3"
                >
                  <p className="font-display text-2xl font-bold text-white sm:text-3xl">
                    {activeKey.label}
                  </p>
                  <p className="mt-1 font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#c4b5fd]">
                    Category // {activeKey.group}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Extra Tools & Core Areas summary */}
            <div className="mt-6 flex flex-wrap gap-1.5">
              {RESUME_SKILLS[4].items.slice(3).map((tool) => (
                <span
                  key={tool}
                  className="rounded border border-[#a78bfa]/25 bg-[#160b29]/75 px-2.5 py-1 font-mono-label text-[10px] text-[#e9d5ff]"
                >
                  {tool}
                </span>
              ))}
              {RESUME_CORE_AREAS.slice(0, 4).map((area) => (
                <span
                  key={area}
                  className="rounded border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono-label text-[10px] text-zinc-300"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>

          {/* RIGHT: 3D Perspective Mechanical Keyboard Deck */}
          <div
            className="lg:col-span-7"
            style={use3D ? { perspective: '1150px' } : undefined}
          >
            <motion.div
              initial={
                reducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, rotateX: use3D ? 34 : 0, y: 24 }
              }
              whileInView={{
                opacity: 1,
                rotateX: use3D ? (isTablet ? 14 : 24) : 0,
                rotateZ: use3D && !isTablet ? -2 : 0,
                y: 0,
              }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, ease: CINEMA_EASE }}
              style={use3D ? { transformStyle: 'preserve-3d' } : undefined}
              className="mx-auto w-full max-w-[660px] rounded-2xl border border-[#c4b5fd]/25 bg-[linear-gradient(160deg,#181028_0%,#0c0816_58%,#07040e_100%)] p-3 shadow-[0_36px_90px_rgba(0,0,0,0.85),0_0_60px_rgba(124,58,237,0.2)] sm:p-5"
            >
              <div className="space-y-2 sm:space-y-2.5">
                {KEY_ROWS.map((row, rIdx) => (
                  <div
                    key={rIdx}
                    className="grid gap-1.5 sm:gap-2"
                    style={{
                      gridTemplateColumns: `repeat(${isMobile ? Math.min(row.length, 4) : row.length}, minmax(0, 1fr))`,
                    }}
                  >
                    {row.map((key) => {
                      const isActive = activeKey.id === key.id;
                      return (
                        <motion.button
                          key={key.id}
                          type="button"
                          onMouseEnter={() => setActiveKey(key)}
                          onFocus={() => setActiveKey(key)}
                          onClick={() => setActiveKey(key)}
                          animate={{
                            y: isActive ? 3 : 0,
                            scale: isActive ? 0.97 : 1,
                          }}
                          transition={{ duration: 0.14 }}
                          aria-pressed={isActive}
                          className={`group relative flex min-h-[46px] flex-col items-center justify-center rounded-lg border px-1.5 py-2 text-center font-mono-label transition-colors sm:min-h-[58px] ${
                            isActive
                              ? 'border-[#e9d5ff] bg-[linear-gradient(180deg,#8b5cf6_0%,#5b21b6_100%)] text-white shadow-[0_1px_0_#2e1065,0_0_24px_rgba(167,139,250,0.65)]'
                              : 'border-[#a78bfa]/25 bg-[linear-gradient(180deg,#1f1535_0%,#120b21_100%)] text-[#e9d5ff]/90 shadow-[0_4px_0_#07040e,0_5px_12px_rgba(0,0,0,0.6)] hover:border-[#c4b5fd]/65 hover:text-white'
                          }`}
                        >
                          <span className="truncate w-full text-[9px] font-medium uppercase tracking-[0.06em] sm:text-[10px]">
                            {key.short}
                          </span>
                          <span
                            className={`mt-1 h-0.5 w-3 rounded-full transition-colors ${
                              isActive ? 'bg-white' : 'bg-[#a78bfa]/35 group-hover:bg-[#c4b5fd]'
                            }`}
                          />
                        </motion.button>
                      );
                    })}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Soft Skills Minimal Rail */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: CINEMA_EASE }}
          className="mt-14 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#a78bfa]/15 pt-6 font-mono-label text-[10px] uppercase tracking-[0.18em] text-zinc-400"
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
