import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { RESUME_PROJECTS, ResumeProject } from '../data/resume';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';
import { GlitchDecodeText } from './GlitchDecodeText';

const GALLERY_EASE = [0.16, 1, 0.3, 1] as const;

const SHOT_DIMS: Record<string, { w: number; h: number }> = {
  '/images/projects/solace-plus/solace-home.png': { w: 430, h: 1550 },
  '/images/projects/solace-plus/solace-mood-checkin.png': { w: 430, h: 1530 },
  '/images/projects/solace-plus/solace-companion.png': { w: 445, h: 1550 },
};

const ProjectVisualPlate: React.FC<{ project: ResumeProject; isActive: boolean }> = ({
  project,
  isActive,
}) => {
  if (project.visualType === 'solace-screens' && project.screenshots) {
    return (
      <div className="cinema-plate-host relative flex h-full w-full flex-col justify-between overflow-hidden bg-[linear-gradient(155deg,#1d1236_0%,#0f091d_52%,#090512_100%)] p-4 sm:p-6 plate-pad">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 left-1/2 h-44 w-[80%] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(233,213,255,0.28),transparent_72%)] blur-2xl"
        />
        <div className="relative z-10 flex items-center justify-between gap-2 font-mono-label text-[9px] uppercase tracking-[0.2em] text-[#e9d5ff]/75">
          <span>{project.number} // WELLNESS</span>
          <span className="plate-hide-xs">REAL UI SCREENS</span>
        </div>

        <div className="relative z-10 my-auto flex items-center justify-center gap-2 sm:gap-4 pt-2">
          {project.screenshots.map((shot, i) => {
            const dims = SHOT_DIMS[shot.src] ?? { w: 430, h: 1550 };
            return (
              <div
                key={shot.src}
                className={`relative overflow-hidden rounded-lg border border-white/20 bg-[#0b0714] shadow-[0_18px_40px_rgba(0,0,0,0.65)] transition-transform duration-500 ${
                  i === 1
                    ? 'z-20 w-[34%] -translate-y-1 scale-[1.04] ring-1 ring-[#e9d5ff]/35 sm:w-[30%]'
                    : 'z-10 w-[28%] opacity-90 sm:w-[25%]'
                } ${isActive && i === 0 ? '-rotate-2' : ''} ${isActive && i === 2 ? 'rotate-2' : ''}`}
              >
                <img
                  src={shot.src}
                  alt={shot.alt}
                  width={dims.w}
                  height={dims.h}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[9/17] w-full object-cover object-top"
                />
              </div>
            );
          })}
        </div>

        <div className="relative z-10 flex items-center justify-between font-mono-label text-[9px] uppercase tracking-[0.18em] text-[#c4b5fd]/65">
          <span>Solace+</span>
          <span>LIVE ON VERCEL</span>
        </div>
      </div>
    );
  }

  if (project.visualType === 'nova-architecture') {
    return (
      <div className="cinema-plate-host relative flex h-full w-full flex-col justify-between overflow-hidden bg-[linear-gradient(155deg,#1b0d33_0%,#0c0618_55%,#06030d_100%)] p-5 sm:p-7 plate-pad">
        <div className="cinema-wire-grid-fine pointer-events-none absolute inset-0 opacity-65" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 right-6 h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(167,139,250,0.32),transparent_70%)] blur-2xl"
        />
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono-label text-[9px] uppercase tracking-[0.2em] text-[#c4b5fd]/80">
            {project.number} // HYBRID LLM
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/35 bg-amber-300/10 px-2.5 py-0.5 font-mono-label text-[9px] uppercase tracking-[0.14em] text-amber-200">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
            Under Development
          </span>
        </div>

        <div className="relative z-10 my-auto py-3">
          <p className="plate-title font-display text-3xl font-bold tracking-[-0.04em] text-white sm:text-5xl">
            NOVA
          </p>
          <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-[#c4b5fd]/85 sm:text-sm">
            Custom Transformer · Compact Open-Weight Models · Document RAG
          </p>

          <div className="mt-4 grid grid-cols-3 gap-1.5 sm:mt-5 sm:gap-2 font-mono-label text-[8px] sm:text-[9px] uppercase tracking-[0.12em] text-[#e9d5ff]/90">
            {['Transformer', 'RAG Engine', 'Evaluation'].map((node, i) => (
              <div
                key={node}
                className="relative overflow-hidden rounded border border-[#a78bfa]/30 bg-[#1a0f30]/75 px-2 py-2 sm:px-2.5 sm:py-2.5 backdrop-blur-sm"
              >
                <span className="block text-[7px] sm:text-[8px] text-[#a78bfa]/75">0{i + 1}</span>
                <span className="mt-0.5 block truncate">{node}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between gap-2 font-mono-label text-[9px] uppercase tracking-[0.16em] text-zinc-400">
          <span className="truncate">Python · PyTorch · FastAPI</span>
          <span className="plate-hide-xs text-[#c4b5fd]/75">Architecture Preview</span>
        </div>
      </div>
    );
  }

  if (project.visualType === 'phishlens-matrix') {
    return (
      <div className="cinema-plate-host relative flex h-full w-full flex-col justify-between overflow-hidden bg-[linear-gradient(155deg,#1d0e33_0%,#0b0617_55%,#05030b_100%)] p-5 sm:p-7 plate-pad">
        <div className="cinema-wire-grid-fine pointer-events-none absolute inset-0 opacity-60" />
        <div className="cinema-scan-sweep pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-transparent via-[#c084fc]/18 to-transparent" />
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 font-mono-label text-[9px] uppercase tracking-[0.2em] text-[#d8b4fe]/80">
          <span>{project.number} // THREAT DETECTION</span>
          <span className="rounded-full border border-[#c084fc]/35 bg-[#c084fc]/12 px-2.5 py-0.5 text-[#e9d5ff]">
            NLP + ML
          </span>
        </div>

        <div className="relative z-10 my-auto py-3">
          <p className="plate-title font-display text-3xl font-bold tracking-[-0.04em] text-white sm:text-5xl">
            PhishLens
          </p>
          <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-[#d8b4fe]/85 sm:text-sm">
            Explainable AI classification for suspicious &amp; spam messages.
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5 sm:mt-5 font-mono-label text-[8px] sm:text-[9px] uppercase tracking-[0.12em] text-[#e9d5ff]/90">
            {['TF-IDF', 'Logistic Regression', 'Streamlit', 'SQLite'].map((tag) => (
              <span
                key={tag}
                className="rounded border border-[#c084fc]/28 bg-[#1f1038]/75 px-2 py-1 sm:px-2.5 sm:py-1.5"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between gap-2 font-mono-label text-[9px] uppercase tracking-[0.16em] text-zinc-400">
          <span className="truncate">Scikit-learn · Pandas</span>
          <span className="plate-hide-xs text-[#d8b4fe]/85">LIVE DEMO</span>
        </div>
      </div>
    );
  }

  return (
    <div className="cinema-plate-host relative flex h-full w-full flex-col justify-between overflow-hidden bg-[linear-gradient(155deg,#12102a_0%,#090814_55%,#04040a_100%)] p-5 sm:p-7 plate-pad">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-14 left-1/3 h-48 w-64 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(147,197,253,0.18),transparent_72%)] blur-2xl"
      />
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 font-mono-label text-[9px] uppercase tracking-[0.2em] text-[#bfdbfe]/80">
        <span>{project.number} // LEGAL TEMPLATE</span>
        <span className="rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-0.5 text-[#e2e8f0]">
          Responsive Web
        </span>
      </div>

      <div className="relative z-10 my-auto py-3">
        <p className="plate-title font-display text-2xl font-bold leading-tight tracking-[-0.035em] text-white sm:text-4xl">
          Advocate Portfolio
          <span className="block text-[#c4b5fd]/80">Template</span>
        </p>
        <div className="mt-4 grid grid-cols-2 gap-1.5 sm:mt-5 sm:gap-2 border-t border-white/10 pt-3 sm:pt-4 font-mono-label text-[8px] sm:text-[9px] uppercase tracking-[0.14em] text-zinc-300">
          <span>• Profile</span>
          <span>• Practice Areas</span>
          <span>• Experience</span>
          <span>• Contact Paths</span>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between gap-2 font-mono-label text-[9px] uppercase tracking-[0.16em] text-zinc-400">
        <span className="truncate">UI/UX · Responsive Layout</span>
        <span className="plate-hide-xs text-[#bfdbfe]/85">LIVE DEMO</span>
      </div>
    </div>
  );
};

export const SpatialProjectGallery: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [flashKey, setFlashKey] = useState(0);
  const dragStartX = useRef<number | null>(null);
  const { isMobile, isTablet, reducedMotion } = useDeviceCapabilities();

  const count = RESUME_PROJECTS.length;
  const activeProject = RESUME_PROJECTS[activeIndex];

  // Scroll-driven 3D perspective camera entry (desktop & tablet only)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'center center'],
  });
  const stageRotateX = useTransform(scrollYProgress, [0, 1], [isTablet ? 6 : 12, 0]);
  const stageScale = useTransform(scrollYProgress, [0, 1], [isTablet ? 0.96 : 0.92, 1]);
  const stageY = useTransform(scrollYProgress, [0, 1], [isTablet ? 20 : 38, 0]);

  const selectProject = (nextIdx: number) => {
    const wrapped = ((nextIdx % count) + count) % count;
    if (wrapped === activeIndex) return;
    setDirection(nextIdx > activeIndex ? 1 : -1);
    setActiveIndex(wrapped);
    setFlashKey((k) => k + 1);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      selectProject(activeIndex + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      selectProject(activeIndex - 1);
    }
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (dragStartX.current === null) return;
    const dx = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(dx) > 40) {
      selectProject(dx < 0 ? activeIndex + 1 : activeIndex - 1);
    }
  };

  const stagePerspective = isTablet ? '1100px' : '1450px';
  const offsetPct = isTablet ? 74 : 86;
  const depthZ = isTablet ? 120 : 190;
  const maxRotY = isTablet ? 16 : 24;

  return (
    <section
      id="work"
      ref={sectionRef}
      tabIndex={-1}
      onKeyDown={handleKeyDown}
      aria-label="Selected Work 3D Spatial Gallery"
      className="cinema-section-pad relative overflow-x-clip overflow-y-hidden border-t border-[#a78bfa]/15 bg-[#05030a]"
    >
      {/* Overhead Vaulted Violet Atmospheric Lighting */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_48%_at_50%_18%,rgba(124,58,237,0.22)_0%,rgba(28,11,54,0.45)_44%,#05030a_82%)]" />
        <div className="hidden md:block absolute top-0 left-[18%] h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(196,181,253,0.12),transparent_70%)] blur-2xl" />
        <div className="hidden md:block absolute top-0 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(233,213,255,0.16),transparent_70%)] blur-3xl" />
        <div className="hidden md:block absolute top-0 right-[18%] h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(196,181,253,0.12),transparent_70%)] blur-2xl" />
        {!isMobile && (
          <div className="cinema-shimmer-band absolute inset-0 opacity-30" />
        )}
        <div className="gallery-vault-floor absolute inset-x-0 bottom-0 h-[38%] opacity-75" />
      </div>

      <div className="cinema-container relative z-10">
        {/* Header with Fluid Outlined Section Number */}
        <div className="flex flex-col justify-between gap-5 border-b border-[#a78bfa]/15 pb-6 sm:flex-row sm:items-end">
          <div>
            <div className="flex flex-wrap items-baseline gap-3 sm:gap-4">
              <span className="cinema-outline-num font-display font-bold">
                02
              </span>
              <span className="font-mono-label text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#c4b5fd]">
                <GlitchDecodeText text="Selected Work // 3D Gallery" />
              </span>
            </div>
            <h2 className="cinema-heading mt-3 font-display font-semibold text-white sm:mt-4">
              Spatial Project Archive.
            </h2>
          </div>

          {/* 44px+ Touch-Friendly Prev / Next Controls */}
          <div className="flex items-center gap-3">
            <span className="font-mono-label text-[11px] tracking-[0.2em] text-[#c4b5fd]/85">
              {activeProject.number} / 0{count}
            </span>
            <button
              type="button"
              onClick={() => selectProject(activeIndex - 1)}
              aria-label="Previous project"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#c4b5fd]/25 bg-[#120921]/85 text-white transition-all hover:border-[#e9d5ff] hover:bg-[#7c3aed]/30 active:scale-95"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => selectProject(activeIndex + 1)}
              aria-label="Next project"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#c4b5fd]/25 bg-[#120921]/85 text-white transition-all hover:border-[#e9d5ff] hover:bg-[#7c3aed]/30 active:scale-95"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <motion.div
          style={
            reducedMotion || isMobile
              ? undefined
              : {
                  rotateX: stageRotateX,
                  scale: stageScale,
                  y: stageY,
                  transformPerspective: 1400,
                }
          }
          className="relative mt-8 lg:mt-12"
        >
          {/* Floating Left Index Rail (desktop overlay left, touch pills mobile/tablet) */}
          <div className="mb-5 flex flex-wrap gap-2 lg:absolute lg:left-0 lg:top-6 lg:z-30 lg:mb-0 lg:flex-col lg:gap-2">
            <p className="hidden font-mono-label text-[10px] uppercase tracking-[0.24em] text-[#c4b5fd]/60 lg:mb-1 lg:block">
              Selected Work
            </p>
            {RESUME_PROJECTS.map((proj, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => selectProject(idx)}
                  aria-current={isCurrent ? 'true' : undefined}
                  className={`inline-flex min-h-[44px] lg:min-h-0 items-center gap-2 rounded-full border px-3.5 py-2 font-mono-label text-[10px] uppercase tracking-[0.16em] transition-all lg:justify-start lg:rounded-none lg:border-0 lg:bg-transparent lg:px-0 lg:py-0.5 ${
                    isCurrent
                      ? 'border-[#c4b5fd]/65 bg-[#7c3aed]/28 text-white lg:text-white'
                      : 'border-white/12 bg-white/[0.03] text-zinc-400 hover:text-[#e9d5ff] lg:text-zinc-500'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full transition-all ${
                      isCurrent ? 'bg-[#e9d5ff] shadow-[0_0_8px_#c084fc]' : 'bg-zinc-600'
                    }`}
                  />
                  <span>
                    {proj.number} {proj.shortTitle}
                  </span>
                </button>
              );
            })}
          </div>

          {/* MOBILE (<600px): Clean Swipeable Single-Panel Carousel (zero overflow) */}
          {isMobile ? (
            <div
              onPointerDown={handlePointerDown}
              onPointerUp={handlePointerUp}
              className="relative w-full overflow-hidden rounded-[6px] border border-[#e9d5ff]/35 bg-[#0c0716] shadow-[0_18px_50px_rgba(0,0,0,0.85)] touch-pan-y"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeProject.id}
                  initial={
                    reducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, x: direction > 0 ? 36 : -36, scale: 0.98 }
                  }
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={
                    reducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, x: direction > 0 ? -36 : 36, scale: 0.98 }
                  }
                  transition={{ duration: reducedMotion ? 0.1 : 0.34, ease: GALLERY_EASE }}
                  className="aspect-[16/11] min-h-[240px] w-full"
                >
                  <ProjectVisualPlate project={activeProject} isActive />
                </motion.div>
              </AnimatePresence>
              <div
                aria-hidden="true"
                className="crt-scanlines pointer-events-none absolute inset-0 opacity-25"
              />
            </div>
          ) : (
            /* TABLET & DESKTOP: 3D Floating Spatial Panels Stage */
            <div
              onPointerDown={handlePointerDown}
              onPointerUp={handlePointerUp}
              className="relative flex h-[340px] w-full items-center justify-center overflow-visible md:h-[390px] lg:h-[430px] select-none touch-pan-y cursor-grab active:cursor-grabbing"
              style={{ perspective: stagePerspective, transformStyle: 'preserve-3d' }}
            >
              {!reducedMotion && (
                <div
                  key={flashKey}
                  aria-hidden="true"
                  className="cinema-switch-flash pointer-events-none absolute inset-x-0 top-1/2 z-40 h-20 -translate-y-1/2 bg-[repeating-linear-gradient(0deg,rgba(233,213,255,0.16)_0px,transparent_2px,rgba(124,58,237,0.14)_4px)] opacity-0"
                />
              )}

              {RESUME_PROJECTS.map((project, idx) => {
                let rel = idx - activeIndex;
                if (rel > count / 2) rel -= count;
                if (rel < -count / 2) rel += count;
                const absRel = Math.abs(rel);
                const isActive = rel === 0;

                const txPercent = rel * offsetPct;
                const tz = isActive ? 36 : -absRel * depthZ;
                const rotateY =
                  rel === 0 ? 0 : Math.max(-34, Math.min(34, -rel * maxRotY));
                const scale = isActive ? 1 : absRel === 1 ? 0.78 : 0.62;
                const opacity = isActive ? 1 : absRel === 1 ? 0.5 : 0.14;

                return (
                  <motion.div
                    key={project.id}
                    onClick={() => !isActive && selectProject(idx)}
                    role={isActive ? 'region' : 'button'}
                    aria-label={`${project.title}${project.status ? ` (${project.status})` : ''}`}
                    animate={{
                      x: `${txPercent}%`,
                      z: tz,
                      rotateY,
                      scale,
                      opacity,
                    }}
                    transition={{
                      duration: reducedMotion ? 0.1 : 0.72,
                      ease: GALLERY_EASE,
                    }}
                    style={{
                      zIndex: isActive ? 25 : 20 - absRel * 5,
                      transformStyle: 'preserve-3d',
                    }}
                    className={`absolute aspect-[16/10] w-[76%] max-w-[620px] overflow-hidden rounded-[4px] border bg-[#0c0716] shadow-[0_30px_90px_rgba(0,0,0,0.85)] transition-[border-color,box-shadow] duration-500 lg:w-[600px] xl:w-[620px] ${
                      isActive
                        ? 'border-[#e9d5ff]/45 shadow-[0_0_80px_rgba(124,58,237,0.34),0_32px_90px_rgba(0,0,0,0.9)] cursor-default'
                        : 'border-[#a78bfa]/18 hover:border-[#c4b5fd]/45 cursor-pointer'
                    }`}
                  >
                    <ProjectVisualPlate project={project} isActive={isActive} />
                    <div
                      aria-hidden="true"
                      className="crt-scanlines pointer-events-none absolute inset-0 opacity-30"
                    />
                  </motion.div>
                );
              })}
            </div>
          )}

          {/* Reference-style Minimal Bottom Rail (accessible live region) */}
          <div
            aria-live="polite"
            className="mt-8 grid grid-cols-1 gap-6 border-t border-[#a78bfa]/18 pt-6 md:grid-cols-12 md:items-start"
          >
            <div className="md:col-span-3">
              <p className="font-mono-label text-[9px] uppercase tracking-[0.24em] text-[#c4b5fd]/65">
                Project
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-semibold text-white">
                <GlitchDecodeText key={activeProject.id} text={activeProject.title} />
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#c4b5fd]/85">
                {activeProject.subtitle}
              </p>
              {activeProject.status === 'Under Development' && (
                <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-amber-300/35 bg-amber-300/10 px-2.5 py-1 font-mono-label text-[9px] uppercase tracking-[0.16em] text-amber-200">
                  <Sparkles className="h-3 w-3" />
                  Under Development
                </span>
              )}
            </div>

            <div className="md:col-span-6">
              <p className="font-mono-label text-[9px] uppercase tracking-[0.24em] text-[#c4b5fd]/65">
                Info
              </p>
              <p className="mt-1.5 max-w-prose text-sm leading-relaxed text-[#d4d4e8]">
                {activeProject.description}
              </p>
              <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-zinc-400">
                {activeProject.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#a78bfa]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {activeProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-[#a78bfa]/25 bg-[#160b29]/80 px-2.5 py-1 font-mono-label text-[10px] text-[#e9d5ff]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              {activeProject.liveUrl && (
                <div className="mt-5">
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#e9d5ff]/45 bg-[#7c3aed]/25 px-6 py-2.5 font-mono-label text-[11px] uppercase tracking-[0.18em] text-white transition-all hover:bg-[#e9d5ff] hover:text-[#07040e] sm:w-auto"
                  >
                    <span>Open Live Demo</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              )}
            </div>

            <div className="md:col-span-3 md:flex md:flex-col md:items-end">
              <p className="font-mono-label text-[9px] uppercase tracking-[0.24em] text-[#c4b5fd]/65">
                Jump To Panel
              </p>
              <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4 md:grid-cols-2">
                {RESUME_PROJECTS.map((proj, idx) => {
                  const isCurrent = idx === activeIndex;
                  return (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => selectProject(idx)}
                      aria-current={isCurrent ? 'true' : undefined}
                      aria-label={`View ${proj.title}`}
                      className={`group flex min-h-[44px] flex-col items-start justify-center rounded border px-3 py-2 text-left transition-all ${
                        isCurrent
                          ? 'border-[#e9d5ff] bg-[#7c3aed]/30 text-white shadow-[0_0_20px_rgba(124,58,237,0.28)]'
                          : 'border-white/10 bg-[#0d0818] text-zinc-400 hover:border-[#c4b5fd]/45 hover:text-white'
                      }`}
                    >
                      <span className="font-mono-label text-[9px] text-[#c4b5fd]/75">
                        {proj.number}
                      </span>
                      <span className="mt-0.5 truncate font-display text-[11px] font-medium">
                        {proj.shortTitle}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
