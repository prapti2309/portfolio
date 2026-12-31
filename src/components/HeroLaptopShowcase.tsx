import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';

interface ShowcaseSlide {
  id: string;
  index: string;
  title: string;
  shortLabel: string;
  subtitle: string;
  tag: string;
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  theme: 'dark' | 'ivory' | 'nova';
  href: string;
}

const SLIDES: ShowcaseSlide[] = [
  {
    id: 'phishlens',
    index: '01',
    title: 'PhishLens',
    shortLabel: 'PhishLens',
    subtitle: 'Explainable AI-Powered Threat Detection',
    tag: 'AI / ML · LIVE',
    image: '/images/projects/phishlens/phishlens-analysis.png',
    imageAlt: 'PhishLens Analysis Centre live interface preview',
    imageWidth: 1911,
    imageHeight: 1013,
    theme: 'dark',
    href: '#work',
  },
  {
    id: 'advocate',
    index: '02',
    title: 'Advocate Portfolio',
    shortLabel: 'Advocate',
    subtitle: 'Responsive Legal Chambers Website Template',
    tag: 'UI/UX · LIVE',
    image: '/images/projects/advocate-portfolio/advocate-home.png',
    imageAlt: 'Advocate Portfolio Template landing page preview',
    imageWidth: 1917,
    imageHeight: 1018,
    theme: 'ivory',
    href: '#work',
  },
  {
    id: 'solace',
    index: '03',
    title: 'Solace+',
    shortLabel: 'Solace+',
    subtitle: 'Mood Tracker & Wellness Companion',
    tag: 'WEB APP · LIVE',
    image: '/images/projects/solace-plus/solace-home.png',
    imageAlt: 'Solace+ Home Dashboard mobile UI preview',
    imageWidth: 430,
    imageHeight: 1550,
    theme: 'dark',
    href: '#work',
  },
  {
    id: 'nova',
    index: '04',
    title: 'NOVA',
    shortLabel: 'NOVA',
    subtitle: 'Hybrid LLM & RAG Experimentation Platform',
    tag: 'UNDER DEVELOPMENT',
    theme: 'nova',
    href: '#work',
  },
];

const EASE = [0.16, 1, 0.3, 1] as const;

