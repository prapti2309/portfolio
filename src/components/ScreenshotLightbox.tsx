import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Lock, X } from 'lucide-react';
import { ResumeProject } from '../data/resume';

interface ScreenshotLightboxProps {
  project: ResumeProject | null;
  index: number;
  onChangeIndex: (next: number) => void;
  onClose: () => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;

export const ScreenshotLightbox: React.FC<ScreenshotLightboxProps> = ({
  project,
  index,
  onChangeIndex,
  onClose,
}) => {
  const screenshots = project?.screenshots ?? [];
  const current = screenshots[index];
  const isAdvocate = project?.visualType === 'advocate-browser';

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight' && screenshots.length > 1) {
        onChangeIndex((index + 1) % screenshots.length);
      } else if (e.key === 'ArrowLeft' && screenshots.length > 1) {
        onChangeIndex((index - 1 + screenshots.length) % screenshots.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, index, screenshots.length, onChangeIndex, onClose]);

  return (
    <AnimatePresence>
      {project && current && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} screenshot viewer`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/88 p-3 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.28, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            className={`relative flex max-h-[92svh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border shadow-[0_32px_100px_rgba(0,0,0,0.85)] ${
              isAdvocate
                ? 'border-[#c9a96e]/40 bg-[#f6f3ec] text-[#142038]'
                : 'border-[#8b5cf6]/35 bg-[#090711] text-[#f4f5f8]'
            }`}
          >
            {/* Browser-window Top Bar */}
            <div
              className={`flex items-center justify-between gap-3 border-b px-4 py-2.5 sm:px-5 ${
                isAdvocate
                  ? 'border-[#142038]/12 bg-[#ebe5d8]'
                  : 'border-white/10 bg-[#110d1e]'
              }`}
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
                </div>
                <div
                  className={`flex min-w-0 items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono-label text-[10px] ${
                    isAdvocate
                      ? 'border-[#142038]/15 bg-white/80 text-[#142038]/80'
                      : 'border-white/10 bg-[#07050d] text-[#c4b5fd]/85'
                  }`}
                >
                  <Lock className="h-3 w-3 shrink-0 opacity-70" />
                  <span className="truncate">{project.browserDomain || project.title}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="hidden font-mono-label text-[10px] tracking-[0.16em] opacity-70 sm:inline-block">
                  {index + 1} / {screenshots.length}
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close screenshot viewer"
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${
                    isAdvocate
                      ? 'border-[#142038]/20 text-[#142038] hover:bg-[#142038] hover:text-[#f6f3ec]'
                      : 'border-white/15 text-zinc-200 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Main Screenshot Canvas */}
            <div
              className={`relative flex flex-1 items-center justify-center overflow-auto p-3 sm:p-5 ${
                isAdvocate ? 'bg-[#ebe5d8]/65' : 'bg-[#05030a]'
              }`}
            >
              <img
                src={current.src}
                alt={current.alt}
                width={current.width}
                height={current.height}
                className="max-h-[60svh] w-auto max-w-full rounded border border-black/10 object-contain shadow-2xl"
              />

              {screenshots.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      onChangeIndex((index - 1 + screenshots.length) % screenshots.length)
                    }
                    aria-label="Previous screenshot"
                    className={`absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border backdrop-blur-md transition-colors ${
                      isAdvocate
                        ? 'border-[#142038]/20 bg-[#f6f3ec]/90 text-[#142038] hover:bg-[#142038] hover:text-[#f6f3ec]'
                        : 'border-white/20 bg-[#0d0818]/85 text-white hover:bg-[#7c3aed]/50'
                    }`}
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeIndex((index + 1) % screenshots.length)}
                    aria-label="Next screenshot"
                    className={`absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border backdrop-blur-md transition-colors ${
                      isAdvocate
                        ? 'border-[#142038]/20 bg-[#f6f3ec]/90 text-[#142038] hover:bg-[#142038] hover:text-[#f6f3ec]'
                        : 'border-white/20 bg-[#0d0818]/85 text-white hover:bg-[#7c3aed]/50'
                    }`}
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </>
              )}
            </div>

            {/* Footer: Caption, Thumbnail Strip, Live Demo */}
            <div
              className={`flex flex-col gap-3 border-t px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5 ${
                isAdvocate
                  ? 'border-[#142038]/12 bg-[#f6f3ec]'
                  : 'border-white/10 bg-[#0f0b1b]'
              }`}
            >
              <div className="min-w-0">
                <p className="font-display text-sm font-semibold sm:text-base">
                  {project.title} — {current.label}
                </p>
                {current.caption && (
                  <p
                    className={`mt-0.5 text-xs ${
                      isAdvocate ? 'text-[#142038]/75' : 'text-zinc-400'
                    }`}
                  >
                    {current.caption}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {screenshots.map((shot, sIdx) => (
                  <button
                    key={shot.src}
                    type="button"
                    onClick={() => onChangeIndex(sIdx)}
                    aria-current={sIdx === index ? 'true' : undefined}
                    className={`min-h-[38px] rounded-md border px-2.5 py-1 font-mono-label text-[10px] transition-all ${
                      sIdx === index
                        ? isAdvocate
                          ? 'border-[#142038] bg-[#142038] text-[#f6f3ec]'
                          : 'border-[#c4b5fd] bg-[#7c3aed]/40 text-white'
                        : isAdvocate
                        ? 'border-[#142038]/20 text-[#142038]/75 hover:border-[#142038]/60'
                        : 'border-white/15 text-zinc-400 hover:text-white'
                    }`}
                  >
                    {shot.label}
                  </button>
                ))}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-4 py-1.5 font-mono-label text-[10px] uppercase tracking-[0.14em] transition-colors ${
                      isAdvocate
                        ? 'bg-[#b08d57] text-white hover:bg-[#142038]'
                        : 'bg-[#7c3aed] text-white hover:bg-[#a78bfa] hover:text-[#07040e]'
                    }`}
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
