import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden"
    >
      {/* Background Photograph with Slow Zoom */}
      <motion.div
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1800&q=85"
          alt="Druva Resto candlelit dining room in Pune"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/80 via-obsidian/55 to-obsidian" />
      </motion.div>

      {/* Top Spacer for Fixed Header */}
      <div className="h-24" />

      {/* Center Editorial Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full py-12">
        <motion.div {...fadeUp(0.1)} className="flex items-center gap-3 mb-6">
          <span className="h-px w-10 bg-brass" />
          <span className="font-mono text-[11px] sm:text-xs tracking-[0.28em] uppercase text-brass">
            Koregaon Park · Pune · Est. 2024
          </span>
        </motion.div>

        <motion.h1
          {...fadeUp(0.22)}
          className="font-serif text-5xl sm:text-7xl lg:text-[5.5rem] leading-[1.03] text-ivory max-w-4xl font-normal"
        >
          Fire, Memory, and the{' '}
          <span className="italic text-brass">Art of Slow Dining.</span>
        </motion.h1>

        <motion.p
          {...fadeUp(0.35)}
          className="mt-6 text-ivory/75 text-sm sm:text-base max-w-xl leading-relaxed font-light"
        >
          An intimate 42-seat wood-fire kitchen celebrating Maharashtra’s coastal
          and Deccan harvests through open embers, heirloom spice, and unhurried
          hospitality.
        </motion.p>

        <motion.div
          {...fadeUp(0.48)}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href="#reserve"
            className="group inline-flex items-center gap-3 px-7 py-4 bg-brass text-obsidian text-xs tracking-[0.2em] uppercase font-semibold hover:bg-brass-light transition-colors"
          >
            Reserve a Table
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>

          <a
            href="#menu"
            className="inline-flex items-center gap-3 px-7 py-4 border border-ivory/30 text-ivory text-xs tracking-[0.2em] uppercase hover:border-brass hover:text-brass transition-colors backdrop-blur-xs"
          >
            Explore the Menu
          </a>
        </motion.div>
      </div>

      {/* Bottom Metadata Bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.8 }}
        className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full pb-8 pt-6 border-t border-ivory/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
      >
        <div className="flex flex-wrap items-center gap-x-8 gap-y-2 font-mono text-[11px] tracking-[0.2em] uppercase text-ivory/70">
          <span>Tue – Sun · 6:30 PM – 11:30 PM</span>
          <span className="hidden sm:inline text-brass">•</span>
          <span>Lane 7, Koregaon Park</span>
        </div>

        <a
          href="#menu"
          className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.25em] uppercase text-brass hover:text-brass-light transition-colors"
        >
          Scroll
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </a>
      </motion.div>
    </section>
  );
}