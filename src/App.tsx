import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { PROFILE } from './data/portfolio';
import './styles/cinema-sections.css';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SpatialProjectGallery } from './components/SpatialProjectGallery';
import { SkillsSection } from './components/SkillsSection';
import { JourneySection } from './components/JourneySection';
import { ContactSection } from './components/ContactSection';
import { OrganicCursorTrail } from './components/OrganicCursorTrail';

export function App() {
  const [trailActive, setTrailActive] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="min-h-screen bg-[#06070c] text-[#f4f5f8]">
        {/* PROTECTED: HOME / FIRST PAGE NAVIGATION */}
        <Navbar />

        <main>
          {/* PROTECTED: HOME / FIRST PAGE HERO */}
          <HeroSection />

          {/* REDESIGNED ELIGIBLE SECTIONS — Scoped Reference-Video Cinema Language */}
          <div
            className="cinema-scope relative"
            onPointerEnter={() => setTrailActive(true)}
            onPointerLeave={() => setTrailActive(false)}
          >
            <OrganicCursorTrail active={trailActive} />

            {/* 01 · ABOUT — Digital Identity CRT Grid Experience */}
            <AboutSection />

            {/* 02 · SELECTED WORK — 3D Spatial Gallery */}
            <SpatialProjectGallery />

            {/* 03 · SKILLS — Interactive Technical Visualisation */}
            <SkillsSection />

            {/* 04 & 05 · EXPERIENCE, EDUCATION & CERTIFICATIONS */}
            <JourneySection />
          </div>

          {/* PROTECTED: CONTACT PAGE */}
          <ContactSection />
        </main>

        <footer className="border-t border-white/[0.08] bg-[#05060b] py-8">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 font-mono-label text-[11px] uppercase tracking-[0.16em] text-zinc-500 sm:flex-row sm:px-8 lg:px-10">
            <p>© {new Date().getFullYear()} {PROFILE.name}</p>
            <p>{PROFILE.shortLocation}</p>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}

export default App;
