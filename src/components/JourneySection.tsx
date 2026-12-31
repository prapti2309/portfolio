import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Award, GraduationCap, Terminal } from 'lucide-react';
import {
  RESUME_CERTIFICATIONS,
  RESUME_EDUCATION,
  RESUME_EXPERIENCE,
  RESUME_LANGUAGES,
} from '../data/resume';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';
import { GlitchDecodeText } from './GlitchDecodeText';

const CINEMA_EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Recreates Reference Video Sequence 4 (00:11.5–00:15.5):
 * Oversized numbered stages (01–04) gliding horizontally with a scroll-linked
 * glowing SVG progress wave line & travelling light orb (reverses cleanly on scroll up).
 */
export const JourneySection: React.FC = () => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const { isMobile, reducedMotion } = useDeviceCapabilities();

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 85%', 'end 30%'],
  });

  // Scroll-linked horizontal rail glide & SVG progress wave stroke
  const railX = useTransform(scrollYProgress, [0, 1], ['6%', '-6%']);
  const pathLength = useTransform(scrollYProgress, [0, 1], [0.08, 1]);
  const orbX = useTransform(scrollYProgress, [0, 1], ['4%', '96%']);

  const STAGES = [
    {
      num: '01',
      tag: 'Education',
      icon: GraduationCap,
      title: RESUME_EDUCATION.degree,
      subtitle: RESUME_EDUCATION.institution,
      meta: `${RESUME_EDUCATION.year} · CGPA ${RESUME_EDUCATION.cgpa} · Class of ${RESUME_EDUCATION.expectedGraduation}`,
      bullets: [RESUME_EDUCATION.location],
    },
    {
      num: '02',
      tag: `Experience · ${RESUME_EXPERIENCE.mode}`,
      icon: Terminal,
      title: RESUME_EXPERIENCE.title,
      subtitle: RESUME_EXPERIENCE.location,
      meta: 'Self-Directed Engineering & Hackathons',
      bullets: RESUME_EXPERIENCE.highlights,
    },
    {
      num: '03',
      tag: `${RESUME_CERTIFICATIONS[0].issuer} · ${RESUME_CERTIFICATIONS[0].platform}`,
      icon: Award,
      title: RESUME_CERTIFICATIONS[0].title,
      subtitle: 'Verified Coursera Credential',
      meta: RESUME_CERTIFICATIONS[0].code,
      href: RESUME_CERTIFICATIONS[0].verifyUrl,
    },
    {
      num: '04',
      tag: `${RESUME_CERTIFICATIONS[1].issuer} · ${RESUME_CERTIFICATIONS[1].platform}`,
      icon: Award,
      title: RESUME_CERTIFICATIONS[1].title,
      subtitle: 'Verified Coursera Credential',
      meta: RESUME_CERTIFICATIONS[1].code,
      href: RESUME_CERTIFICATIONS[1].verifyUrl,
    },
  ];

  return (
    <section
      id="journey"
      ref={trackRef}
      aria-label="Experience, Education and Certifications Timeline"
      className="cinema-section-pad relative overflow-x-clip overflow-y-hidden border-t border-[#a78bfa]/15 bg-[linear-gradient(180deg,#05030b_0%,#080512_58%,#06070c_100%)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-[-8%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.16),transparent_70%)] blur-3xl"
      />
      <div aria-hidden="true" className="crt-scanlines pointer-events-none absolute inset-0 opacity-24" />

      <div className="cinema-container relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: CINEMA_EASE }}
          className="border-b border-[#a78bfa]/18 pb-7"
        >
          <div className="flex flex-wrap items-baseline gap-3 sm:gap-4">
            <span className="cinema-outline-num font-display font-bold">04</span>
            <span className="font-mono-label text-[10px] uppercase tracking-[0.24em] text-[#c4b5fd] sm:text-[11px]">
              <GlitchDecodeText text="Journey // Scroll Timeline" />
            </span>
          </div>
          <h2 className="cinema-heading mt-3 font-display font-semibold text-white sm:mt-4">
            Education, experience &amp; credentials.
          </h2>
        </motion.div>

        {/* Scroll-Linked Horizontal Numbered Timeline (01 -> 04) */}
        <motion.div
          style={isMobile || reducedMotion ? undefined : { x: railX }}
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-16"
        >
          {STAGES.map((stage, idx) => {
            const Icon = stage.icon;
            return (
              <motion.article
                key={stage.num}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, delay: idx * 0.06, ease: CINEMA_EASE }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-[6px] border border-[#a78bfa]/22 bg-[#0b0616]/90 p-6 transition-all duration-300 hover:border-[#c4b5fd]/55 hover:shadow-[0_0_44px_rgba(124,58,237,0.18)] sm:p-8"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-display text-5xl font-bold leading-none tracking-[-0.04em] text-white sm:text-6xl">
                      {stage.num}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#a78bfa]/28 bg-[#7c3aed]/16 px-2.5 py-1 font-mono-label text-[9px] uppercase tracking-[0.16em] text-[#e9d5ff]">
                      <Icon className="h-3.5 w-3.5 shrink-0 text-[#c084fc]" />
                      <span>{stage.tag}</span>
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-semibold leading-snug text-white sm:text-2xl">
                    {stage.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#c4b5fd]/85">{stage.subtitle}</p>
                  <p className="mt-2 font-mono-label text-[10px] uppercase tracking-[0.16em] text-zinc-400">
                    {stage.meta}
                  </p>

                  {stage.bullets && (
                    <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#d4d4e8]">
                      {stage.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#a78bfa]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {stage.href && (
                  <a
                    href={stage.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex min-h-[44px] w-full items-center justify-between border-t border-[#a78bfa]/18 pt-3 font-mono-label text-[10px] uppercase tracking-[0.18em] text-[#c4b5fd] transition-colors hover:text-white"
                  >
                    <span>Verify on Coursera</span>
                    <ArrowUpRight className="h-4 w-4 text-[#e9d5ff] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                )}
              </motion.article>
            );
          })}
        </motion.div>

        {/* Continuous Scroll-Linked Glowing SVG Wave Path & Moving Orb (reference 00:12–00:15) */}
        <div
          aria-hidden="true"
          className="relative mt-10 h-14 w-full overflow-hidden"
        >
          <svg
            viewBox="0 0 1200 60"
            preserveAspectRatio="none"
            className="h-full w-full"
          >
            <path
              d="M0,36 C220,10 380,54 600,30 C820,6 980,50 1200,26"
              fill="none"
              stroke="rgba(167,139,250,0.18)"
              strokeWidth="1.5"
            />
            <motion.path
              d="M0,36 C220,10 380,54 600,30 C820,6 980,50 1200,26"
              fill="none"
              stroke="url(#journeyWaveGrad)"
              strokeWidth="2.5"
              style={reducedMotion ? { pathLength: 1 } : { pathLength }}
            />
            <defs>
              <linearGradient id="journeyWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#7c3aed" />
                <stop offset="60%" stopColor="#c4b5fd" />
                <stop offset="100%" stopColor="#ffffff" />
              </linearGradient>
            </defs>
          </svg>
          {!reducedMotion && (
            <motion.span
              style={{ left: orbX }}
              className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_16px_4px_rgba(196,181,253,0.9)]"
            />
          )}
        </div>

        {/* Languages Rail */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: CINEMA_EASE }}
          className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#a78bfa]/15 pt-6 font-mono-label text-[10px] uppercase tracking-[0.18em]"
        >
          <span className="text-[#c4b5fd]/85">Languages //</span>
          {RESUME_LANGUAGES.map((lang) => (
            <span key={lang.language} className="text-zinc-300">
              {lang.language}{' '}
              <span className="text-zinc-500">({lang.level})</span>
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
