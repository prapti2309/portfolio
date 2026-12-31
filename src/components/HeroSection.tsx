import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { MagneticButton } from './MagneticButton';

const CINEMA_EASE = [0.16, 1, 0.3, 1] as const;

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Subtle normalized pointer coordinates (-1..1) for layered depth parallax
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 70, damping: 20, mass: 0.8 });
  const smoothY = useSpring(pointerY, { stiffness: 70, damping: 20, mass: 0.8 });

  // Depth planes (restraint keeps the portrait feeling weighty and editorial)
  const bgWordmarkX = useTransform(smoothX, [-1, 1], [-18, 18]);
  const bgWordmarkY = useTransform(smoothY, [-1, 1], [-10, 10]);
  const portraitX = useTransform(smoothX, [-1, 1], [10, -10]);
  const portraitY = useTransform(smoothY, [-1, 1], [7, -7]);
  const glowX = useTransform(smoothX, [-1, 1], [-28, 28]);
  const glowY = useTransform(smoothY, [-1, 1], [-20, 20]);

  // Subtle scroll-triggered parallax exit as user scrolls into About
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const scrollPortraitY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const scrollTextY = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const scrollHeroOpacity = useTransform(scrollYProgress, [0, 0.92], [1, 0.32]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion || e.pointerType === 'touch') return;
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const portraitMotionStyle = reducedMotion
    ? undefined
    : { x: portraitX, y: portraitY };

  const wordmarkMotionStyle = reducedMotion
    ? undefined
    : { x: bgWordmarkX, y: bgWordmarkY };

  const glowMotionStyle = reducedMotion
    ? undefined
    : { x: glowX, y: glowY };

  const scrollTextStyle = reducedMotion
    ? undefined
    : { y: scrollTextY, opacity: scrollHeroOpacity };

  const scrollPortraitStyle = reducedMotion
    ? undefined
    : { y: scrollPortraitY };

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-label="Introduction"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-x-clip bg-[#06070c] pt-20 sm:pt-24"
    >
      {/* LAYER 1: Ambient navy / charcoal / indigo cinema gradients */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, ease: CINEMA_EASE }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Base vertical tonal depth */}
        <div className="absolute inset-0 bg-[linear-gradient(165deg,#05060b_0%,#090e1d_48%,#06070d_100%)]" />

        {/* Subtle volumetric diagonal studio light beam */}
        <div className="absolute -top-1/4 right-[-10%] h-[130%] w-[65%] rotate-[14deg] bg-[radial-gradient(ellipse_at_50%_30%,rgba(116,149,198,0.16)_0%,rgba(54,72,126,0.08)_38%,transparent_72%)] blur-3xl animate-ambient-breathe" />

        {/* Secondary deep indigo anchor light bottom-left */}
        <div className="absolute -bottom-32 -left-24 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(56,70,130,0.16)_0%,transparent_68%)] blur-3xl" />

        {/* Interactive soft halo drifting behind the portrait */}
        <motion.div
          style={glowMotionStyle}
          className="absolute top-[14%] right-[4%] hidden h-[680px] w-[560px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(124,169,188,0.18)_0%,rgba(67,88,148,0.11)_42%,transparent_72%)] blur-3xl lg:block"
        />

        {/* Subtle architectural hairline vertical grid */}
        <div className="editorial-grid-lines absolute inset-0 mx-auto max-w-[1440px] opacity-80" />

        {/* Ultra-fine film grain */}
        <div className="cinema-grain absolute inset-0 opacity-[0.032] mix-blend-screen" />

        {/* Seamless bottom fade into the rest of the site */}
        <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#06070c] via-[#06070c]/80 to-transparent" />
      </motion.div>

      {/* LAYER 2: Giant muted/outlined background wordmark (reference video depth cue) */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.25, delay: 0.2, ease: CINEMA_EASE }}
        style={wordmarkMotionStyle}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[26%] z-[1] hidden select-none justify-center overflow-hidden sm:flex lg:top-[18%]"
      >
        <span className="text-outline-dim whitespace-nowrap font-display text-[clamp(7rem,19vw,19rem)] font-bold leading-none tracking-[-0.055em]">
          {PROFILE.firstName}
        </span>
      </motion.div>

      {/* LAYER 3: Main Editorial Composition */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-5 pb-10 pt-6 sm:px-8 lg:px-10 lg:pb-6 lg:pt-4">
        <div className="grid w-full grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-6 lg:gap-8">
          {/* LEFT: Editorial Typography & Controls */}
          <motion.div
            style={scrollTextStyle}
            className="order-1 flex flex-col md:col-span-7 lg:col-span-7"
          >
            {/* Upper Edition Label */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.12, ease: CINEMA_EASE }}
              className="flex items-center gap-3.5"
            >
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#9ec0d9] shadow-[0_0_10px_rgba(158,192,217,0.8)]" />
              <span className="font-mono-label text-[11px] font-medium uppercase tracking-[0.26em] text-[#a8b6d4]">
                {PROFILE.editionLabel}
              </span>
              <span className="hidden h-px w-10 bg-white/15 sm:inline-block" />
              <span className="hidden font-mono-label text-[10px] uppercase tracking-[0.22em] text-zinc-500 sm:inline-block">
                {PROFILE.shortLocation}
              </span>
            </motion.div>

            {/* Oversized Masked Line-by-Line Headline */}
            <h1 className="mt-6 font-display text-[clamp(2.65rem,7.8vw,6.25rem)] font-bold leading-[0.95] tracking-[-0.04em] sm:mt-7 md:text-[clamp(2.9rem,5.4vw,5.8rem)] lg:text-[clamp(3.6rem,5.8vw,6.15rem)]">
              {PROFILE.headlineLines.map((line, index) => (
                <span key={line.text} className="block overflow-hidden pb-[0.06em]">
                  <motion.span
                    initial={
                      reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: '108%' }
                    }
                    animate={{ opacity: 1, y: '0%' }}
                    transition={{
                      duration: 0.92,
                      delay: 0.24 + index * 0.12,
                      ease: CINEMA_EASE,
                    }}
                    className={
                      line.variant === 'outline'
                        ? 'text-outline block'
                        : 'block text-[#f4f5f8]'
                    }
                  >
                    {line.text}
                  </motion.span>
                </span>
              ))}
            </h1>

            {/* Desktop/Tablet Identity, Supporting Copy & CTAs (shown beside portrait) */}
            <div className="hidden md:block">
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.68, ease: CINEMA_EASE }}
                className="mt-7 max-w-lg text-[15px] leading-[1.7] text-[#a8b0c2] lg:mt-8 lg:text-[17px]"
              >
                {PROFILE.subheadline}
              </motion.p>

              {/* Editorial Identity Divider */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.78, ease: CINEMA_EASE }}
                className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-white/10 pt-5 lg:mt-8 lg:max-w-lg"
              >
                <span className="font-mono-label text-[11px] font-medium uppercase tracking-[0.22em] text-white">
                  {PROFILE.wordmark}
                </span>
                <span aria-hidden="true" className="text-[#9ec0d9]/60">
                  —
                </span>
                <span className="text-xs tracking-[0.04em] text-[#8d96aa]">
                  {PROFILE.identityLine}
                </span>
              </motion.div>

              {/* Magnetic CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.9, ease: CINEMA_EASE }}
                className="mt-8 flex flex-wrap items-center gap-4 lg:mt-9"
              >
                <MagneticButton>
                  <a
                    href="#work"
                    className="group inline-flex items-center gap-2.5 rounded-full bg-[#f4f5f8] px-7 py-3.5 font-mono-label text-[11px] font-medium uppercase tracking-[0.18em] text-[#06070c] shadow-[0_12px_36px_rgba(158,192,217,0.14)] transition-all duration-300 hover:bg-white hover:shadow-[0_16px_44px_rgba(158,192,217,0.24)] active:scale-[0.98]"
                  >
                    <span>Explore my work</span>
                    <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                  </a>
                </MagneticButton>

                <MagneticButton strength={0.16}>
                  <a
                    href="#contact"
                    className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.03] px-7 py-3.5 font-mono-label text-[11px] font-medium uppercase tracking-[0.18em] text-[#f4f5f8] backdrop-blur-sm transition-all duration-300 hover:border-[#9ec0d9]/50 hover:bg-[#9ec0d9]/10 active:scale-[0.98]"
                  >
                    <span>Let&apos;s connect</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#9ec0d9] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </MagneticButton>
              </motion.div>
            </div>
          </motion.div>

          {/* RIGHT: Sculptural Editorial Portrait Stage */}
          <motion.div
            style={scrollPortraitStyle}
            className="order-2 flex flex-col items-center md:col-span-5 md:items-end lg:col-span-5"
          >
            <motion.figure
              style={portraitMotionStyle}
              className="group relative w-full max-w-[340px] sm:max-w-[380px] md:max-w-[400px] lg:max-w-[450px]"
            >
              {/* Subtle outer editorial hairline frame marks */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.95, ease: CINEMA_EASE }}
                aria-hidden="true"
                className="pointer-events-none hidden sm:block"
              >
                <span className="absolute -left-3 -top-3 h-5 w-5 border-l border-t border-[#9ec0d9]/35" />
                <span className="absolute -right-3 -top-3 h-5 w-5 border-r border-t border-[#9ec0d9]/35" />
                <span className="absolute -bottom-3 -left-3 h-5 w-5 border-b border-l border-white/15" />
                <span className="absolute -bottom-3 -right-3 h-5 w-5 border-b border-r border-white/15" />
              </motion.div>

              {/* Micro index label above portrait frame */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.85, ease: CINEMA_EASE }}
                className="mb-2.5 flex items-center justify-between px-0.5 font-mono-label text-[10px] uppercase tracking-[0.22em] text-zinc-500"
              >
                <span>FIG. 01 · PORTRAIT</span>
                <span className="text-[#9ec0d9]/75">AI/ML · SWE</span>
              </motion.div>

              {/* Ambient glow silhouette behind portrait plate */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 -z-10 rounded-[28px] bg-[radial-gradient(ellipse_at_50%_40%,rgba(124,169,188,0.22),rgba(48,66,120,0.1)_55%,transparent_78%)] opacity-80 blur-2xl transition-opacity duration-700 group-hover:opacity-100"
              />

              {/* Sculptural masked portrait plate — NOT a generic box card */}
              <motion.div
                initial={
                  reducedMotion
                    ? { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }
                    : { opacity: 0.15, clipPath: 'inset(100% 0% 0% 0%)' }
                }
                animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
                transition={{ duration: 1.15, delay: 0.32, ease: CINEMA_EASE }}
                className="relative aspect-[2/3] w-full overflow-hidden rounded-[2px] bg-[#0b1020] shadow-[0_32px_90px_rgba(0,0,0,0.75)] md:max-h-[min(70vh,610px)] lg:max-h-[min(74vh,660px)]"
              >
                {/* Actual portrait photograph — sharp, unmodified face & identity */}
                <motion.img
                  src={PROFILE.portraitUrl}
                  alt="Editorial portrait of Prapti Gandhi"
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  initial={reducedMotion ? { scale: 1 } : { scale: 1.09 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.35, delay: 0.32, ease: CINEMA_EASE }}
                  className="h-full w-full object-cover object-[50%_12%] brightness-[0.91] contrast-[1.06] saturate-[0.93] transition-[transform,filter] duration-700 ease-out group-hover:scale-[1.02] group-hover:brightness-[0.95]"
                />

                {/* Subtle cool-indigo editorial colour grading glaze (keeps skin warm & true) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(14,22,46,0.22)_0%,transparent_28%,transparent_64%,rgba(6,8,16,0.78)_100%)]"
                />

                {/* Soft lateral studio vignette blending bright wall into obsidian hero */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_88%_88%_at_50%_40%,transparent_54%,rgba(8,11,22,0.52)_100%)]"
                />

                {/* Delicate top rim hairline */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#9ec0d9]/45 to-transparent"
                />

                {/* Subtle bottom portrait caption strictly over lower edge (never over face) */}
                <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 px-4 pb-4 pt-12 sm:px-5 sm:pb-5">
                  <div>
                    <p className="font-display text-sm font-semibold tracking-[0.02em] text-white sm:text-base">
                      {PROFILE.name}
                    </p>
                    <p className="font-mono-label mt-0.5 text-[10px] uppercase tracking-[0.18em] text-[#b9c6df]/85">
                      B.Tech CSE · AI &amp; ML
                    </p>
                  </div>
                  <span className="font-mono-label text-[10px] uppercase tracking-[0.18em] text-[#9ec0d9]/85">
                    2026
                  </span>
                </figcaption>
              </motion.div>
            </motion.figure>
          </motion.div>

          {/* MOBILE ONLY: Supporting Copy, Identity & CTAs below portrait */}
          <div className="order-3 md:hidden">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.75, ease: CINEMA_EASE }}
              className="mx-auto max-w-md text-center text-[15px] leading-relaxed text-[#a8b0c2]"
            >
              {PROFILE.subheadline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.85, ease: CINEMA_EASE }}
              className="mt-5 text-center"
            >
              <p className="font-mono-label text-[11px] font-medium uppercase tracking-[0.22em] text-white">
                {PROFILE.wordmark}
              </p>
              <p className="mt-1 text-xs text-[#8d96aa]">{PROFILE.identityLine}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.95, ease: CINEMA_EASE }}
              className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center"
            >
              <a
                href="#work"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#f4f5f8] px-6 py-3.5 font-mono-label text-[11px] font-medium uppercase tracking-[0.18em] text-[#06070c] active:scale-[0.98] sm:w-auto"
              >
                <span>Explore my work</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-6 py-3.5 font-mono-label text-[11px] font-medium uppercase tracking-[0.18em] text-[#f4f5f8] active:scale-[0.98] sm:w-auto"
              >
                <span>Let&apos;s connect</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#9ec0d9]" />
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* LAYER 4: Bottom Editorial Scroll & Index Rail */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: 1.08, ease: CINEMA_EASE }}
        className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between border-t border-white/[0.07] px-5 py-4 sm:px-8 lg:px-10"
      >
        <a
          href="#about"
          className="group inline-flex items-center gap-3 font-mono-label text-[10px] uppercase tracking-[0.24em] text-zinc-400 transition-colors hover:text-white"
        >
          <span className="relative h-5 w-px overflow-hidden bg-white/15">
            <span className="animate-scroll-cue absolute inset-0 bg-[#9ec0d9]" />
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
          <a
            href={PROFILE.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden transition-colors hover:text-white sm:inline-block"
          >
            LinkedIn
          </a>
          <span className="text-[#9ec0d9]/80">00 / 05</span>
        </div>
      </motion.div>
    </section>
  );
};
