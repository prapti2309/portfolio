import React, { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';
import { MagneticButton } from './MagneticButton';
import { HeroLaptopShowcase } from './HeroLaptopShowcase';
import '../styles/hero-cinema.css';

const CINEMA_EASE = [0.16, 1, 0.3, 1] as const;

const SECTION_DOTS = [
  { num: '00', label: 'Home', href: '#top', active: true },
  { num: '01', label: 'About', href: '#about', active: false },
  { num: '02', label: 'Work', href: '#work', active: false },
  { num: '03', label: 'Skills', href: '#skills', active: false },
  { num: '04', label: 'Journey', href: '#journey', active: false },
];

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { isMobile, canHover, reducedMotion } = useDeviceCapabilities();

  const enableParallax = canHover && !isMobile && !reducedMotion;

  // Cursor-driven layered parallax planes (subtle & deliberate)
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 70, damping: 22, mass: 0.8 });
  const smoothY = useSpring(pointerY, { stiffness: 70, damping: 22, mass: 0.8 });

  const bgWordX = useTransform(smoothX, [-1, 1], [-22, 22]);
  const bgWordY = useTransform(smoothY, [-1, 1], [-12, 12]);
  const portraitX = useTransform(smoothX, [-1, 1], [10, -10]);
  const portraitY = useTransform(smoothY, [-1, 1], [6, -6]);
  const glowX = useTransform(smoothX, [-1, 1], [-30, 30]);
  const glowY = useTransform(smoothY, [-1, 1], [-18, 18]);

  // Smooth scroll-triggered camera depth transition into About (reverses naturally)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const scrollTextY = useTransform(scrollYProgress, [0, 1], [0, -48]);
  const scrollTextOpacity = useTransform(scrollYProgress, [0, 0.88], [1, 0.55]);
  const scrollPortraitY = useTransform(scrollYProgress, [0, 1], [0, 54]);
  const scrollPortraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.04]);
  const scrollWordmarkX = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const scrollWordmarkScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const scrollLaptopRotateX = useTransform(scrollYProgress, [0, 0.55], [16, 0]);
  const scrollLaptopScale = useTransform(scrollYProgress, [0, 0.55], [0.92, 1]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!enableParallax || e.pointerType === 'touch') return;
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    pointerX.set(((e.clientX - rect.left) / rect.width) * 2 - 1);
    pointerY.set(((e.clientY - rect.top) / rect.height) * 2 - 1);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      onPointerMove={enableParallax ? handlePointerMove : undefined}
      onPointerLeave={enableParallax ? handlePointerLeave : undefined}
      aria-label="Home Introduction"
      className="hero-cinema-scope relative flex min-h-[100svh] w-full flex-col justify-between overflow-x-clip bg-[#05060d] pt-20 sm:pt-24"
    >
      {/* LAYER 1: Deep Navy, Charcoal, Indigo & Violet Cinema Atmosphere */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.35, ease: CINEMA_EASE }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute inset-0 bg-[linear-gradient(160deg,#05060d_0%,#0a0f22_44%,#0b081b_76%,#040308_100%)]" />

        {/* Diagonal volumetric spotlight from top-right (reference 00:03.0) */}
        <div className="hero-volumetric-beam absolute -top-1/4 right-[-8%] h-[135%] w-[64%] bg-[radial-gradient(ellipse_at_52%_28%,rgba(167,139,250,0.2)_0%,rgba(79,98,170,0.12)_36%,transparent_72%)] blur-3xl" />

        {/* Secondary deep indigo wash behind headline */}
        <div className="absolute -bottom-24 -left-24 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(63,79,148,0.18)_0%,transparent_68%)] blur-3xl" />

        {/* Cursor-tracked soft violet aura behind portrait */}
        {!isMobile && (
          <motion.div
            style={enableParallax ? { x: glowX, y: glowY } : undefined}
            className="absolute right-[6%] top-[10%] h-[580px] w-[500px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(124,92,214,0.22)_0%,rgba(63,79,148,0.1)_46%,transparent_72%)] blur-3xl"
          />
        )}

        <div className="hero-hairline-grid absolute inset-0 mx-auto max-w-[1440px] opacity-90" />
        <div className="hero-film-grain absolute inset-0 opacity-[0.032] mix-blend-screen" />

        {/* Bottom seamless blend into About section */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#040308] via-[#040308]/80 to-transparent" />
      </motion.div>

      {/* LAYER 2: Giant Faint Background Wordmark (scroll-linked horizontal drift) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.18, ease: CINEMA_EASE }}
        style={
          enableParallax
            ? { x: bgWordX, y: bgWordY, scale: scrollWordmarkScale }
            : reducedMotion
            ? undefined
            : { x: scrollWordmarkX, scale: scrollWordmarkScale }
        }
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[14%] z-[1] hidden select-none justify-center overflow-hidden sm:flex lg:top-[10%]"
      >
        <span className="hero-bg-wordmark whitespace-nowrap font-display text-[clamp(7.5rem,20vw,19rem)] font-bold leading-none tracking-[-0.055em]">
          PRAPTI
        </span>
      </motion.div>

      {/* LAYER 3: Fixed Editorial Left Margin Label (reference 00:03.5) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-4 top-[34%] z-20 hidden items-center gap-3 font-mono-label text-[9px] uppercase tracking-[0.26em] text-[#b7c8eb]/45 xl:flex"
      >
        <span className="hero-vertical-label">AI / ML &amp; FULL-STACK · 2026</span>
        <span className="h-14 w-px bg-[#b7c8eb]/20" />
      </div>

      {/* LAYER 4: Right Edge Numbered Dot Index Rail (reference 00:03.5) */}
      <nav
        aria-label="Section quick jump"
        className="absolute right-4 top-[30%] z-20 hidden flex-col items-end gap-3 xl:flex"
      >
        {SECTION_DOTS.map((d) => (
          <a
            key={d.href}
            href={d.href}
            aria-label={`Jump to ${d.label}`}
            className="group flex items-center gap-2 font-mono-label text-[9px] tracking-[0.18em] text-[#b7c8eb]/50 transition-colors hover:text-white"
          >
            <span className="opacity-0 transition-opacity group-hover:opacity-100">
              {d.num}
            </span>
            <span
              className={`h-1.5 w-1.5 rounded-full transition-all ${
                d.active
                  ? 'scale-125 bg-[#c4b5fd] shadow-[0_0_8px_#a78bfa]'
                  : 'bg-white/25 group-hover:bg-white'
              }`}
            />
          </a>
        ))}
      </nav>

      {/* LAYER 5: Primary Editorial Hero Composition */}
      <div className="hero-container relative z-10 mx-auto w-full max-w-7xl px-4 pb-10 pt-4 sm:px-8 lg:px-10">
        {/* ROW 1: Typography Left + Authentic Portrait & Developer Card Right */}
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-8">
          {/* LEFT: Editorial Name, Headline, Descriptor & Magnetic CTAs */}
          <motion.div
            style={
              reducedMotion || isMobile
                ? undefined
                : { y: scrollTextY, opacity: scrollTextOpacity }
            }
            className="order-1 flex flex-col md:col-span-7"
          >
            {/* Identity Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.12, ease: CINEMA_EASE }}
              className="flex flex-wrap items-center gap-2.5 sm:gap-3.5"
            >
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#c4b5fd] shadow-[0_0_10px_rgba(196,181,253,0.85)]" />
              <span className="font-mono-label text-[11px] font-medium uppercase tracking-[0.26em] text-white">
                PRAPTI GANDHI
              </span>
              <span className="hidden h-px w-8 bg-white/20 sm:inline-block" />
              <span className="font-mono-label text-[10px] uppercase tracking-[0.24em] text-[#b7c8eb]">
                AI / ML ENGINEERING
              </span>
            </motion.div>

            {/* Oversized Masked Line-by-Line Headline */}
            <h1 className="mt-5 font-display text-[clamp(2.05rem,8.4vw,5.4rem)] font-bold leading-[0.98] tracking-[-0.04em] sm:mt-6 sm:leading-[0.96] md:text-[clamp(2.75rem,4.9vw,5.15rem)] 2xl:text-[clamp(4.6rem,4.4vw,5.75rem)]">
              <span className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  initial={
                    reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: '108%' }
                  }
                  animate={{ opacity: 1, y: '0%' }}
                  transition={{ duration: 0.9, delay: 0.24, ease: CINEMA_EASE }}
                  className="block text-[#f4f5f8]"
                >
                  Building intelligence.
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  initial={
                    reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: '108%' }
                  }
                  animate={{ opacity: 1, y: '0%' }}
                  transition={{ duration: 0.9, delay: 0.38, ease: CINEMA_EASE }}
                  className="hero-outline-line block"
                >
                  Designing experiences.
                </motion.span>
              </span>
            </h1>

            {/* Desktop/Tablet Supporting Text, Descriptor & CTAs */}
            <div className="hidden md:block">
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, delay: 0.56, ease: CINEMA_EASE }}
                className="mt-6 max-w-lg text-[15px] leading-[1.72] text-[#b8c1d6] lg:text-[17px]"
              >
                Exploring the intersection of intelligent systems, thoughtful design and meaningful technology.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.66, ease: CINEMA_EASE }}
                className="mt-5 border-t border-white/10 pt-4 font-mono-label text-[10px] uppercase tracking-[0.2em] text-[#9eb0d8] lg:max-w-lg"
              >
                AI/ML Engineering Student · Full-Stack Developer · Creative Thinker
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, delay: 0.78, ease: CINEMA_EASE }}
                className="mt-7 flex flex-wrap items-center gap-4"
              >
                <MagneticButton>
                  <a
                    href="#work"
                    className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#f4f5f8] px-7 py-3 font-mono-label text-[11px] font-medium uppercase tracking-[0.18em] text-[#05060d] shadow-[0_12px_36px_rgba(167,139,250,0.2)] transition-all duration-300 hover:bg-white hover:shadow-[0_16px_44px_rgba(167,139,250,0.34)] active:scale-[0.98]"
                  >
                    <span>Explore my work</span>
                    <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                  </a>
                </MagneticButton>

                <MagneticButton strength={0.16}>
                  <a
                    href="#contact"
                    className="group inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#b7c8eb]/30 bg-white/[0.04] px-7 py-3 font-mono-label text-[11px] font-medium uppercase tracking-[0.18em] text-[#f4f5f8] backdrop-blur-sm transition-all duration-300 hover:border-[#c4b5fd] hover:bg-[#7c5cd6]/20 active:scale-[0.98]"
                  >
                    <span>Let&apos;s connect</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#c4b5fd] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </MagneticButton>
              </motion.div>
            </div>
          </motion.div>

          {/* RIGHT: Authentic Editorial Portrait + Hanging Developer ID Card */}
          <motion.div
            style={
              reducedMotion || isMobile
                ? undefined
                : { y: scrollPortraitY, scale: scrollPortraitScale }
            }
            className="order-2 flex justify-center md:col-span-5 md:justify-end"
          >
            <motion.figure
              style={enableParallax ? { x: portraitX, y: portraitY } : undefined}
              className="group relative w-full max-w-[290px] sm:max-w-[350px] md:max-w-[375px] lg:max-w-[405px] 2xl:max-w-[445px]"
            >
              {/* Soft backlight behind portrait */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 -z-10 rounded-[24px] bg-[radial-gradient(ellipse_at_50%_40%,rgba(167,139,250,0.24),rgba(63,79,148,0.12)_55%,transparent_78%)] blur-2xl"
              />

              {/* Subtle corner registration marks */}
              <span aria-hidden="true" className="pointer-events-none absolute -left-2.5 -top-2.5 hidden h-4 w-4 border-l border-t border-[#c4b5fd]/45 sm:block" />
              <span aria-hidden="true" className="pointer-events-none absolute -right-2.5 -top-2.5 hidden h-4 w-4 border-r border-t border-[#c4b5fd]/45 sm:block" />

              {/* Masked Portrait Plate — unmodified real face & natural proportions */}
              <motion.div
                initial={
                  reducedMotion
                    ? { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }
                    : { opacity: 0.12, clipPath: 'inset(100% 0% 0% 0%)' }
                }
                animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
                transition={{ duration: 1.1, delay: 0.3, ease: CINEMA_EASE }}
                className="relative aspect-[4/5] w-full overflow-hidden rounded-[6px] border border-[#b7c8eb]/18 bg-[#0b1022] shadow-[0_28px_80px_rgba(0,0,0,0.75)]"
              >
                <motion.img
                  src={PROFILE.portraitUrl}
                  alt="Portrait of Prapti Gandhi"
                  width={480}
                  height={720}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  initial={reducedMotion ? { scale: 1 } : { scale: 1.08 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.35, delay: 0.3, ease: CINEMA_EASE }}
                  className="h-full w-full object-cover object-[50%_10%] brightness-[0.93] contrast-[1.05] saturate-[0.94] transition-[transform,filter] duration-700 ease-out group-hover:scale-[1.02]"
                />
                {/* Professional dark-indigo/violet color-grading vignette */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(16,18,46,0.22)_0%,transparent_30%,transparent_64%,rgba(5,6,13,0.82)_100%)]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_90%_at_50%_38%,transparent_52%,rgba(10,12,28,0.52)_100%)]"
                />
                <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between px-4 pb-3.5 pt-10">
                  <div>
                    <p className="font-display text-sm font-semibold text-white">
                      {PROFILE.name}
                    </p>
                    <p className="font-mono-label text-[9px] uppercase tracking-[0.2em] text-[#c4b5fd]/90">
                      B.Tech CSE · AI &amp; ML
                    </p>
                  </div>
                  <span className="font-mono-label text-[9px] uppercase tracking-[0.2em] text-[#b7c8eb]/80">
                    MUMBAI
                  </span>
                </figcaption>
              </motion.div>

              {/* Floating Hanging Developer ID Card (reference 00:00.0 signature element) */}
              <motion.div
                initial={
                  reducedMotion
                    ? { opacity: 1 }
                    : { opacity: 0, y: 20, scale: 0.92 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.85, delay: 0.78, ease: CINEMA_EASE }}
                className="hero-dev-card-float absolute -bottom-5 -left-5 z-20 hidden w-[142px] overflow-hidden rounded-lg border border-[#e9d5ff]/35 bg-[#f4f3f8] p-2.5 text-[#0b0d19] shadow-[0_20px_50px_rgba(0,0,0,0.68)] lg:block"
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
                    <p className="truncate font-display text-[10px] font-bold leading-tight text-[#0b0d19]">
                      Prapti G.
                    </p>
                    <p className="truncate font-mono-label text-[7px] uppercase tracking-[0.08em] text-[#4b5563]">
                      AI/ML · 2028
                    </p>
                    <p className="font-mono-label text-[7px] text-[#7c5cd6]">
                      CGPA 7.29
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.figure>
          </motion.div>

          {/* MOBILE ONLY: Supporting Copy, Descriptor & Touch-Friendly CTAs */}
          <div className="order-3 md:hidden">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.56, ease: CINEMA_EASE }}
              className="mx-auto max-w-md text-center text-[15px] leading-relaxed text-[#b8c1d6]"
            >
              Exploring the intersection of intelligent systems, thoughtful design and meaningful technology.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.64, ease: CINEMA_EASE }}
              className="mx-auto mt-3 max-w-sm text-center font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#9eb0d8]"
            >
              AI/ML Engineering Student · Full-Stack Developer · Creative Thinker
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.74, ease: CINEMA_EASE }}
              className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center"
            >
              <a
                href="#work"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#f4f5f8] px-6 py-3 font-mono-label text-[11px] font-medium uppercase tracking-[0.18em] text-[#05060d] active:scale-[0.98] sm:w-auto"
              >
                <span>Explore my work</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[#b7c8eb]/30 bg-white/[0.04] px-6 py-3 font-mono-label text-[11px] font-medium uppercase tracking-[0.18em] text-[#f4f5f8] active:scale-[0.98] sm:w-auto"
              >
                <span>Let&apos;s connect</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#c4b5fd]" />
              </a>
            </motion.div>
          </div>
        </div>

        {/* ROW 2: Scroll-Linked 3D Perspective Laptop Stage (reference 00:02.0–00:04.0) */}
        <div
          className="mt-14 border-t border-white/[0.08] pt-10 lg:mt-16 lg:pt-12"
          style={isMobile || reducedMotion ? undefined : { perspective: '1600px' }}
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono-label text-[10px] uppercase tracking-[0.24em] text-[#c4b5fd]/85">
              Interactive Preview · Featured Builds
            </span>
            <span className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-zinc-500">
              Real Project Interfaces
            </span>
          </div>
          <motion.div
            style={
              isMobile || reducedMotion
                ? undefined
                : {
                    rotateX: scrollLaptopRotateX,
                    scale: scrollLaptopScale,
                    transformOrigin: 'center bottom',
                    transformStyle: 'preserve-3d',
                  }
            }
          >
            <HeroLaptopShowcase />
          </motion.div>
        </div>
      </div>

      {/* LAYER 6: Bottom Scroll Cue Rail */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.85, delay: 0.95, ease: CINEMA_EASE }}
        className="hero-container relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between border-t border-white/[0.07] px-4 py-4 sm:px-8 lg:px-10"
      >
        <a
          href="#about"
          className="group inline-flex min-h-[40px] items-center gap-3 font-mono-label text-[10px] uppercase tracking-[0.24em] text-zinc-400 transition-colors hover:text-white"
        >
          <span className="relative h-5 w-px overflow-hidden bg-white/15">
            <span className="hero-scroll-drop absolute inset-0 bg-[#c4b5fd]" />
          </span>
          <span>Scroll to explore</span>
        </a>

        <div className="flex items-center gap-5 font-mono-label text-[10px] uppercase tracking-[0.22em] text-zinc-500">
          <a
            href={PROFILE.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden transition-colors hover:text-white sm:inline-block"
          >
            GitHub
          </a>
          <span className="text-[#c4b5fd]/85">00 / 05</span>
        </div>
      </motion.div>
    </section>
  );
};
