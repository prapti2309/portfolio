import React, { useEffect, useRef, useState } from 'react';
import { Mail, Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { ContactCustomCursor } from './ContactCustomCursor';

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
      className="relative overflow-hidden border-t border-white/10 py-24 sm:py-32"
    >
      {/* Animation 05 / Last Video: Custom ring+dot cursor — ONLY active on Contact */}
      <ContactCustomCursor active={isContactActive} />

      <div className="relative z-20 mx-auto max-w-4xl px-5 text-center sm:px-8">
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-zinc-400">
          Contact
        </p>
        <h2 className="mt-4 font-display text-4xl sm:text-5xl font-semibold tracking-tight text-white">
          Get in touch
        </h2>
        <p className="mx-auto mt-4 max-w-md text-sm sm:text-base text-zinc-400">
          Select how you would like to connect.
        </p>

        {/* Animation 04: Minimal interactive contact choices */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6">
          {CONTACT_OPTIONS.map((option) => {
            const Icon = option.icon;
            return (
              <a
                key={option.label}
                href={option.href}
                target={option.external ? '_blank' : undefined}
                rel={option.external ? 'noopener noreferrer' : undefined}
                className="group relative flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#111114]/90 px-6 py-10 transition-all duration-300 hover:-translate-y-1 hover:border-white/30 hover:bg-[#17171b] focus-visible:-translate-y-1 focus-visible:border-white/50"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-black shadow-[0_8px_30px_rgba(255,255,255,0.12)] transition-transform duration-300 group-hover:scale-105">
                  <Icon className="h-7 w-7 stroke-[1.75]" />
                </div>
                <span className="mt-5 font-display text-base font-medium text-white">
                  {option.label}
                </span>
                <span className="mt-1 text-xs text-zinc-400 transition-colors group-hover:text-zinc-300">
                  {option.detail}
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};
