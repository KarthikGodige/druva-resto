import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, ArrowUpRight } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

export default function VisitSection() {
  return (
    <section id="visit" className="bg-obsidian text-ivory py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
          {/* Left: Contact Info & Hours */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col justify-between gap-10"
          >
            <div className="space-y-6">
              <div>
                <p className="font-mono text-xs tracking-[0.25em] uppercase text-brass mb-3">
                  05 · Visit Druva
                </p>
                <h2 className="font-serif text-4xl sm:text-5xl font-normal leading-[1.08]">
                  Find Us in{' '}
                  <span className="italic text-brass">Koregaon Park.</span>
                </h2>
              </div>

              <div className="space-y-5 pt-2 text-sm text-ivory/80">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-4 h-4 text-brass mt-1 shrink-0" />
                  <p className="leading-relaxed">{RESTAURANT_INFO.address}</p>
                </div>

                <div className="flex items-center gap-3.5">
                  <Phone className="w-4 h-4 text-brass shrink-0" />
                  <a
                    href={`tel:${RESTAURANT_INFO.phone.replace(/\s+/g, '')}`}
                    className="hover:text-brass transition-colors"
                  >
                    {RESTAURANT_INFO.phone}
                  </a>
                </div>

                <div className="flex items-center gap-3.5">
                  <Mail className="w-4 h-4 text-brass shrink-0" />
                  <a
                    href={`mailto:${RESTAURANT_INFO.email}`}
                    className="hover:text-brass transition-colors"
                  >
                    {RESTAURANT_INFO.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Operating Hours */}
            <div className="border-t border-ivory/15 pt-6 space-y-3">
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-brass flex items-center gap-2">
                <Clock className="w-3.5 h-3.5" />
                Dining Hours
              </p>
              <div className="space-y-2.5 text-xs sm:text-sm">
                {RESTAURANT_INFO.hours.map((row) => (
                  <div
                    key={row.days}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 pb-2.5 border-b border-ivory/10 last:border-none"
                  >
                    <span className="text-ivory/90 font-medium">{row.days}</span>
                    <span className="font-mono text-xs text-muted">{row.time}</span>
                  </div>
                ))}
              </div>
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Koregaon+Park+Lane+7+Pune+Maharashtra"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-4 border border-brass text-brass hover:bg-brass hover:text-obsidian font-mono text-xs tracking-[0.2em] uppercase transition-colors"
            >
              Open in Google Maps
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </motion.div>

          {/* Right: Dark-Themed Koregaon Park Map */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 relative min-h-96 border border-ivory/15 overflow-hidden bg-obsidian-soft"
          >
            <iframe
              title="Druva Resto — Koregaon Park, Pune"
              src="https://www.openstreetmap.org/export/embed.html?bbox=73.8880%2C18.5290%2C73.9040%2C18.5430&layer=mapnik&marker=18.5362%2C73.8958"
              loading="lazy"
              className="w-full h-full min-h-96 grayscale contrast-125 invert opacity-80"
            />

            {/* Floating Editorial Location Card */}
            <div className="absolute bottom-5 left-5 right-5 sm:right-auto sm:max-w-xs bg-obsidian/95 backdrop-blur-md border border-brass/40 p-4">
              <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-brass">
                18.5362° N · 73.8958° E
              </p>
              <p className="font-serif text-xl text-ivory mt-1">
                Druva Resto · Bungalow 14
              </p>
              <p className="text-xs text-muted mt-1">
                Lane 7, Koregaon Park, Pune · Valet at gate
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}