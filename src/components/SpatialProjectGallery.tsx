import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Lock,
  Maximize2,
  Sparkles,
} from 'lucide-react';
import { RESUME_PROJECTS, ResumeProject } from '../data/resume';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';
import { GlitchDecodeText } from './GlitchDecodeText';
import { ScreenshotLightbox } from './ScreenshotLightbox';

const GALLERY_EASE = [0.16, 1, 0.3, 1] as const;

interface VisualPlateProps {
  project: ResumeProject;
  isActive: boolean;
  activeShotIdx: number;
  onInspect: (shotIdx: number) => void;
}

const ProjectVisualPlate: React.FC<VisualPlateProps> = ({
  project,
  isActive,
  activeShotIdx,
  onInspect,
}) => {
  /* ---------------- PHISHLENS — Authentic Dark & Purple Browser Frame ---------------- */
  if (project.visualType === 'phishlens-browser' && project.screenshots?.length) {
    const current = project.screenshots[activeShotIdx] ?? project.screenshots[0];
    return (
      <div className="cinema-plate-host group/plate relative flex h-full w-full flex-col overflow-hidden bg-[#0a0812]">
        {/* Browser window chrome */}
        <div className="flex items-center justify-between gap-2 border-b border-[#8b5cf6]/25 bg-[#120e21] px-3 py-2 sm:px-4">
          <div className="flex min-w-0 items-center gap-2">
            <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-[#ff5f57]/80" />
              <span className="h-2 w-2 rounded-full bg-[#febc2e]/80" />
              <span className="h-2 w-2 rounded-full bg-[#28c840]/80" />
            </div>
            <div className="flex min-w-0 items-center gap-1.5 rounded border border-white/10 bg-[#08060f] px-2 py-0.5 font-mono-label text-[9px] text-[#c4b5fd]/85">
              <Lock className="h-2.5 w-2.5 shrink-0 text-[#a78bfa]" />
              <span className="truncate">{project.browserDomain}</span>
            </div>
          </div>
          {isActive && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onInspect(activeShotIdx);
              }}
              aria-label={`Inspect ${project.title} screenshot`}
              className="inline-flex shrink-0 items-center gap-1 rounded border border-[#a78bfa]/30 bg-[#7c3aed]/20 px-2 py-0.5 font-mono-label text-[8px] uppercase tracking-[0.14em] text-[#e9d5ff] transition-colors hover:bg-[#7c3aed]/50"
            >
              <Maximize2 className="h-2.5 w-2.5" />
              <span className="plate-hide-xs">Inspect</span>
            </button>
          )}
        </div>

        {/* Real PhishLens screenshot */}
        <div
          className="relative flex-1 overflow-hidden bg-[#07060b]"
          onClick={(e) => {
            if (isActive) {
              e.stopPropagation();
              onInspect(activeShotIdx);
            }
          }}
        >
          <img
            src={current.src}
            alt={current.alt}
            width={current.width}
            height={current.height}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-left-top transition-transform duration-700 ease-out group-hover/plate:scale-[1.03]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#08060e]/85 via-[#08060e]/25 to-transparent"
          />
          <div className="pointer-events-none absolute bottom-2 left-3 right-3 flex items-center justify-between font-mono-label text-[9px] uppercase tracking-[0.16em] text-[#e9d5ff]/90">
            <span>{current.label}</span>
            <span className="plate-hide-xs text-[#a78bfa]">Real Screenshot</span>
          </div>
        </div>
      </div>
    );
  }

  /* -------- ADVOCATE PORTFOLIO — Original Ivory, Navy & Gold Browser Frame -------- */
  if (project.visualType === 'advocate-browser' && project.screenshots?.length) {
    const current = project.screenshots[activeShotIdx] ?? project.screenshots[0];
    return (
      <div className="cinema-plate-host group/plate relative flex h-full w-full flex-col overflow-hidden bg-[#f6f3ec]">
        {/* Ivory & Navy Browser Window Chrome preserving project identity */}
        <div className="flex items-center justify-between gap-2 border-b border-[#142038]/12 bg-[#ebe5d8] px-3 py-2 sm:px-4">
          <div className="flex min-w-0 items-center gap-2">
            <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-[#142038]/35" />
              <span className="h-2 w-2 rounded-full bg-[#b08d57]/75" />
              <span className="h-2 w-2 rounded-full bg-[#142038]/25" />
            </div>
            <div className="flex min-w-0 items-center gap-1.5 rounded border border-[#142038]/15 bg-white/85 px-2 py-0.5 font-mono-label text-[9px] text-[#142038]/85">
              <Lock className="h-2.5 w-2.5 shrink-0 text-[#b08d57]" />
              <span className="truncate">{project.browserDomain}</span>
            </div>
          </div>
          {isActive && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onInspect(activeShotIdx);
              }}
              aria-label={`Inspect ${project.title} screenshot`}
              className="inline-flex shrink-0 items-center gap-1 rounded border border-[#142038]/20 bg-[#142038] px-2 py-0.5 font-mono-label text-[8px] uppercase tracking-[0.14em] text-[#f6f3ec] transition-colors hover:bg-[#b08d57]"
            >
              <Maximize2 className="h-2.5 w-2.5" />
              <span className="plate-hide-xs">Inspect</span>
            </button>
          )}
        </div>

        {/* Real Advocate screenshot (ivory, navy & gold preserved accurately) */}
        <div
          className="relative flex-1 overflow-hidden bg-[#f6f3ec]"
          onClick={(e) => {
            if (isActive) {
              e.stopPropagation();
              onInspect(activeShotIdx);
            }
          }}
        >
          <img
            src={current.src}
            alt={current.alt}
            width={current.width}
            height={current.height}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover/plate:scale-[1.03]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#142038]/75 via-[#142038]/20 to-transparent"
          />
          <div className="pointer-events-none absolute bottom-2 left-3 right-3 flex items-center justify-between font-mono-label text-[9px] uppercase tracking-[0.16em] text-[#f6f3ec]">
            <span>{current.label}</span>
            <span className="plate-hide-xs text-[#e6cfa2]">Ivory · Navy · Gold</span>
          </div>
        </div>
      </div>
    );
  }

  /* ---------------- SOLACE+ — 3 Real Mobile UI Screens ---------------- */
  if (project.visualType === 'solace-screens' && project.screenshots?.length) {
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

        <div className="relative z-10 my-auto flex items-center justify-center gap-2 pt-2 sm:gap-4">
          {project.screenshots.map((shot, i) => (
            <button
              key={shot.src}
              type="button"
              onClick={(e) => {
                if (isActive) {
                  e.stopPropagation();
                  onInspect(i);
                }
              }}
              aria-label={`Inspect ${shot.label}`}
              className={`relative overflow-hidden rounded-lg border border-white/20 bg-[#0b0714] shadow-[0_18px_40px_rgba(0,0,0,0.65)] transition-transform duration-500 ${
                i === 1
                  ? 'z-20 w-[34%] -translate-y-1 scale-[1.04] ring-1 ring-[#e9d5ff]/35 sm:w-[30%]'
                  : 'z-10 w-[28%] opacity-90 sm:w-[25%]'
              } ${isActive && i === 0 ? '-rotate-2 hover:rotate-0' : ''} ${
                isActive && i === 2 ? 'rotate-2 hover:rotate-0' : ''
              }`}
            >
              <img
                src={shot.src}
                alt={shot.alt}
                width={shot.width}
                height={shot.height}
                loading="lazy"
                decoding="async"
                className="aspect-[9/17] w-full object-cover object-top"
              />
            </button>
          ))}
        </div>

        <div className="relative z-10 flex items-center justify-between font-mono-label text-[9px] uppercase tracking-[0.18em] text-[#c4b5fd]/65">
          <span>Solace+</span>
          <span>LIVE ON VERCEL</span>
        </div>
      </div>
    );
  }

  /* ---------------- NOVA — Honest Under Development Architecture Preview ---------------- */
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

        <div className="mt-4 grid grid-cols-3 gap-1.5 font-mono-label text-[8px] uppercase tracking-[0.12em] text-[#e9d5ff]/90 sm:mt-5 sm:gap-2 sm:text-[9px]">
          {['Transformer', 'RAG Engine', 'Evaluation'].map((node, i) => (
            <div
              key={node}
              className="relative overflow-hidden rounded border border-[#a78bfa]/30 bg-[#1a0f30]/75 px-2 py-2 backdrop-blur-sm sm:px-2.5 sm:py-2.5"
            >
              <span className="block text-[7px] text-[#a78bfa]/75 sm:text-[8px]">0{i + 1}</span>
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
};

export const SpatialProjectGallery: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeShotMap, setActiveShotMap] = useState<Record<string, number>>({});
  const [lightboxState, setLightboxState] = useState<{
    project: ResumeProject | null;
    index: number;
  }>({ project: null, index: 0 });
  const [direction, setDirection] = useState(1);
  const [flashKey, setFlashKey] = useState(0);
  const dragStartX = useRef<number | null>(null);
  const { isMobile, isTablet, reducedMotion } = useDeviceCapabilities();

  const count = RESUME_PROJECTS.length;
  const activeProject = RESUME_PROJECTS[activeIndex];
  const activeShotIdx = activeShotMap[activeProject.id] ?? 0;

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

  const setProjectShot = (projectId: string, idx: number) => {
    setActiveShotMap((prev) => ({ ...prev, [projectId]: idx }));
  };

  const openLightbox = (project: ResumeProject, shotIdx: number) => {
    if (!project.screenshots?.length) return;
    setLightboxState({ project, index: shotIdx });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (lightboxState.project) return;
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
        {!isMobile && <div className="cinema-shimmer-band absolute inset-0 opacity-30" />}
        <div className="gallery-vault-floor absolute inset-x-0 bottom-0 h-[38%] opacity-75" />
      </div>

      <div className="cinema-container relative z-10">
        {/* Header */}
        <div className="flex flex-col justify-between gap-5 border-b border-[#a78bfa]/15 pb-6 sm:flex-row sm:items-end">
          <div>
            <div className="flex flex-wrap items-baseline gap-3 sm:gap-4">
              <span className="cinema-outline-num font-display font-bold">02</span>
              <span className="font-mono-label text-[10px] uppercase tracking-[0.24em] text-[#c4b5fd] sm:text-[11px]">
                <GlitchDecodeText text="Selected Work // 3D Gallery" />
              </span>
            </div>
            <h2 className="cinema-heading mt-3 font-display font-semibold text-white sm:mt-4">
              Spatial Project Archive.
            </h2>
          </div>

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
          {/* Floating Left Index Rail */}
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
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-3.5 py-2 font-mono-label text-[10px] uppercase tracking-[0.16em] transition-all lg:min-h-0 lg:justify-start lg:rounded-none lg:border-0 lg:bg-transparent lg:px-0 lg:py-0.5 ${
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

          {/* MOBILE (<600px): Swipeable Single-Panel Carousel */}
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
                  className="aspect-[16/11] min-h-[235px] w-full"
                >
                  <ProjectVisualPlate
                    project={activeProject}
                    isActive
                    activeShotIdx={activeShotIdx}
                    onInspect={(shotIdx) => openLightbox(activeProject, shotIdx)}
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          ) : (
            /* TABLET & DESKTOP: 3D Floating Spatial Panels Stage */
            <div
              onPointerDown={handlePointerDown}
              onPointerUp={handlePointerUp}
              className="relative flex h-[350px] w-full select-none touch-pan-y items-center justify-center overflow-visible cursor-grab active:cursor-grabbing md:h-[400px] lg:h-[440px]"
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
                const opacity = isActive ? 1 : absRel === 1 ? 0.52 : 0.14;
                const isAdvocate = project.visualType === 'advocate-browser';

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
                    className={`absolute aspect-[16/10] w-[76%] max-w-[640px] overflow-hidden rounded-[6px] border shadow-[0_30px_90px_rgba(0,0,0,0.85)] transition-[border-color,box-shadow] duration-500 lg:w-[610px] xl:w-[640px] ${
                      isActive
                        ? isAdvocate
                          ? 'border-[#c9a96e]/65 bg-[#f6f3ec] shadow-[0_0_80px_rgba(201,169,110,0.22),0_32px_90px_rgba(0,0,0,0.9)] cursor-pointer'
                          : 'border-[#e9d5ff]/45 bg-[#0c0716] shadow-[0_0_80px_rgba(124,58,237,0.34),0_32px_90px_rgba(0,0,0,0.9)] cursor-pointer'
                        : 'border-[#a78bfa]/18 bg-[#0c0716] hover:border-[#c4b5fd]/45 cursor-pointer'
                    }`}
                  >
                    <ProjectVisualPlate
                      project={project}
                      isActive={isActive}
                      activeShotIdx={activeShotMap[project.id] ?? 0}
                      onInspect={(shotIdx) => openLightbox(project, shotIdx)}
                    />
                  </motion.div>
                );
              })}
            </div>
          )}

          {/* Secondary Interactive Screenshot Gallery Strip (PhishLens, Advocate, Solace+) */}
          {activeProject.screenshots && activeProject.screenshots.length > 0 && (
            <div className="mt-6 border-t border-[#a78bfa]/15 pt-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono-label text-[10px] uppercase tracking-[0.22em] text-[#c4b5fd]/80">
                  Real Screenshots — Click to Preview or Expand
                </p>
                <button
                  type="button"
                  onClick={() => openLightbox(activeProject, activeShotIdx)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#a78bfa]/25 bg-[#140a28]/70 px-3 py-1 font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#e9d5ff] transition-colors hover:border-[#e9d5ff]"
                >
                  <Maximize2 className="h-3 w-3" />
                  <span>Open Lightbox</span>
                </button>
              </div>
              <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
                {activeProject.screenshots.map((shot, sIdx) => {
                  const isCurrentShot = sIdx === activeShotIdx;
                  const isAdv = activeProject.visualType === 'advocate-browser';
                  return (
                    <button
                      key={shot.src}
                      type="button"
                      onClick={() => {
                        setProjectShot(activeProject.id, sIdx);
                        if (isCurrentShot) {
                          openLightbox(activeProject, sIdx);
                        }
                      }}
                      aria-current={isCurrentShot ? 'true' : undefined}
                      className={`group/thumb relative overflow-hidden rounded-md border text-left transition-all ${
                        isCurrentShot
                          ? isAdv
                            ? 'border-[#c9a96e] ring-1 ring-[#c9a96e]/50'
                            : 'border-[#c4b5fd] ring-1 ring-[#8b5cf6]/60'
                          : 'border-white/10 opacity-75 hover:border-white/30 hover:opacity-100'
                      }`}
                    >
                      <div
                        className={`overflow-hidden ${
                          activeProject.visualType === 'solace-screens'
                            ? 'aspect-[9/11] bg-[#0d0818]'
                            : isAdv
                            ? 'aspect-[16/9] bg-[#f6f3ec]'
                            : 'aspect-[16/9] bg-[#08060e]'
                        }`}
                      >
                        <img
                          src={shot.src}
                          alt={shot.alt}
                          width={shot.width}
                          height={shot.height}
                          loading="lazy"
                          decoding="async"
                          className={`h-full w-full transition-transform duration-500 group-hover/thumb:scale-105 ${
                            activeProject.visualType === 'solace-screens'
                              ? 'object-cover object-top'
                              : 'object-cover object-top'
                          }`}
                        />
                      </div>
                      <div className="flex items-center justify-between bg-[#0d0917]/95 px-2.5 py-2 font-mono-label text-[9px] uppercase tracking-[0.12em] text-zinc-200 sm:text-[10px]">
                        <span className="truncate">{shot.label}</span>
                        {isCurrentShot && (
                          <span
                            className={`hidden h-1.5 w-1.5 shrink-0 rounded-full sm:inline-block ${
                              isAdv ? 'bg-[#c9a96e]' : 'bg-[#a78bfa]'
                            }`}
                          />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Reference-style Minimal Bottom Rail */}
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
              <p className="mt-1 font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#a78bfa]/85">
                {activeProject.category}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#c4b5fd]/85">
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

      {/* Full-Screen Accessible Screenshot Lightbox */}
      <ScreenshotLightbox
        project={lightboxState.project}
        index={lightboxState.index}
        onChangeIndex={(next) => setLightboxState((prev) => ({ ...prev, index: next }))}
        onClose={() => setLightboxState({ project: null, index: 0 })}
      />
    </section>
  );
};
