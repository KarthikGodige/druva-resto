import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Flame, Wine, X, ArrowUpRight } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/restaurantData';

const DIETARY_FILTERS = ['All', 'Veg', 'Non-Veg', "Chef's Pick"];

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState(MENU_CATEGORIES[0]);
  const [dietFilter, setDietFilter] = useState('All');
  const [selectedDish, setSelectedDish] = useState(null);

  const filteredItems = MENU_ITEMS.filter((item) => {
    if (item.category !== activeCategory) return false;
    if (dietFilter === 'Veg') return item.dietary === 'Veg';
    if (dietFilter === 'Non-Veg') return item.dietary === 'Non-Veg';
    if (dietFilter === "Chef's Pick") return item.chefPick;
    return true;
  });

  // Close dish modal on Escape key
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedDish(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section
      id="menu"
      className="bg-parchment text-ink py-24 sm:py-32 border-b border-ink/10"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-ink/15"
        >
          <div>
            <p className="font-mono text-xs tracking-[0.25em] uppercase text-terracotta mb-3">
              01 · At the Table
            </p>
            <h2 className="font-serif text-4xl sm:text-6xl font-normal leading-[1.05]">
              Seasonal Plates &{' '}
              <span className="italic text-terracotta">Hearth Signatures</span>
            </h2>
          </div>

          <p className="text-sm text-ink/70 max-w-sm leading-relaxed">
            Crafted daily over mango-wood embers using produce sourced from
            Mulshi farms and the Konkan coast. Click any dish for tasting notes
            and pairings.
          </p>
        </motion.div>

        {/* Category Tabs + Dietary Filters */}
        <div className="mt-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          {/* Animated Category Tabs */}
          <div className="flex items-center gap-2 sm:gap-6 overflow-x-auto pb-2 border-b border-ink/10 lg:border-none lg:pb-0">
            {MENU_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`relative pb-3 text-sm sm:text-base font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    isActive ? 'text-ink' : 'text-ink/50 hover:text-ink'
                  }`}
                >
                  {category}
                  {isActive && (
                    <motion.span
                      layoutId="activeMenuTab"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute left-0 right-0 bottom-0 h-0.5 bg-terracotta"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Dietary Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {DIETARY_FILTERS.map((filter) => {
              const active = dietFilter === filter;
              return (
                <button
                  key={filter}
                  onClick={() => setDietFilter(filter)}
                  className={`px-3.5 py-2 text-xs tracking-[0.12em] uppercase font-mono transition-all cursor-pointer border ${
                    active
                      ? 'bg-ink text-parchment border-ink'
                      : 'bg-transparent text-ink/70 border-ink/20 hover:border-ink'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dish Cards Grid */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((dish) => (
              <motion.article
                key={dish.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setSelectedDish(dish)}
                className="group cursor-pointer bg-parchment-soft/60 border border-ink/10 hover:border-brass transition-colors overflow-hidden flex flex-col"
              >
                {/* Dish Image */}
                <div className="relative aspect-16/10 overflow-hidden bg-obsidian">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-obsidian/55 via-transparent to-transparent" />

                  {/* Top Badges */}
                  <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-obsidian/85 backdrop-blur-xs text-ivory font-mono text-[10px] tracking-widest uppercase">
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          dish.dietary === 'Veg' ? 'bg-emerald-400' : 'bg-terracotta'
                        }`}
                      />
                      {dish.dietary}
                    </span>

                    {dish.chefPick && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-brass text-obsidian font-mono text-[10px] tracking-widest uppercase font-semibold">
                        <Sparkles className="w-3 h-3" />
                        Chef’s Pick
                      </span>
                    )}
                  </div>
                </div>

                {/* Dish Copy */}
                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-serif text-2xl sm:text-[1.65rem] text-ink group-hover:text-terracotta transition-colors">
                        {dish.name}
                      </h3>
                      <span className="font-mono text-sm font-medium text-ink shrink-0">
                        ₹{dish.price}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-ink/70 leading-relaxed">
                      {dish.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-ink/10 flex items-center justify-between text-xs font-mono uppercase tracking-[0.15em] text-ink/60">
                    <span>{dish.spice}</span>
                    <span className="inline-flex items-center gap-1 text-terracotta group-hover:translate-x-1 transition-transform">
                      Tasting Notes
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty Filter State */}
        {filteredItems.length === 0 && (
          <div className="mt-12 py-16 text-center border border-dashed border-ink/20">
            <p className="font-serif text-2xl text-ink/70">
              No dishes match “{dietFilter}” under {activeCategory}.
            </p>
            <button
              onClick={() => setDietFilter('All')}
              className="mt-4 px-5 py-2.5 bg-ink text-parchment font-mono text-xs tracking-widest uppercase cursor-pointer"
            >
              Show All {activeCategory}
            </button>
          </div>
        )}
      </div>

      {/* Dish Detail Modal */}
      <AnimatePresence>
        {selectedDish && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedDish(null)}
            className="fixed inset-0 z-60 bg-obsidian/80 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="bg-obsidian text-ivory max-w-2xl w-full border border-brass/30 overflow-hidden shadow-2xl"
            >
              <div className="relative aspect-16/9 bg-obsidian-soft">
                <img
                  src={selectedDish.image}
                  alt={selectedDish.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-obsidian via-transparent to-obsidian/30" />
                <button
                  onClick={() => setSelectedDish(null)}
                  aria-label="Close dish details"
                  className="absolute top-4 right-4 p-2 bg-obsidian/80 text-ivory border border-ivory/20 hover:border-brass transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-5">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.22em] uppercase text-brass">
                      {selectedDish.category} · {selectedDish.dietary}
                    </p>
                    <h3 className="font-serif text-3xl sm:text-4xl text-ivory mt-1">
                      {selectedDish.name}
                    </h3>
                  </div>
                  <span className="font-mono text-lg text-brass">
                    ₹{selectedDish.price}
                  </span>
                </div>

                <p className="text-sm text-ivory/80 leading-relaxed">
                  {selectedDish.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-ivory/10 text-xs">
                  <div className="bg-obsidian-soft p-4 border border-ivory/10">
                    <p className="font-mono uppercase tracking-[0.18em] text-brass flex items-center gap-1.5 mb-1.5">
                      <Flame className="w-3.5 h-3.5" />
                      Key Ingredients
                    </p>
                    <p className="text-ivory/75 leading-relaxed">
                      {selectedDish.ingredients}
                    </p>
                  </div>

                  <div className="bg-obsidian-soft p-4 border border-ivory/10">
                    <p className="font-mono uppercase tracking-[0.18em] text-brass flex items-center gap-1.5 mb-1.5">
                      <Wine className="w-3.5 h-3.5" />
                      Sommelier Pairing
                    </p>
                    <p className="text-ivory/75 leading-relaxed">
                      {selectedDish.pairing}
                    </p>
                  </div>
                </div>

                <div className="pt-2 flex justify-end">
                  <a
                    href="#reserve"
                    onClick={() => setSelectedDish(null)}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-brass text-obsidian text-xs tracking-[0.18em] uppercase font-semibold hover:bg-brass-light transition-colors"
                  >
                    Reserve a Table
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}