import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { ContactCustomCursor } from './ContactCustomCursor';

const EASE = [0.16, 1, 0.3, 1] as const;

const CONTACT_OPTIONS = [
  {
    label: 'Email',
    detail: PROFILE.contact.email,
    href: `mailto:${PROFILE.contact.email}`,
    icon: Mail,
    external: false,
  },
  {
    label: 'GitHub',
    detail: 'github.com/prapti2309',
    href: PROFILE.contact.github,
    icon: Github,
    external: true,
  },
  {
    label: 'LinkedIn',
    detail: 'linkedin.com/in/prapti-gandhi',
    href: PROFILE.contact.linkedin,
    icon: Linkedin,
    external: true,
  },
];

export const ContactSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isContactActive, setIsContactActive] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsContactActive(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/[0.08] bg-[linear-gradient(180deg,#080b14_0%,#05060b_100%)] py-28 sm:py-36"
    >
      {/* Subtle radial glow behind contact CTA */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[420px] bg-[radial-gradient(ellipse_60%_70%_at_50%_100%,rgba(78,99,153,0.16),transparent_72%)]"
      />

      {/* Custom ring+dot cursor — ONLY active on Contact */}
      <ContactCustomCursor active={isContactActive} />

      <div className="relative z-20 mx-auto max-w-5xl px-5 text-center sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: EASE }}
        >
          <div className="inline-flex items-center gap-3 font-mono-label text-[11px] uppercase tracking-[0.26em] text-[#9ec0d9]/85">
            <span>05</span>
            <span className="h-px w-8 bg-white/15" />
            <span>Contact</span>
          </div>

          <h2 className="mt-6 font-display text-[clamp(2.6rem,7vw,5.4rem)] font-bold leading-[0.98] tracking-[-0.04em] text-[#f4f5f8]">
            Got an idea?
            <span className="text-outline mt-1 block">
              Let&apos;s talk.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-md text-sm sm:text-base text-[#9ca5b8]">
            Open to conversations about software engineering, AI/ML projects, collaborations, and new opportunities.
          </p>
        </motion.div>

        {/* Minimal interactive contact choices */}
        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6">
          {CONTACT_OPTIONS.map((option, idx) => {
            const Icon = option.icon;
            return (
              <motion.a
                key={option.label}
                href={option.href}
                target={option.external ? '_blank' : undefined}
                rel={option.external ? 'noopener noreferrer' : undefined}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE }}
                className="group relative flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#0d101b]/90 px-6 py-10 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#9ec0d9]/40 hover:bg-[#131726] focus-visible:-translate-y-1 focus-visible:border-[#9ec0d9]/60"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f4f5f8] text-[#06070c] shadow-[0_10px_32px_rgba(158,192,217,0.14)] transition-transform duration-300 group-hover:scale-105">
                  <Icon className="h-6 w-6 stroke-[1.75]" />
                </div>
                <span className="mt-5 font-display text-base font-medium text-white">
                  {option.label}
                </span>
                <span className="mt-1 text-xs text-[#9ca5b8] transition-colors group-hover:text-white">
                  {option.detail}
                </span>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
};