export const HeroLaptopShowcase: React.FC = () => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const swipeStartX = useRef<number | null>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  const { isMobile, isTablet, canHover, reducedMotion } = useDeviceCapabilities();

  const slide = SLIDES[active];

  // Pause auto-cycling when off-screen or tab is hidden (zero wasted ticks)
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.1 }
    );
    obs.observe(el);

    const onVis = () => setTabVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVis);

    return () => {
      obs.disconnect();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  useEffect(() => {
    if (paused || !inView || !tabVisible || reducedMotion) return;
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % SLIDES.length);
    }, 4800);
    return () => window.clearInterval(timer);
  }, [paused, inView, tabVisible, reducedMotion]);

  const handlePointerDown = (e: React.PointerEvent) => {
    swipeStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (swipeStartX.current === null) return;
    const dx = e.clientX - swipeStartX.current;
    swipeStartX.current = null;
    if (Math.abs(dx) > 40) {
      setPaused(true);
      setActive((prev) =>
        dx < 0 ? (prev + 1) % SLIDES.length : (prev - 1 + SLIDES.length) % SLIDES.length
      );
    }
  };

  const laptopPerspective = isTablet ? '1150px' : '1600px';
  const laptopRotateX = isMobile ? 0 : isTablet ? 2.5 : 4;

  return (
    <div
      ref={rootRef}
      className="w-full"
      onPointerEnter={canHover ? () => setPaused(true) : undefined}
      onPointerLeave={canHover ? () => setPaused(false) : undefined}
    >
      {/* Perspective Laptop Stage */}
      <div
        className="mx-auto w-full max-w-[840px] 2xl:max-w-[920px]"
        style={isMobile ? undefined : { perspective: laptopPerspective }}
      >
        <motion.div
          initial={
            reducedMotion
              ? { opacity: 1 }
              : { opacity: 0, y: isMobile ? 16 : 28, rotateX: isMobile ? 0 : isTablet ? 8 : 14, scale: 0.96 }
          }
          animate={{ opacity: 1, y: 0, rotateX: laptopRotateX, scale: 1 }}
          transition={{ duration: isMobile ? 0.65 : 1.0, delay: isMobile ? 0.35 : 0.68, ease: EASE }}
          style={
            isMobile
              ? undefined
              : { transformStyle: 'preserve-3d', transformOrigin: 'center bottom' }
          }
          className="relative"
        >
          {/* Ambient Indigo Glow Under Laptop Display */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-6 -top-8 bottom-4 -z-10 rounded-full bg-[radial-gradient(ellipse_at_50%_65%,rgba(124,92,214,0.26)_0%,rgba(63,79,148,0.14)_46%,transparent_76%)] blur-3xl"
          />

          {/* Laptop Screen Lid */}
          <div className="relative mx-auto w-[96%] overflow-hidden rounded-t-[12px] border-[1.5px] border-[#b7c8eb]/25 bg-[#0a0d17] p-[5px] shadow-[0_-10px_50px_rgba(0,0,0,0.65)] sm:rounded-t-[18px] sm:p-[9px]">
            <div
              aria-hidden="true"
              className="mx-auto mb-1.5 flex h-1.5 w-12 items-center justify-center rounded-full bg-[#191f31]"
            >
              <span className="h-1 w-1 rounded-full bg-[#6d7da8]/70" />
            </div>

            {/* Swipeable Active Portfolio Display Screen */}
            <div
              onPointerDown={handlePointerDown}
              onPointerUp={handlePointerUp}
              className="relative aspect-[16/10] w-full touch-pan-y overflow-hidden rounded-[6px] bg-[#06070d] sm:aspect-[16/9] sm:rounded-[8px]"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={slide.id}
                  initial={
                    reducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, scale: isMobile ? 1 : 1.03, y: isMobile ? 0 : 8 }
                  }
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={
                    reducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: isMobile ? 1 : 0.98, y: isMobile ? 0 : -6 }
                  }
                  transition={{ duration: reducedMotion ? 0.1 : 0.38, ease: EASE }}
                  className="absolute inset-0"
                >
                  {slide.theme === 'nova' ? (
                    <div className="flex h-full w-full flex-col justify-between bg-[linear-gradient(145deg,#190d32_0%,#0b0718_58%,#06040c_100%)] p-4 sm:p-8">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono-label text-[8px] uppercase tracking-[0.2em] text-[#c4b5fd]/80 sm:text-[10px]">
                          PRAPTI GANDHI · ARCHIVE
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/35 bg-amber-300/10 px-2 py-0.5 font-mono-label text-[7px] uppercase tracking-[0.14em] text-amber-200 sm:px-2.5 sm:text-[9px]">
                          <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
                          Under Development
                        </span>
                      </div>
                      <div className="my-auto pb-8 sm:pb-4">
                        <p className="font-display text-2xl font-bold tracking-[-0.04em] text-white sm:text-5xl">
                          NOVA
                        </p>
                        <p className="mt-1 max-w-md text-[11px] leading-relaxed text-[#c4b5fd]/85 sm:mt-1.5 sm:text-sm">
                          Hybrid small-scale language-model platform combining a custom Transformer with RAG retrieval.
                        </p>
                        <div className="mt-4 hidden grid-cols-3 gap-2 font-mono-label text-[9px] uppercase tracking-[0.14em] text-[#e9d5ff]/90 sm:grid">
                          <span className="rounded border border-[#a78bfa]/30 bg-[#1a0f30]/80 px-2.5 py-2">
                            01 · PyTorch
                          </span>
                          <span className="rounded border border-[#a78bfa]/30 bg-[#1a0f30]/80 px-2.5 py-2">
                            02 · FastAPI
                          </span>
                          <span className="rounded border border-[#a78bfa]/30 bg-[#1a0f30]/80 px-2.5 py-2">
                            03 · React RAG
                          </span>
                        </div>
                      </div>
                      <span className="hidden font-mono-label text-[9px] uppercase tracking-[0.18em] text-zinc-400 sm:inline-block">
                        Python · PyTorch · FastAPI · TypeScript
                      </span>
                    </div>
                  ) : slide.id === 'solace' ? (
                    <div className="relative flex h-full w-full items-center justify-between gap-3 overflow-hidden bg-[linear-gradient(145deg,#1d1236_0%,#0e091b_55%,#06040b_100%)] px-4 pb-10 pt-3 sm:gap-5 sm:px-9 sm:py-5">
                      <div className="max-w-[58%]">
                        <span className="font-mono-label text-[8px] uppercase tracking-[0.18em] text-[#e9d5ff]/75 sm:text-[9px]">
                          03 · LIVE WEB APP
                        </span>
                        <p className="mt-1.5 font-display text-xl font-bold tracking-[-0.035em] text-white sm:mt-2 sm:text-4xl">
                          Solace+
                        </p>
                        <p className="mt-1 text-[10px] leading-relaxed text-[#d8b4fe]/85 sm:mt-1.5 sm:text-sm">
                          Emotion check-ins, calm themes, and uplifting wellness activities.
                        </p>
                      </div>
                      <div className="relative h-[94%] shrink-0 overflow-hidden rounded-lg border border-white/20 bg-[#0b0714] shadow-2xl">
                        <img
                          src={slide.image}
                          alt={slide.imageAlt}
                          width={slide.imageWidth}
                          height={slide.imageHeight}
                          decoding="async"
                          className="h-full w-auto object-cover object-top"
                        />
                      </div>
                    </div>
                  ) : (
                    <img
                      src={slide.image}
                      alt={slide.imageAlt}
                      width={slide.imageWidth}
                      height={slide.imageHeight}
                      decoding="async"
                      className={`h-full w-full object-cover object-top ${
                        slide.theme === 'ivory' ? 'bg-[#f6f3ec]' : 'bg-[#07060b]'
                      }`}
                    />
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Bottom legibility scrim */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#05060d]/92 via-[#05060d]/42 to-transparent"
              />

              {/* Subtle animated screen sheen (desktop/tablet only) */}
              {!isMobile && !reducedMotion && (
                <div
                  aria-hidden="true"
                  className="hero-screen-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/[0.08] to-transparent"
                />
              )}

              {/* Bottom Inside-Screen Metadata Strip */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-2 px-3 pb-2 sm:px-5 sm:pb-3.5">
                <div className="min-w-0">
                  <span className="font-mono-label text-[8px] uppercase tracking-[0.18em] text-[#b7c8eb]/85 sm:text-[9px]">
                    {slide.index} · {slide.tag}
                  </span>
                  <p className="truncate font-display text-[11px] font-semibold text-white sm:text-sm">
                    {slide.title}
                    <span className="hidden font-normal text-zinc-300 sm:inline">
                      {' '}— {slide.subtitle}
                    </span>
                  </p>
                </div>
                <a
                  href={slide.href}
                  aria-label={`View ${slide.title} in Projects`}
                  className="pointer-events-auto inline-flex shrink-0 items-center gap-1 rounded-full border border-white/25 bg-[#080a14]/82 px-2.5 py-1 font-mono-label text-[9px] uppercase tracking-[0.14em] text-white backdrop-blur-md transition-colors hover:bg-white hover:text-[#05060d]"
                >
                  <span className="hidden sm:inline">View</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>

          {/* Brushed Aluminum Laptop Base Lip */}
          <div
            aria-hidden="true"
            className="hero-laptop-base relative mx-auto h-[8px] w-full rounded-b-[12px] sm:h-[12px] sm:rounded-b-[16px]"
          >
            <div className="mx-auto h-[3px] w-14 rounded-b-md bg-[#181c28]/80 sm:h-[4px] sm:w-24" />
          </div>
        </motion.div>
      </div>

      {/* Touch-Friendly Preview Switcher Tabs (2x2 on small mobile, inline row sm+) */}
      <div
        role="tablist"
        aria-label="Preview portfolio project inside laptop"
        className="mx-auto mt-5 grid max-w-[840px] grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center sm:justify-center"
      >
        {SLIDES.map((s, idx) => {
          const isCurrent = idx === active;
          return (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              onClick={() => {
                setActive(idx);
                setPaused(true);
              }}
              className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border px-3 py-2 font-mono-label text-[10px] uppercase tracking-[0.14em] transition-all sm:min-h-[38px] sm:px-3.5 sm:py-1.5 ${
                isCurrent
                  ? 'border-[#b7c8eb]/65 bg-[#3f4f94]/35 text-white shadow-[0_0_24px_rgba(124,92,214,0.28)]'
                  : 'border-white/12 bg-white/[0.02] text-zinc-400 hover:border-white/30 hover:text-white'
              }`}
            >
              <span
                className={`h-1.5 w-1.5 shrink-0 rounded-full transition-colors ${
                  isCurrent ? 'bg-[#c4b5fd] shadow-[0_0_8px_#c4b5fd]' : 'bg-zinc-600'
                }`}
              />
              <span className="truncate">
                {s.index} {isMobile ? s.shortLabel : s.title}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
