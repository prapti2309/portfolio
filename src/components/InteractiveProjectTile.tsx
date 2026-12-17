import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ProjectItem } from '../data/portfolio';

interface InteractiveProjectTileProps {
  project: ProjectItem;
}

export const InteractiveProjectTile: React.FC<InteractiveProjectTileProps> = ({ project }) => {
  const [expandedMobile, setExpandedMobile] = useState(false);

  return (
    <article className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#111114] transition-colors duration-300 hover:border-white/30 focus-within:border-white/35">
      {/* Visual Header */}
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#0b0b0e]">
        {project.isTypographicCover ? (
          <div className="flex h-full w-full flex-col justify-between p-6 sm:p-8 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.06),transparent_60%)]">
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-zinc-400">
              <span>{project.number}</span>
              <span>Real-Time Platform</span>
            </div>
            <div>
              <p className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white transition-transform duration-500 group-hover:translate-x-1">
                {project.title}
              </p>
              <p className="mt-2 text-xs sm:text-sm text-zinc-400">
                Synchronised video · Live chat · WebRTC rooms
              </p>
            </div>
            <div className="flex items-center gap-2 text-[11px] text-zinc-500">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-zinc-400" />
              <span>Typographic cover — UI screenshots pending</span>
            </div>
          </div>
        ) : (
          <>
            <img
              src={project.coverImage}
              alt={project.coverAlt || project.title}
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105 group-focus-within:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111114] via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-40" />
          </>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
        <div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-zinc-400">
              {project.number} · {project.category}
            </span>
          </div>

          <h3 className="mt-3 font-display text-2xl sm:text-3xl font-semibold text-white">
            {project.title}
          </h3>

          <p className="mt-3 text-sm sm:text-base leading-relaxed text-zinc-300">
            {project.shortDescription}
          </p>

          {/* Highlights: always accessible on mobile via toggle, visible on desktop */}
          <div className="mt-5">
            <button
              type="button"
              onClick={() => setExpandedMobile((prev) => !prev)}
              className="text-xs font-medium uppercase tracking-wider text-zinc-400 underline underline-offset-4 hover:text-white sm:hidden"
            >
              {expandedMobile ? 'Hide details' : 'Show implementation details'}
            </button>

            <ul
              className={`mt-3 space-y-2 text-sm text-zinc-400 ${
                expandedMobile ? 'block' : 'hidden sm:block'
              }`}
            >
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-white/10">
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-zinc-300"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-between">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-medium text-white transition-all duration-200 hover:bg-white hover:text-black focus-visible:bg-white focus-visible:text-black"
            >
              <span>View Repository</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
};
