import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { EXPERIENCE_MOMENTS } from '../data/restaurantData';

export default function ExperienceSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = EXPERIENCE_MOMENTS[activeIndex];

  return (
    <section
      id="experience"
      className="bg-obsidian-soft text-ivory py-24 sm:py-32 border-y border-ivory/10"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl mb-14"
        >
          <p className="font-mono text-xs tracking-[0.25em] uppercase text-brass mb-3">
            03 · The Druva Experience
          </p>
          <h2 className="font-serif text-4xl sm:text-6xl font-normal leading-[1.06]">
            An Evening That{' '}
            <span className="italic text-brass">Unfolds Slowly.</span>
          </h2>
        </motion.div>

        {/* Interactive Split Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left: Interactive Time-Moment Selector */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-3">
            {EXPERIENCE_MOMENTS.map((moment, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={moment.time}
                  onClick={() => setActiveIndex(idx)}
                  className={`text-left p-6 border transition-all duration-300 cursor-pointer relative ${
                    isActive
                      ? 'bg-obsidian border-brass/70'
                      : 'bg-transparent border-ivory/10 hover:border-ivory/30'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeMomentBar"
                      className="absolute left-0 top-0 bottom-0 w-1 bg-brass"
                    />
                  )}

                  <div className="flex items-center justify-between gap-4">
                    <span
                      className={`font-mono text-xs tracking-[0.22em] uppercase ${
                        isActive ? 'text-brass' : 'text-muted'
                      }`}
                    >
                      {moment.time} IST
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-ivory/40">
                      0{idx + 1} / 0{EXPERIENCE_MOMENTS.length}
                    </span>
                  </div>

                  <h3
                    className={`mt-2 font-serif text-2xl sm:text-3xl transition-colors ${
                      isActive ? 'text-ivory' : 'text-ivory/60'
                    }`}
                  >
                    {moment.title}
                  </h3>

                  <p className="mt-1 text-xs font-mono tracking-wider uppercase text-muted">
                    {moment.subtitle}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right: Cross-Fading Visual Stage */}
          <div className="lg:col-span-7 relative min-h-96 sm:min-h-120 overflow-hidden bg-obsidian border border-ivory/10">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.time}
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.99 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-full h-full min-h-96 sm:min-h-120"
              >
                <img
                  src={current.image}
                  alt={current.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-obsidian via-obsidian/35 to-transparent" />

                <div className="absolute bottom-0 inset-x-0 p-6 sm:p-10">
                  <span className="inline-block px-3 py-1 bg-brass text-obsidian font-mono text-[11px] tracking-[0.2em] uppercase font-semibold mb-4">
                    {current.time} · {current.subtitle}
                  </span>
                  <h3 className="font-serif text-3xl sm:text-4xl text-ivory">
                    {current.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-ivory/80 max-w-xl leading-relaxed font-light">
                    {current.description}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}