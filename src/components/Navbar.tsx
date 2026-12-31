import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const NAV_LINKS = [
  { num: '01', label: 'About', href: '#about' },
  { num: '02', label: 'Work', href: '#work' },
  { num: '03', label: 'Skills', href: '#skills' },
  { num: '04', label: 'Journey', href: '#journey' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'border-b border-white/10 bg-[#06070c]/88 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.35)]'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex w-full max-w-[96rem] items-center justify-between gap-3 px-4 py-3.5 sm:px-8 lg:px-10 2xl:px-14">
        <a
          href="#top"
          className="group flex min-w-0 items-center gap-2 font-display text-xs font-semibold tracking-[0.14em] text-white transition-opacity hover:opacity-85 sm:gap-2.5 sm:text-sm sm:tracking-[0.2em]"
        >
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#9ec0d9] transition-transform duration-300 group-hover:scale-125" />
          <span className="truncate">{PROFILE.wordmark}</span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative flex items-center gap-1.5 py-1 text-xs font-medium tracking-[0.06em] text-[#a8b0c2] transition-colors hover:text-white"
            >
              <span className="font-mono-label text-[10px] text-[#6c758b] transition-colors group-hover:text-[#9ec0d9]">
                {link.num}
              </span>
              <span>{link.label}</span>
              <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#9ec0d9]/70 transition-transform duration-300 ease-out group-hover:scale-x-100" />
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-full border border-white/20 bg-white/[0.06] px-4 py-1.5 font-mono-label text-[10px] font-medium uppercase tracking-[0.18em] text-white backdrop-blur-sm transition-all duration-300 hover:border-white hover:bg-[#f4f5f8] hover:text-[#06070c]"
          >
            Let&apos;s connect
          </a>
        </nav>

        {/* Mobile Menu Button (44×44px accessible touch target) */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#0b0e18]/80 text-zinc-200 backdrop-blur-md transition-colors hover:border-white/30 hover:text-white md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Nav Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-white/10 bg-[#06070c]/96 backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col space-y-1 px-5 py-5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[44px] items-center gap-3 py-2.5 text-base font-medium text-zinc-200 transition-colors hover:text-white"
                  >
                    <span className="font-mono-label text-[11px] text-[#9ec0d9]/80">
                      {link.num}
                    </span>
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
              <li className="pt-3">
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex w-full items-center justify-center rounded-full bg-[#f4f5f8] px-5 py-3 font-mono-label text-[11px] font-medium uppercase tracking-[0.18em] text-[#06070c]"
                >
                  Let&apos;s connect
                </a>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
