import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { PROFILE } from '../data/portfolio';
import { RESUME_ABOUT, RESUME_EDUCATION } from '../data/resume';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';
import { DigitalPortraitCanvas } from './DigitalPortraitCanvas';
import { GlitchDecodeText } from './GlitchDecodeText';

const CINEMA_EASE = [0.16, 1, 0.3, 1] as const;

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [entered, setEntered] = useState(false);
  const { isMobile, isTablet, reducedMotion } = useDeviceCapabilities();

  const use3D = !isMobile && !reducedMotion;

  // Scroll-driven 3D camera choreography (Reference Video 2: 00:05–00:07)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const gridRotateX = useTransform(
    scrollYProgress,
    [0, 0.55, 1],
    [isTablet ? 12 : 22, isTablet ? 6 : 8, 0]
  );
  const gridScale = useTransform(scrollYProgress, [0, 0.5], [1.14, 1.04]);
  const scanBarY = useTransform(scrollYProgress, [0.1, 0.85], ['0%', '100%']);
  const leftColX = useTransform(scrollYProgress, [0.05, 0.42], [-28, 0]);
  const rightColX = useTransform(scrollYProgress, [0.05, 0.42], [28, 0]);
  const portraitScale = useTransform(scrollYProgress, [0.05, 0.48], [0.92, 1.02]);

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-label="About Prapti Gandhi"
      className="cinema-section-pad relative overflow-x-clip overflow-y-hidden border-t border-[#a78bfa]/15 bg-[#040308]"
    >
      {/* Curved CRT Perspective Purple Wireframe Grid — Scrub-Driven Camera */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          className="cinema-wire-grid cinema-grid-pulse absolute -inset-x-[12%] -inset-y-[10%] opacity-50"
          style={
            use3D
              ? {
                  rotateX: gridRotateX,
                  scale: gridScale,
                  transformPerspective: 900,
                }
              : undefined
          }
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_50%_46%,rgba(124,58,237,0.22)_0%,rgba(22,10,44,0.68)_52%,#040308_88%)]" />
        {/* Scroll-linked horizontal CRT scanline bar */}
        {!reducedMotion && (
          <motion.div
            style={{ top: scanBarY }}
            className="absolute inset-x-0 h-14 bg-gradient-to-b from-transparent via-[#c4b5fd]/14 to-transparent"
          />
        )}
        <div className="crt-vignette absolute inset-0" />
        <div className="crt-scanlines absolute inset-0 opacity-40" />
      </div>

      <div className="cinema-container relative z-10">
        {/* Section Index Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          onViewportEnter={() => setEntered(true)}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: CINEMA_EASE }}
          className="mb-10 flex flex-wrap items-end justify-between gap-3 border-b border-[#a78bfa]/18 pb-6 lg:mb-12"
        >
          <div className="flex flex-wrap items-baseline gap-3 sm:gap-4">
            <span className="cinema-outline-num font-display font-bold">
              01
            </span>
            <span className="font-mono-label text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#c4b5fd]">
              <GlitchDecodeText text="Digital Identity // About" trigger={entered} />
            </span>
          </div>
          <span className="hidden font-mono-label text-[10px] uppercase tracking-[0.22em] text-[#a78bfa]/75 sm:inline-block">
            {RESUME_ABOUT.location}
          </span>
        </motion.div>

        {/* Responsive Composition: Mobile stacks nicely (Portrait -> Identity -> Spec), Desktop 3-col CRT */}
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-8 lg:gap-10">
          {/* LEFT: Identity Name & AI/ML Title (scroll-linked inward glide) */}
          <motion.div
            style={use3D ? { x: leftColX } : undefined}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, ease: CINEMA_EASE }}
            className="order-1 flex flex-col items-start md:col-span-6 lg:col-span-4"
          >
            <p className="font-mono-label text-[10px] uppercase tracking-[0.24em] text-[#c4b5fd]/80">
              // IDENTITY_NODE
            </p>
            <h2
              data-text={RESUME_ABOUT.name}
              className="cinema-glitch cinema-heading mt-3 font-display font-bold text-white"
            >
              <GlitchDecodeText text={RESUME_ABOUT.name} trigger={entered} scrambleOnHover />
            </h2>
            <p className="mt-3 font-mono-label text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#c084fc]">
              // {RESUME_ABOUT.discipline}
            </p>

            <p className="mt-5 max-w-prose text-sm leading-[1.78] text-[#d4d4e8]">
              {RESUME_ABOUT.summary}
            </p>

            <div className="mt-6 w-full space-y-1.5 border-t border-[#a78bfa]/20 pt-5 font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#c4b5fd]/85">
              <p>{RESUME_EDUCATION.degree}</p>
              <p className="text-zinc-400">
                {RESUME_EDUCATION.year} · CGPA {RESUME_EDUCATION.cgpa} · Class of{' '}
                {RESUME_EDUCATION.expectedGraduation}
              </p>
            </div>
          </motion.div>

          {/* CENTER: Real Portrait Rendered via Adaptive Halftone CRT Pixel Decode (scroll-linked zoom) */}
          <motion.div
            style={use3D ? { scale: portraitScale } : undefined}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.75, delay: 0.06, ease: CINEMA_EASE }}
            className="order-2 md:col-span-6 lg:col-span-4"
          >
            <DigitalPortraitCanvas
              src={PROFILE.avatarUrl}
              alt="Digital identity portrait of Prapti Gandhi"
            />
          </motion.div>

          {/* RIGHT: Editorial Digital Spec Box (scroll-linked inward glide) */}
          <motion.div
            style={use3D && !isTablet ? { x: rightColX } : undefined}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, delay: 0.1, ease: CINEMA_EASE }}
            className="order-3 flex flex-col md:col-span-12 lg:col-span-4"
          >
            <div className="relative overflow-hidden rounded-[4px] border border-[#a78bfa]/28 bg-[#0b0616]/85 p-5 sm:p-6 backdrop-blur-sm">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#c4b5fd]/60 to-transparent"
              />
              <p className="font-mono-label text-[10px] uppercase tracking-[0.22em] text-[#c4b5fd]/80">
                PROFILE.SPEC // 2026
              </p>
              <p className="mt-3.5 font-mono-label text-[11px] sm:text-xs uppercase leading-[1.85] tracking-[0.09em] text-[#e9d5ff]">
                {RESUME_ABOUT.status}.
              </p>
              <p className="mt-3.5 max-w-prose text-sm leading-[1.7] text-[#b4b0c9]">
                {RESUME_ABOUT.identityNote}
              </p>
              <div className="mt-5 grid grid-cols-2 gap-3 border-t border-[#a78bfa]/18 pt-4 font-mono-label text-[10px] uppercase tracking-[0.15em]">
                <div>
                  <span className="block text-zinc-500">Institution</span>
                  <span className="mt-1 block text-[#e9d5ff]">SVKM&apos;s SBMCE</span>
                </div>
                <div>
                  <span className="block text-zinc-500">Location</span>
                  <span className="mt-1 block text-[#e9d5ff]">Mumbai, India</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 3-Part Identity Pillars */}
        <div
          className="mt-14 grid grid-cols-1 gap-5 border-t border-[#a78bfa]/16 pt-10 sm:gap-6 md:grid-cols-3 lg:mt-16 lg:pt-12"
          style={use3D ? { perspective: '1100px' } : undefined}
        >
          {RESUME_ABOUT.pillars.map((pillar, idx) => (
            <motion.div
              key={pillar.code}
              initial={{ opacity: 0, y: 20, rotateX: use3D ? 8 : 0 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: idx * 0.06, ease: CINEMA_EASE }}
              className="group relative rounded-[4px] border border-[#a78bfa]/16 bg-[#0a0614]/80 p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#c4b5fd]/45 hover:bg-[#110a22]/90"
            >
              <div className="flex items-center gap-3">
                <span className="font-mono-label text-[11px] font-medium tracking-[0.22em] text-[#c084fc]">
                  {pillar.code}
                </span>
                <span className="h-px flex-1 bg-[#a78bfa]/18 transition-colors group-hover:bg-[#c4b5fd]/45" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-white">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-sm leading-[1.7] text-[#a7a3bc]">
                {pillar.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
