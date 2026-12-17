import React from 'react';
import { motion } from 'framer-motion';
import { PROFILE } from '../data/portfolio';

const EASE = [0.22, 1, 0.36, 1] as const;

const NARRATIVE_THEMES = [
  {
    number: '01',
    title: 'Learning by building',
    body: 'I develop my understanding by taking ideas from a blank repository to a working system. Building end-to-end forces me to connect architecture, data flow, and interface craft rather than studying concepts in isolation.',
  },
  {
    number: '02',
    title: 'Exploring different engineering challenges',
    body: 'PartyHub pushed me into real-time synchronisation, WebRTC signalling, and backend architecture with Node.js, PostgreSQL, and Redis. Solace+ led me into privacy-conscious local storage, Kotlin with Jetpack Compose, and adaptive reflection with Google Gemini.',
  },
  {
    number: '03',
    title: 'Where curiosity is leading',
    body: 'Right now, I am focused on deepening my foundation across machine learning, full-stack web development, cloud computing, and data engineering—looking for problems where thoughtful software makes emerging technology practical.',
  },
];

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="border-t border-white/10 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Asymmetric Editorial Header */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="lg:col-span-7"
          >
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-zinc-400">
              About
            </p>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white">
              PRAPTI GANDHI
            </h2>
            <p className="mt-4 font-display text-xl sm:text-2xl font-medium leading-snug text-zinc-200">
              Building with curiosity. Thinking beyond the interface.
            </p>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400">
              I&apos;m a third-year B.Tech Computer Science and Engineering (AI &amp; ML) student
              who enjoys building systems end-to-end and exploring how software, AI, and thoughtful
              engineering connect.
            </p>

            {/* Compact Academic Snapshot */}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-5 text-xs text-zinc-400">
              <span>{PROFILE.degree}</span>
              <span className="text-zinc-600">·</span>
              <span>{PROFILE.academicStatus}</span>
              <span className="text-zinc-600">·</span>
              <span>CGPA {PROFILE.cgpa}</span>
              <span className="text-zinc-600">·</span>
              <span>{PROFILE.location}</span>
            </div>
          </motion.div>

          {/* Integrated Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
            className="lg:col-span-5 lg:flex lg:justify-end"
          >
            <div className="group relative w-full max-w-[320px] overflow-hidden border border-white/15 bg-[#111114]">
              <img
                src={PROFILE.avatarUrl}
                alt="Portrait of Prapti Gandhi"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div className="border-t border-white/10 px-4 py-3 flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-zinc-400">
                <span>{PROFILE.name}</span>
                <span>{PROFILE.location}</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 3-Part Personal Engineering Story */}
        <div className="mt-16 grid grid-cols-1 gap-8 border-t border-white/10 pt-12 md:grid-cols-3">
          {NARRATIVE_THEMES.map((theme, idx) => (
            <motion.div
              key={theme.number}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE }}
              className="flex flex-col"
            >
              <span className="text-xs font-medium tracking-[0.2em] text-zinc-500">
                {theme.number}
              </span>
              <h3 className="mt-3 font-display text-lg font-medium text-white">
                {theme.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                {theme.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
