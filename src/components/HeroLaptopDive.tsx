import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpLeft,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';
import { MagneticButton } from './MagneticButton';
import '../styles/hero-cinema.css';

type DiveState =
  | 'HERO'
  | 'TRANSITION_TO_PORTFOLIO'
  | 'PORTFOLIO'
  | 'SWITCHING_PROJECT'
  | 'TRANSITION_TO_HERO';

interface DiveProject {
  id: string;
  index: string;
  title: string;
  category: string;
  description: string;
  status?: 'Under Development' | 'Live Demo';
  liveUrl?: string;
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  theme: 'dark' | 'ivory' | 'nova';
  tech: string[];
}

const DIVE_PROJECTS: DiveProject[] = [
  {
    id: 'phishlens',
    index: '01',
    title: 'PhishLens',
    category: 'AI / Machine Learning / Cybersecurity',
    description:
      'Explainable AI-powered threat detection to identify suspicious and spam messages with TF-IDF and Logistic Regression.',
    status: 'Live Demo',
    liveUrl: 'https://phishlens-staging.pages.dev/',
    image: '/images/projects/phishlens/phishlens-analysis.png',
    imageAlt: 'PhishLens Analysis Centre interface',
    imageWidth: 1911,
    imageHeight: 1013,
    theme: 'dark',
    tech: ['Python', 'Scikit-learn', 'TF-IDF', 'Streamlit'],
  },
  {
    id: 'solace-plus',
    index: '02',
    title: 'Solace+',
    category: 'Web Development / UI/UX',
    description:
      'Mood tracker and wellness companion for emotion check-ins, calm personalized themes, and uplifting activities.',
    status: 'Live Demo',
    liveUrl: 'https://solace-android-rho.vercel.app/',
    image: '/images/projects/solace-plus/solace-home.png',
    imageAlt: 'Solace+ Home Dashboard mobile screen',
    imageWidth: 430,
    imageHeight: 1550,
    theme: 'dark',
    tech: ['Web Development', 'UI/UX'],
  },
  {
    id: 'advocate-portfolio',
    index: '03',
    title: 'Advocate Portfolio Template',
    category: 'Web Development / UI/UX',
    description:
      'Responsive portfolio website template for legal practitioners showcasing profiles, practice areas, and experience.',
    status: 'Live Demo',
    liveUrl: 'https://temp-lawyer1.vercel.app/',
    image: '/images/projects/advocate-portfolio/advocate-home.png',
    imageAlt: 'Advocate Portfolio Template main landing page',
    imageWidth: 1917,
    imageHeight: 1018,
    theme: 'ivory',
    tech: ['Web Development', 'Responsive UI/UX'],
  },
  {
    id: 'nova',
    index: '04',
    title: 'NOVA',
    category: 'Conversational AI / LLM Systems',
    description:
      'Hybrid small-scale language-model platform combining a custom Transformer implementation with pretrained models and RAG.',
    status: 'Under Development',
    theme: 'nova',
    tech: ['Python', 'PyTorch', 'FastAPI', 'React', 'RAG'],
  },
];

const EASE = [0.16, 1, 0.3, 1] as const;

