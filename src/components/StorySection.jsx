import { motion } from 'framer-motion';

const PILLARS = [
  { value: '42', label: 'Intimate Seats', detail: 'Restored Koregaon Park bungalow' },
  { value: '100%', label: 'Live Wood-Fire', detail: 'Seasoned mango & tamarind embers' },
  { value: '12+', label: 'Local Farms', detail: 'Mulshi valley to Konkan coast' },
];

export default function StorySection() {
  return (
    <section id="story" className="bg-obsidian text-ivory py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Framed Editorial Photography */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative"
          >
            {/* Subtle decorative brass offset frame */}
            <div className="hidden sm:block absolute -inset-3 translate-x-4 translate-y-4 border border-brass/30 pointer-events-none" />

            <div className="relative aspect-4/5 overflow-hidden bg-obsidian-soft">
              <img
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1200&q=80"
                alt="Open wood-fire kitchen plating at Druva Resto"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-obsidian/70 via-transparent to-transparent" />

              <div className="absolute bottom-5 left-5 right-5 border-t border-ivory/20 pt-4 flex items-center justify-between font-mono text-[10px] tracking-[0.22em] uppercase text-ivory/80">
                <span>Open Hearth · Lane 7</span>
                <span className="text-brass">Est. 2024</span>
              </div>
            </div>
          </motion.div>

          {/* Right: Editorial Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-8"
          >
            <div>
              <p className="font-mono text-xs tracking-[0.25em] uppercase text-brass mb-3">
                02 · Our Story
              </p>
              <h2 className="font-serif text-4xl sm:text-6xl font-normal leading-[1.06]">
                Rooted in Pune, Shaped by{' '}
                <span className="italic text-brass">Open Fire.</span>
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-ivory/75 leading-relaxed font-light">
              <p>
                Tucked inside a quiet 1960s stone bungalow in Koregaon Park,
                Druva was born from a simple conviction: Maharashtra’s culinary
                heritage deserves the stillness, precision, and warmth of modern
                fine dining.
              </p>
              <p>
                Every morning our hearth is lit with seasoned mango wood. Whole
                spices are stone-ground before service, wild coastal seafood
                arrives from Ratnagiri at dawn, and each course is finished at
                your table—meant to be savored slowly, never rushed.
              </p>
            </div>

            {/* 3 Architectural Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-ivory/15">
              {PILLARS.map((pillar) => (
                <div key={pillar.label}>
                  <p className="font-serif text-4xl text-brass">{pillar.value}</p>
                  <p className="mt-1 font-mono text-[11px] tracking-[0.16em] uppercase text-ivory">
                    {pillar.label}
                  </p>
                  <p className="mt-1 text-xs text-muted leading-relaxed">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Chef Sign-off */}
            <div className="pt-4">
              <p className="font-serif italic text-xl text-ivory/90">
                “Fire remembers patience. Everything we serve begins with time.”
              </p>
              <p className="mt-2 font-mono text-[11px] tracking-[0.2em] uppercase text-brass">
                — Chef Aarav Deshmukh · Culinary Director
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}