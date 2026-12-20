import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const NAV_LINKS = [
  { num: '01', label: 'Menu', href: '#menu' },
  { num: '02', label: 'Story', href: '#story' },
  { num: '03', label: 'Experience', href: '#experience' },
  { num: '04', label: 'Visit', href: '#visit' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-obsidian/90 backdrop-blur-md border-b border-ivory/10 py-3.5'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between">
          {/* Brand Wordmark */}
          <a href="#top" className="group flex flex-col">
            <span className="font-serif text-2xl sm:text-3xl tracking-[0.18em] text-ivory leading-none">
              DRUVA
            </span>
            <span className="font-mono text-[9px] tracking-[0.35em] text-brass uppercase mt-1">
              Pune · Hearth
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-9">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative text-xs tracking-[0.2em] uppercase text-ivory/80 hover:text-ivory transition-colors py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-brass hover:after:w-full after:transition-all after:duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA + Mobile Trigger */}
          <div className="flex items-center gap-4">
            <a
              href="#reserve"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-xs tracking-[0.18em] uppercase font-medium bg-brass text-obsidian hover:bg-brass-light transition-colors"
            >
              Reserve
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="md:hidden p-2 text-ivory border border-ivory/20 hover:border-brass transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Gold Scroll Progress Hairline */}
        <motion.div
          style={{ scaleX }}
          className="origin-left h-[2px] bg-gradient-to-r from-brass/40 via-brass to-brass-light absolute bottom-0 inset-x-0"
        />
      </header>

      {/* Full-Screen Editorial Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[60] bg-obsidian flex flex-col justify-between p-8"
          >
            <div className="flex items-center justify-between">
              <span className="font-serif text-2xl tracking-[0.18em] text-ivory">
                DRUVA
              </span>
              <button
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="p-2 text-ivory border border-ivory/20 hover:border-brass cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-6 my-auto">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 * idx }}
                  className="flex items-baseline gap-4 border-b border-ivory/10 pb-4 group"
                >
                  <span className="font-mono text-xs text-brass">{link.num}</span>
                  <span className="font-serif text-4xl text-ivory group-hover:text-brass transition-colors">
                    {link.label}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="space-y-4">
              <a
                href="#reserve"
                onClick={() => setMobileOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-4 bg-brass text-obsidian text-xs tracking-[0.2em] uppercase font-semibold"
              >
                Reserve a Table
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <p className="font-mono text-[11px] text-muted text-center tracking-widest uppercase">
                Lane 7 · Koregaon Park · Pune
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}