export const HeroLaptopDive: React.FC = () => {
  const stageRef = useRef<HTMLElement | null>(null);
  const lockRef = useRef(false);
  const touchStartY = useRef<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const [state, setState] = useState<DiveState>('HERO');
  const [projectIdx, setProjectIdx] = useState(0);
  const [flash, setFlash] = useState(false);

  const { isMobile, isTablet, reducedMotion } = useDeviceCapabilities();

  const isPortfolioView = state === 'PORTFOLIO' || state === 'SWITCHING_PROJECT';
  const isDivingIn = state === 'TRANSITION_TO_PORTFOLIO' || isPortfolioView;
  const activeProject = DIVE_PROJECTS[projectIdx];

  const unlockAfter = useCallback((ms: number, nextState: DiveState) => {
    window.setTimeout(() => {
      setState(nextState);
      lockRef.current = false;
    }, ms);
  }, []);

  const enterPortfolio = useCallback(() => {
    if (lockRef.current || isPortfolioView) return;
    lockRef.current = true;
    setState('TRANSITION_TO_PORTFOLIO');
    unlockAfter(reducedMotion ? 80 : 920, 'PORTFOLIO');
  }, [isPortfolioView, reducedMotion, unlockAfter]);

  const returnToHero = useCallback(() => {
    if (lockRef.current || state === 'HERO') return;
    lockRef.current = true;
    setState('TRANSITION_TO_HERO');
    unlockAfter(reducedMotion ? 80 : 880, 'HERO');
  }, [state, reducedMotion, unlockAfter]);

  const switchProject = useCallback(
    (delta: number) => {
      if (lockRef.current || state !== 'PORTFOLIO') return;
      lockRef.current = true;
      setState('SWITCHING_PROJECT');
      setFlash(true);

      window.setTimeout(() => {
        setProjectIdx((prev) => (prev + delta + DIVE_PROJECTS.length) % DIVE_PROJECTS.length);
      }, reducedMotion ? 0 : 180);

      window.setTimeout(() => setFlash(false), reducedMotion ? 40 : 320);
      unlockAfter(reducedMotion ? 80 : 520, 'PORTFOLIO');
    },
    [state, reducedMotion, unlockAfter]
  );

  // Scoped keyboard navigation inside the Dive Stage
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const stage = stageRef.current;
      if (!stage) return;
      const rect = stage.getBoundingClientRect();
      // Only intercept keys while the Hero/Dive stage is prominently on screen
      if (rect.bottom < 120 || rect.top > window.innerHeight - 120) return;

      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        if (state === 'HERO') {
          e.preventDefault();
          enterPortfolio();
        }
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp' || e.key === 'Escape') {
        if (state === 'PORTFOLIO') {
          e.preventDefault();
          returnToHero();
        }
      } else if (e.key === 'ArrowRight' && state === 'PORTFOLIO') {
        e.preventDefault();
        switchProject(1);
      } else if (e.key === 'ArrowLeft' && state === 'PORTFOLIO') {
        e.preventDefault();
        switchProject(-1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [state, enterPortfolio, returnToHero, switchProject]);

  // Scoped wheel dive (does not hijack scrolling outside the dive transition)
  const handleWheel = (e: React.WheelEvent<HTMLElement>) => {
    if (lockRef.current) return;
    if (state === 'HERO' && window.scrollY < 40 && e.deltaY > 28) {
      e.preventDefault();
      enterPortfolio();
    } else if (state === 'PORTFOLIO' && e.deltaY < -28) {
      e.preventDefault();
      returnToHero();
    }
  };

  // Touch swipe up/down (dive/return) + left/right (switch project on mobile/tablet)
  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    touchStartY.current = e.touches[0]?.clientY ?? null;
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    if (touchStartY.current === null || touchStartX.current === null || lockRef.current) return;
    const endY = e.changedTouches[0]?.clientY ?? touchStartY.current;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const dy = touchStartY.current - endY;
    const dx = touchStartX.current - endX;
    touchStartY.current = null;
    touchStartX.current = null;

    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 48 && state === 'PORTFOLIO') {
      switchProject(dx > 0 ? 1 : -1);
      return;
    }

    if (dy > 55 && state === 'HERO' && window.scrollY < 40) {
      enterPortfolio();
    } else if (dy < -55 && state === 'PORTFOLIO') {
      returnToHero();
    }
  };

  return (
    <section
      ref={stageRef}
      onWheel={handleWheel}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-label="Cinematic Hero and Interactive Laptop Portfolio"
      className="hero-cinema-scope relative min-h-[100svh] w-full overflow-x-clip overflow-y-hidden bg-[#05060d] pt-16 sm:pt-20"
      style={{ perspective: isMobile ? '900px' : '1600px' }}
    >
      {/* Shared Atmospheric Background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(160deg,#05060d_0%,#0a0f22_45%,#0b081b_78%,#040308_100%)]" />
        <div className="hero-volumetric-beam absolute -top-1/4 right-[-8%] h-[135%] w-[64%] bg-[radial-gradient(ellipse_at_52%_28%,rgba(167,139,250,0.22)_0%,rgba(79,98,170,0.12)_36%,transparent_72%)] blur-3xl" />
        <div className="hero-hairline-grid absolute inset-0 mx-auto max-w-[1440px] opacity-85" />
        <div className="hero-film-grain absolute inset-0 opacity-[0.03] mix-blend-screen" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#040308] via-[#040308]/75 to-transparent" />
      </div>

      {/* Main Coordinated Scene Container */}
      <div className="hero-container relative z-10 mx-auto flex min-h-[calc(100svh-5rem)] w-full max-w-7xl flex-col justify-center px-4 py-8 sm:px-8 lg:px-10">
        {/* ======================== HERO LAYER (PAGE 01) ======================== */}
        <motion.div
          animate={
            isDivingIn
              ? { opacity: 0, y: -56, scale: 0.94, pointerEvents: 'none' }
              : { opacity: 1, y: 0, scale: 1, pointerEvents: 'auto' }
          }
          transition={{ duration: reducedMotion ? 0.1 : 0.65, ease: EASE }}
          className="relative grid w-full grid-cols-1 items-center gap-8 md:grid-cols-12"
        >
          {/* Faint oversized background wordmark behind portrait (mask reveal) */}
          <motion.div
            initial={
              reducedMotion
                ? { clipPath: 'inset(0% 0% 0% 0%)' }
                : { clipPath: 'inset(100% 0% 0% 0%)' }
            }
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            transition={{ duration: 1.05, delay: 0.15, ease: EASE }}
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-[6%] z-0 hidden select-none justify-center sm:flex"
          >
            <span className="hero-bg-wordmark whitespace-nowrap font-display text-[clamp(7rem,19vw,18rem)] font-bold leading-none tracking-[-0.055em]">
              PRAPTI
            </span>
          </motion.div>

          {/* Left Copy Column */}
          <div className="relative z-10 md:col-span-7">
            {/* Expressive secondary label wiping left-to-right */}
            <motion.p
              initial={
                reducedMotion
                  ? { clipPath: 'inset(0 0% 0 0)' }
                  : { clipPath: 'inset(0 100% 0 0)' }
              }
              animate={{ clipPath: 'inset(0 0% 0 0)' }}
              transition={{ duration: 0.85, delay: 0.38, ease: EASE }}
              className="font-mono-label inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.26em] text-[#c4b5fd]"
            >
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#c4b5fd] shadow-[0_0_10px_#a78bfa]" />
              <span>PRAPTI GANDHI · AI / ML ENGINEERING</span>
            </motion.p>

            {/* Main Headline (masked rise reveal) */}
            <h1 className="mt-5 font-display text-[clamp(2.2rem,7.8vw,5.4rem)] font-bold leading-[0.96] tracking-[-0.04em] text-white">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={reducedMotion ? { y: 0 } : { y: '108%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.85, delay: 0.22, ease: EASE }}
                  className="block"
                >
                  Building intelligence.
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={reducedMotion ? { y: 0 } : { y: '108%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.85, delay: 0.34, ease: EASE }}
                  className="hero-outline-line block"
                >
                  Designing experiences.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.52, ease: EASE }}
              className="mt-5 max-w-lg text-[15px] leading-[1.7] text-[#b8c1d6] sm:text-base"
            >
              Exploring the intersection of intelligent systems, thoughtful design and meaningful technology.
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.62 }}
              className="mt-4 font-mono-label text-[10px] uppercase tracking-[0.2em] text-[#9eb0d8]"
            >
              AI/ML Engineering Student · Full-Stack Developer · Creative Thinker
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.72, ease: EASE }}
              className="mt-7 flex flex-wrap items-center gap-3.5"
            >
              <MagneticButton>
                <button
                  type="button"
                  onClick={enterPortfolio}
                  className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#f4f5f8] px-7 py-3 font-mono-label text-[11px] font-medium uppercase tracking-[0.18em] text-[#05060d] shadow-[0_12px_36px_rgba(167,139,250,0.25)] transition-all hover:bg-white active:scale-[0.98]"
                >
                  <span>Explore my work</span>
                  <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                </button>
              </MagneticButton>
              <MagneticButton strength={0.16}>
                <a
                  href="#contact"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#b7c8eb]/30 bg-white/[0.04] px-7 py-3 font-mono-label text-[11px] font-medium uppercase tracking-[0.18em] text-[#f4f5f8] backdrop-blur-sm transition-all hover:border-[#c4b5fd] hover:bg-[#7c5cd6]/20"
                >
                  <span>Let&apos;s connect</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#c4b5fd]" />
                </a>
              </MagneticButton>
            </motion.div>
          </div>

          {/* Right Portrait + Pendulum Developer Card */}
          <div className="relative z-10 flex justify-center md:col-span-5 md:justify-end">
            <div className="relative w-full max-w-[290px] sm:max-w-[340px] lg:max-w-[390px]">
              <motion.div
                initial={
                  reducedMotion
                    ? { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }
                    : { opacity: 0.15, clipPath: 'inset(100% 0% 0% 0%)' }
                }
                animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
                transition={{ duration: 1.0, delay: 0.26, ease: EASE }}
                className="relative aspect-[4/5] w-full overflow-hidden rounded-[6px] border border-[#b7c8eb]/20 bg-[#0b1022] shadow-[0_28px_80px_rgba(0,0,0,0.75)]"
              >
                <img
                  src={PROFILE.portraitUrl}
                  alt="Portrait of Prapti Gandhi"
                  width={480}
                  height={720}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  className="h-full w-full object-cover object-[50%_10%] brightness-[0.94] contrast-[1.05] saturate-[0.95]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05060d]/80 via-transparent to-[#10122e]/20"
                />
              </motion.div>

              {/* Hanging Developer Identity Card — visible on Mobile, Tablet & Desktop */}
              <motion.div
                initial={
                  reducedMotion
                    ? { opacity: 1, y: 0, rotate: 2 }
                    : { opacity: 0, y: isMobile ? -72 : -120, rotate: isMobile ? -9 : -14 }
                }
                animate={
                  isDivingIn
                    ? { opacity: 0, y: isMobile ? -90 : -140, rotate: -14 }
                    : {
                        opacity: 1,
                        y: 0,
                        rotate: isMobile ? [-8, 5, -2, 1.5] : [-12, 7, -3, 2],
                      }
                }
                transition={{
                  duration: isDivingIn ? 0.45 : isMobile ? 1.05 : 1.35,
                  delay: isDivingIn ? 0 : 0.56,
                  ease: EASE,
                }}
                style={{ transformOrigin: 'top center', willChange: 'transform, opacity' }}
                className="hero-dev-card-float absolute -bottom-4 -left-2 z-20 w-[124px] rounded-lg border border-[#e9d5ff]/40 bg-[#f4f3f8] p-2 text-[#0b0d19] shadow-[0_20px_44px_rgba(0,0,0,0.72)] sm:-left-4 sm:w-[136px] sm:p-2.5 lg:-bottom-5 lg:w-[144px]"
              >
                <div className="mb-1.5 flex items-center justify-between border-b border-[#0b0d19]/12 pb-1">
                  <span className="font-mono-label text-[7px] font-semibold uppercase tracking-[0.18em] text-[#3f4f94]">
                    Developer Card
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#7c5cd6]" />
                </div>
                <div className="flex items-center gap-2">
                  <img
                    src={PROFILE.avatarUrl}
                    alt=""
                    width={480}
                    height={600}
                    aria-hidden="true"
                    className="h-10 w-9 shrink-0 rounded object-cover object-top"
                  />
                  <div className="min-w-0">
                    <p className="truncate font-display text-[10px] font-bold text-[#0b0d19]">
                      Prapti G.
                    </p>
                    <p className="truncate font-mono-label text-[7px] uppercase text-[#4b5563]">
                      AI/ML · 2028
                    </p>
                    <p className="font-mono-label text-[7px] text-[#7c5cd6]">
                      CGPA 7.29
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Scroll indicator appearing LAST */}
          <motion.button
            type="button"
            onClick={enterPortfolio}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.05, ease: EASE }}
            className="relative z-10 mt-2 inline-flex min-h-[44px] w-fit items-center gap-3 font-mono-label text-[10px] uppercase tracking-[0.24em] text-[#c4b5fd] transition-colors hover:text-white md:col-span-12"
          >
            <span className="relative h-5 w-px overflow-hidden bg-white/20">
              <span className="hero-scroll-drop absolute inset-0 bg-[#c4b5fd]" />
            </span>
            <span>Scroll to dive into laptop showcase</span>
          </motion.button>
        </motion.div>

        {/* ========== COORDINATED 3D LAPTOP DIVE LAYER (PAGE 01 -> PAGE 02) ========== */}
        <motion.div
          animate={
            isDivingIn
              ? {
                  scale: 1,
                  x: 0,
                  y: 0,
                  rotateY: 0,
                  rotateX: 0,
                  opacity: 1,
                  pointerEvents: 'auto',
                }
              : {
                  scale: isMobile ? 0.38 : isTablet ? 0.36 : 0.34,
                  x: isMobile ? '22%' : isTablet ? '30%' : '36%',
                  y: isMobile ? '40%' : isTablet ? '38%' : '38%',
                  rotateY: isMobile ? -12 : isTablet ? -16 : -20,
                  rotateX: isMobile ? 10 : isTablet ? 13 : 16,
                  opacity: isMobile ? 0.32 : isTablet ? 0.34 : 0.36,
                  pointerEvents: 'none',
                }
          }
          transition={{ duration: reducedMotion ? 0.1 : isMobile ? 0.78 : 0.92, ease: EASE }}
          style={{ transformStyle: 'preserve-3d', willChange: 'transform, opacity' }}
          className="absolute inset-0 z-20 flex flex-col items-center justify-center px-4 py-12 sm:px-8"
        >
          {/* Laptop Top Bar Controls (visible in Portfolio state) */}
          <div
            className={`mb-4 flex w-full max-w-[900px] items-center justify-between transition-opacity duration-300 ${
              isPortfolioView ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <button
              type="button"
              onClick={returnToHero}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#b7c8eb]/30 bg-[#0d1022]/85 px-4 py-2 font-mono-label text-[10px] uppercase tracking-[0.18em] text-white backdrop-blur-md transition-colors hover:border-[#c4b5fd] hover:bg-[#7c5cd6]/30"
            >
              <ArrowUpLeft className="h-3.5 w-3.5" />
              <span>Back to Hero</span>
            </button>

            <span className="font-mono-label text-[11px] uppercase tracking-[0.22em] text-[#c4b5fd]">
              {activeProject.index} / 0{DIVE_PROJECTS.length}
            </span>
          </div>

          {/* Brushed-Aluminum Central Laptop Frame */}
          <div className="w-full max-w-[900px]">
            <div className="relative mx-auto w-[96%] overflow-hidden rounded-t-[14px] border-[1.5px] border-[#c4b5fd]/30 bg-[#0a0d17] p-[6px] shadow-[0_32px_100px_rgba(0,0,0,0.85)] sm:rounded-t-[18px] sm:p-[9px]">
              <div
                aria-hidden="true"
                className="mx-auto mb-1.5 flex h-1.5 w-12 items-center justify-center rounded-full bg-[#191f31]"
              >
                <span className="h-1 w-1 rounded-full bg-[#6d7da8]/70" />
              </div>

              {/* Screen Display */}
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[6px] bg-[#06070d] sm:rounded-[8px]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeProject.id}
                    initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                    transition={{ duration: reducedMotion ? 0.08 : 0.36, ease: EASE }}
                    className="absolute inset-0"
                  >
                    {activeProject.theme === 'nova' ? (
                      <div className="flex h-full w-full flex-col justify-between bg-[linear-gradient(145deg,#190d32_0%,#0b0718_58%,#06040c_100%)] p-5 sm:p-9">
                        <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-amber-300/35 bg-amber-300/10 px-2.5 py-0.5 font-mono-label text-[9px] uppercase tracking-[0.16em] text-amber-200">
                          <Sparkles className="h-3 w-3" />
                          Under Development
                        </span>
                        <div>
                          <p className="font-display text-3xl font-bold text-white sm:text-5xl">
                            NOVA
                          </p>
                          <p className="mt-2 max-w-md text-xs text-[#c4b5fd]/85 sm:text-sm">
                            {activeProject.description}
                          </p>
                        </div>
                        <span className="font-mono-label text-[9px] uppercase tracking-[0.18em] text-zinc-400">
                          {activeProject.tech.join(' · ')}
                        </span>
                      </div>
                    ) : activeProject.id === 'solace-plus' ? (
                      <div className="flex h-full w-full items-center justify-between gap-4 bg-[linear-gradient(145deg,#1d1236_0%,#0e091b_55%,#06040b_100%)] px-6 py-4 sm:px-10">
                        <div className="max-w-[56%]">
                          <p className="font-display text-2xl font-bold text-white sm:text-4xl">
                            Solace+
                          </p>
                          <p className="mt-2 text-xs text-[#d8b4fe]/85 sm:text-sm">
                            {activeProject.description}
                          </p>
                        </div>
                        <div className="h-[92%] shrink-0 overflow-hidden rounded-lg border border-white/20 bg-[#0b0714] shadow-2xl">
                          <img
                            src={activeProject.image}
                            alt={activeProject.imageAlt}
                            width={activeProject.imageWidth}
                            height={activeProject.imageHeight}
                            decoding="async"
                            className="h-full w-auto object-cover object-top"
                          />
                        </div>
                      </div>
                    ) : (
                      <img
                        src={activeProject.image}
                        alt={activeProject.imageAlt}
                        width={activeProject.imageWidth}
                        height={activeProject.imageHeight}
                        decoding="async"
                        className={`h-full w-full object-cover object-top ${
                          activeProject.theme === 'ivory' ? 'bg-[#f6f3ec]' : 'bg-[#07060b]'
                        }`}
                      />
                    )}
                  </motion.div>
                </AnimatePresence>

                {/* Subtle Screen Flash during project switch */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 bg-[#e9d5ff] transition-opacity duration-200 ${
                    flash ? 'opacity-30' : 'opacity-0'
                  }`}
                />
              </div>
            </div>
            <div
              aria-hidden="true"
              className="hero-laptop-base relative mx-auto h-[10px] w-full rounded-b-[14px] sm:h-[12px]"
            />
          </div>

          {/* Active Project Info Card & Prev/Next Controls */}
          <div
            className={`mt-5 grid w-full max-w-[900px] grid-cols-1 gap-4 rounded-xl border border-[#b7c8eb]/20 bg-[#0b0e1e]/90 p-4 backdrop-blur-md transition-opacity duration-300 sm:grid-cols-12 sm:items-center sm:p-5 ${
              isPortfolioView ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <div className="sm:col-span-7">
              <p className="font-mono-label text-[9px] uppercase tracking-[0.22em] text-[#c4b5fd]">
                {activeProject.category}
              </p>
              <h2 className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
                {activeProject.title}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#b8c1d6] sm:text-sm">
                {activeProject.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 sm:col-span-5 sm:justify-end">
              {activeProject.liveUrl && (
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#f4f5f8] px-4 py-2 font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#05060d] transition-colors hover:bg-[#c4b5fd]"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => switchProject(-1)}
                  aria-label="Previous project"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#b7c8eb]/30 bg-white/[0.04] text-white transition-colors hover:border-[#c4b5fd] hover:bg-[#7c5cd6]/30"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => switchProject(1)}
                  aria-label="Next project"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#b7c8eb]/30 bg-white/[0.04] text-white transition-colors hover:border-[#c4b5fd] hover:bg-[#7c5cd6]/30"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
