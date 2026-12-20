import { RESTAURANT_INFO } from '../data/restaurantData';

export default function Footer() {
  return (
    <footer className="bg-obsidian-soft text-ivory border-t border-ivory/10 pt-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-12 border-b border-ivory/10">
          <div>
            <p className="font-serif text-2xl tracking-[0.18em]">DRUVA</p>
            <p className="mt-1 text-xs text-muted">
              {RESTAURANT_INFO.tagline} · {RESTAURANT_INFO.locationShort}
            </p>
          </div>

          <nav className="flex flex-wrap items-center gap-6 font-mono text-[11px] tracking-[0.2em] uppercase text-ivory/70">
            <a href="#menu" className="hover:text-brass transition-colors">
              Menu
            </a>
            <a href="#story" className="hover:text-brass transition-colors">
              Story
            </a>
            <a href="#experience" className="hover:text-brass transition-colors">
              Experience
            </a>
            <a href="#reserve" className="hover:text-brass transition-colors">
              Reserve
            </a>
            <a href="#visit" className="hover:text-brass transition-colors">
              Visit
            </a>
          </nav>
        </div>

        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[11px] text-muted">
          <p>© {new Date().getFullYear()} Druva Resto, Pune. All rights reserved.</p>
          <p>{RESTAURANT_INFO.instagram}</p>
        </div>
      </div>

      {/* Oversized Editorial Watermark */}
      <div
        aria-hidden="true"
        className="select-none pointer-events-none text-center font-serif text-[22vw] leading-[0.78] tracking-[0.12em] text-ivory/[0.04] pt-2"
      >
        DRUVA
      </div>
    </footer>
  );
}