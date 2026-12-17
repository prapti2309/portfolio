import { useState } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import {
  EXPOSURE_AREAS,
  JOURNEY_ITEMS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from './data/portfolio';
import { Navbar } from './components/Navbar';
import { ParticleHeadline } from './components/ParticleHeadline';
import { InfiniteCarousel3D, CarouselCardItem } from './components/InfiniteCarousel3D';
import { InteractiveProjectTile } from './components/InteractiveProjectTile';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { OrganicCursorTrail } from './components/OrganicCursorTrail';

const EASE = [0.22, 1, 0.36, 1] as const;

export function App() {
  const solaceProject = PROJECTS[0];
  const partyhubProject = PROJECTS[1];
  const carouselItems: CarouselCardItem[] = [];
  const maxLen = Math.max(solaceProject?.gallery.length ?? 0, partyhubProject?.gallery.length ?? 0);
  for (let i = 0; i < maxLen; i++) {
    if (partyhubProject?.gallery[i]) {
      carouselItems.push({
        id: `partyhub-${i}`,
        src: partyhubProject.gallery[i].src,
        alt: partyhubProject.gallery[i].alt,
        project: 'PartyHub',
        caption: partyhubProject.gallery[i].caption,
        href: partyhubProject.repoUrl,
      });
    }
    if (solaceProject?.gallery[i]) {
      carouselItems.push({
        id: `solace-${i}`,
        src: solaceProject.gallery[i].src,
        alt: solaceProject.gallery[i].alt,
        project: 'Solace+',
        caption: solaceProject.gallery[i].caption,
        href: solaceProject.repoUrl,
      });
    }
  }
  const [trailActive, setTrailActive] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="min-h-screen bg-[#08080a] text-[#f5f5f7]">
        <Navbar />

        <main>
          {/* HERO */}
          <section className="mx-auto max-w-6xl px-5 pt-12 pb-14 sm:px-8 sm:pt-20 sm:pb-20">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="max-w-4xl"
            >
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-zinc-400">
                {PROFILE.eyebrow}
              </p>

              <div className="mt-6">
                <ParticleHeadline text={PROFILE.headline} />
              </div>

              <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-zinc-300">
                {PROFILE.subheadline}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition-transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  <span>Explore my work</span>
                  <ArrowDownRight className="h-4 w-4" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10"
                >
                  <span>Get in touch</span>
                </a>
              </div>
            </motion.div>
          </section>

          {/* ABOUT, WORK, SKILLS, JOURNEY — Organic Cursor Trail active ONLY here */}
          <div
            className="relative"
            onPointerEnter={() => setTrailActive(true)}
            onPointerLeave={() => setTrailActive(false)}
          >
            <OrganicCursorTrail active={trailActive} />

          {/* ABOUT */}
          <AboutSection />

          {/* SELECTED WORK */}
          <section id="work" className="border-t border-white/10 py-20 sm:py-28">
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.22em] text-zinc-400">
                    Selected Work
                  </p>
                  <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-white">
                    Projects built from first principles.
                  </h2>
                </div>
                <a
                  href={PROFILE.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-zinc-400 transition-colors hover:text-white"
                >
                  <span>GitHub Profile</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              {/* 3D Infinite Image Carousel interleaving PartyHub & Solace+ */}
              {carouselItems.length > 0 && (
                <div className="mt-14 rounded-3xl border border-white/10 bg-[#0d0d10] px-4 py-10 sm:px-8">
                  <InfiniteCarousel3D items={carouselItems} />
                </div>
              )}

              {/* Animation 05: Interactive project tiles */}
              <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
                {PROJECTS.map((project) => (
                  <InteractiveProjectTile key={project.id} project={project} />
                ))}
              </div>
            </div>
          </section>

          {/* SKILLS */}
          <section id="skills" className="border-t border-white/10 py-20 sm:py-28">
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-zinc-400">
                Skills
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-white">
                Technical foundation.
              </h2>

              <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {SKILL_GROUPS.map((group) => (
                  <div
                    key={group.label}
                    className="rounded-2xl border border-white/10 bg-[#111114] p-6"
                  >
                    <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-zinc-400">
                      {group.label}
                    </h3>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm text-zinc-200"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}

                <div className="rounded-2xl border border-white/10 bg-[#111114] p-6">
                  <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-zinc-400">
                    Areas of Exposure
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {EXPOSURE_AREAS.map((area) => (
                      <span
                        key={area}
                        className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm text-zinc-200"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* JOURNEY */}
          <section id="journey" className="border-t border-white/10 py-20 sm:py-28">
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-zinc-400">
                Journey
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-white">
                Education, certifications &amp; hackathons.
              </h2>

              <div className="mt-12 divide-y divide-white/10 border-y border-white/10">
                {JOURNEY_ITEMS.map((item) => (
                  <div
                    key={`${item.type}-${item.title}`}
                    className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:items-center sm:gap-6"
                  >
                    <div className="sm:col-span-3">
                      <span className="text-xs font-medium uppercase tracking-[0.18em] text-zinc-400">
                        {item.type}
                      </span>
                      <p className="mt-1 text-xs text-zinc-500">{item.period}</p>
                    </div>
                    <div className="sm:col-span-9">
                      <h3 className="font-display text-lg font-medium text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm text-zinc-400">{item.subtitle}</p>
                      {item.detail && (
                        <p className="mt-1 text-xs text-zinc-500">{item.detail}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* CONTACT (Animation 04 + Last Video Custom Cursor) */}
          </div>
          <ContactSection />
        </main>

        <footer className="border-t border-white/10 py-8">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-xs text-zinc-500 sm:flex-row sm:px-8">
            <p>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</p>
            <p>{PROFILE.location}</p>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}

export default App;
