import React from 'react';
import { motion } from 'framer-motion';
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

export const JourneySection: React.FC = () => {
  const { isMobile, reducedMotion } = useDeviceCapabilities();
  const use3D = !isMobile && !reducedMotion;

  return (
    <section
      id="journey"
      aria-label="Experience, Education and Certifications"
      className="cinema-section-pad relative overflow-x-clip overflow-y-hidden border-t border-[#a78bfa]/15 bg-[linear-gradient(180deg,#05030b_0%,#080512_58%,#06070c_100%)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-[-8%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.16),transparent_70%)] blur-3xl"
      />
      <div aria-hidden="true" className="crt-scanlines pointer-events-none absolute inset-0 opacity-25" />

      <div className="cinema-container relative z-10">
        {/* 04 · EXPERIENCE & EDUCATION */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: CINEMA_EASE }}
          className="border-b border-[#a78bfa]/18 pb-7"
        >
          <div className="flex flex-wrap items-baseline gap-3 sm:gap-4">
            <span className="cinema-outline-num font-display font-bold">
              04
            </span>
            <span className="font-mono-label text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#c4b5fd]">
              <GlitchDecodeText text="Experience & Education" />
            </span>
          </div>
          <h2 className="cinema-heading mt-3 font-display font-semibold text-white sm:mt-4">
            Background &amp; building journey.
          </h2>
        </motion.div>

        <div
          className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 sm:gap-8 lg:grid-cols-2"
          style={use3D ? { perspective: '1200px' } : undefined}
        >
          {/* EDUCATION */}
          <motion.article
            initial={{ opacity: 0, y: 20, rotateX: use3D ? 8 : 0 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.65, ease: CINEMA_EASE }}
            className="group relative flex flex-col justify-between overflow-hidden rounded-[6px] border border-[#a78bfa]/22 bg-[#0b0616]/90 p-5 sm:p-8 transition-colors hover:border-[#c4b5fd]/50"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-mono-label text-[10px] uppercase tracking-[0.2em] text-[#c084fc]">
                  <GraduationCap className="h-4 w-4 shrink-0" />
                  Education
                </span>
                <span className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-zinc-400">
                  Expected {RESUME_EDUCATION.expectedGraduation}
                </span>
              </div>

              <h3 className="mt-5 font-display text-xl font-semibold leading-snug text-white sm:text-2xl">
                {RESUME_EDUCATION.degree}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#c4b5fd]/90">
                {RESUME_EDUCATION.institution}
              </p>
              <p className="mt-1 text-xs text-zinc-400">{RESUME_EDUCATION.location}</p>
            </div>

            <div className="mt-7 grid grid-cols-2 gap-4 border-t border-[#a78bfa]/16 pt-5 font-mono-label">
              <div>
                <span className="block text-[9px] uppercase tracking-[0.18em] text-zinc-500">
                  Academic Year
                </span>
                <span className="mt-1 block text-sm text-white">{RESUME_EDUCATION.year}</span>
              </div>
              <div>
                <span className="block text-[9px] uppercase tracking-[0.18em] text-zinc-500">
                  CGPA
                </span>
                <span className="mt-1 block text-sm text-[#e9d5ff]">{RESUME_EDUCATION.cgpa}</span>
              </div>
            </div>
          </motion.article>

          {/* EXPERIENCE */}
          <motion.article
            initial={{ opacity: 0, y: 20, rotateX: use3D ? 8 : 0 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.65, delay: 0.06, ease: CINEMA_EASE }}
            className="group relative flex flex-col justify-between overflow-hidden rounded-[6px] border border-[#a78bfa]/22 bg-[#0b0616]/90 p-5 sm:p-8 transition-colors hover:border-[#c4b5fd]/50"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-mono-label text-[10px] uppercase tracking-[0.2em] text-[#c084fc]">
                  <Terminal className="h-4 w-4 shrink-0" />
                  Experience
                </span>
                <span className="rounded-full border border-[#a78bfa]/30 bg-[#7c3aed]/18 px-2.5 py-0.5 font-mono-label text-[9px] uppercase tracking-[0.16em] text-[#e9d5ff]">
                  {RESUME_EXPERIENCE.mode}
                </span>
              </div>

              <h3 className="mt-5 font-display text-xl font-semibold leading-snug text-white sm:text-2xl">
                {RESUME_EXPERIENCE.title}
              </h3>
              <p className="mt-1 text-xs text-zinc-400">{RESUME_EXPERIENCE.location}</p>

              <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[#d4d4e8]">
                {RESUME_EXPERIENCE.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#a78bfa]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.article>
        </div>

        {/* 05 · CERTIFICATIONS */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: CINEMA_EASE }}
          className="mt-20 border-b border-[#a78bfa]/18 pb-7 sm:mt-24"
        >
          <div className="flex flex-wrap items-baseline gap-3 sm:gap-4">
            <span className="cinema-outline-num font-display font-bold">
              05
            </span>
            <span className="font-mono-label text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#c4b5fd]">
              <GlitchDecodeText text="Certifications // Verified" />
            </span>
          </div>
          <h2 className="cinema-heading mt-3 font-display font-semibold text-white sm:mt-4">
            Verified credentials.
          </h2>
        </motion.div>

        <div
          className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:gap-6 md:grid-cols-2"
          style={use3D ? { perspective: '1200px' } : undefined}
        >
          {RESUME_CERTIFICATIONS.map((cert, idx) => (
            <motion.a
              key={cert.id}
              href={cert.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 18, rotateX: use3D ? 7 : 0 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.55, delay: idx * 0.06, ease: CINEMA_EASE }}
              className="group relative flex min-h-[180px] flex-col justify-between overflow-hidden rounded-[6px] border border-[#a78bfa]/24 bg-[linear-gradient(155deg,rgba(25,11,48,0.8),rgba(8,5,16,0.95))] p-5 sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#e9d5ff]/55 hover:shadow-[0_0_50px_rgba(124,58,237,0.22)] active:scale-[0.99]"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-mono-label text-[10px] uppercase tracking-[0.2em] text-[#c4b5fd]">
                    <Award className="h-4 w-4 shrink-0 text-[#c084fc]" />
                    {cert.issuer} · {cert.platform}
                  </span>
                  <span className="font-mono-label text-[10px] tracking-[0.16em] text-[#a78bfa]/70">
                    {cert.code}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-white transition-colors group-hover:text-[#f3e8ff] sm:text-2xl">
                  {cert.title}
                </h3>
              </div>

              <div className="mt-6 flex min-h-[44px] items-center justify-between border-t border-[#a78bfa]/16 pt-3">
                <span className="font-mono-label text-[10px] uppercase tracking-[0.18em] text-[#c4b5fd]">
                  Verify on Coursera
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#e9d5ff] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </motion.a>
          ))}
        </div>

        {/* Languages Rail */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: CINEMA_EASE }}
          className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#a78bfa]/15 pt-6 font-mono-label text-[10px] uppercase tracking-[0.18em] sm:mt-12"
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
