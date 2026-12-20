import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  Clock,
  Users,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react';

const GUEST_OPTIONS = ['2 Guests', '4 Guests', '6 Guests', '8+ Guests'];
const TIME_SLOTS = ['6:30 PM', '7:30 PM', '8:30 PM', '9:30 PM'];
const SEATING_OPTIONS = [
  { id: 'Main Hearth', desc: 'Warm teak dining room' },
  { id: 'Banyan Courtyard', desc: 'Open-air lantern seating' },
  { id: "Chef's Counter", desc: 'Front-row wood-fire view' },
];
const OCCASIONS = ['None', 'Anniversary', 'Birthday', 'Celebration', 'Business Dinner'];

function getDefaultDate() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
}

export default function ReservationSection() {
  const [step, setStep] = useState(1); // 1 = Table, 2 = Guest Details, 3 = Confirmed
  const [bookingRef, setBookingRef] = useState('');
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    guests: '2 Guests',
    date: getDefaultDate(),
    time: '8:30 PM',
    seating: 'Main Hearth',
    name: '',
    phone: '',
    occasion: 'None',
    notes: '',
  });

  const handleConfirm = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      setError('Please enter your name and phone number to hold the table.');
      return;
    }
    setError('');
    const code = `DRV-${Math.floor(1000 + Math.random() * 9000)}`;
    setBookingRef(code);
    setStep(3);
  };

  const resetForm = () => {
    setStep(1);
    setBookingRef('');
    setForm((prev) => ({ ...prev, name: '', phone: '', notes: '', occasion: 'None' }));
  };

  return (
    <section
      id="reserve"
      className="bg-parchment text-ink py-24 sm:py-32 border-b border-ink/10"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Editorial Intro */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-6"
          >
            <div>
              <p className="font-mono text-xs tracking-[0.25em] uppercase text-terracotta mb-3">
                04 · Reservations
              </p>
              <h2 className="font-serif text-4xl sm:text-6xl font-normal leading-[1.06]">
                Join Us for <span className="italic text-terracotta">Dinner.</span>
              </h2>
            </div>

            <p className="text-sm sm:text-base text-ink/75 leading-relaxed">
              We release tables up to 30 days in advance. For private dining
              inquiries of 10 or more guests, call our Koregaon Park concierge
              directly.
            </p>

            <div className="pt-6 border-t border-ink/15 space-y-3 text-xs font-mono uppercase tracking-[0.16em] text-ink/70">
              <p>• Complimentary valet parking at Lane 7 gate</p>
              <p>• 15-minute grace window on confirmed tables</p>
              <p>• Smart casual attire appreciated</p>
            </div>
          </motion.div>

          {/* Right Column: Interactive Booking Card */}
          <div className="lg:col-span-7 bg-obsidian text-ivory p-6 sm:p-10 border border-brass/30 shadow-2xl">
            {/* Step Progress Indicator */}
            {step < 3 && (
              <div className="flex items-center justify-between pb-6 mb-8 border-b border-ivory/10">
                <div className="flex items-center gap-3">
                  <span
                    className={`font-mono text-xs tracking-[0.18em] uppercase ${
                      step === 1 ? 'text-brass' : 'text-ivory/50'
                    }`}
                  >
                    01 · Table
                  </span>
                  <span className="text-ivory/25">/</span>
                  <span
                    className={`font-mono text-xs tracking-[0.18em] uppercase ${
                      step === 2 ? 'text-brass' : 'text-ivory/50'
                    }`}
                  >
                    02 · Guest Details
                  </span>
                </div>
                <span className="font-mono text-[11px] text-muted uppercase">
                  Instant Preview
                </span>
              </div>
            )}

            <AnimatePresence mode="wait">
              {/* STEP 1: SELECT TABLE */}
              {step === 1 && (
                <motion.div
                  key="step-1"
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 16 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-7"
                >
                  {/* Guests */}
                  <div>
                    <label className="font-mono text-[11px] tracking-[0.2em] uppercase text-brass flex items-center gap-2 mb-3">
                      <Users className="w-3.5 h-3.5" />
                      Party Size
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {GUEST_OPTIONS.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setForm({ ...form, guests: opt })}
                          className={`py-3 px-3 text-xs font-mono tracking-wider uppercase border transition-colors cursor-pointer ${
                            form.guests === opt
                              ? 'bg-brass text-obsidian border-brass font-semibold'
                              : 'bg-obsidian-soft text-ivory/80 border-ivory/15 hover:border-brass/60'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Date & Time */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="reserve-date"
                        className="font-mono text-[11px] tracking-[0.2em] uppercase text-brass flex items-center gap-2 mb-3"
                      >
                        <Calendar className="w-3.5 h-3.5" />
                        Date
                      </label>
                      <input
                        id="reserve-date"
                        type="date"
                        min={new Date().toISOString().split('T')[0]}
                        value={form.date}
                        onChange={(e) => setForm({ ...form, date: e.target.value })}
                        className="w-full bg-obsidian-soft border border-ivory/20 focus:border-brass px-4 py-3 text-sm text-ivory outline-none scheme-dark"
                      />
                    </div>

                    <div>
                      <label className="font-mono text-[11px] tracking-[0.2em] uppercase text-brass flex items-center gap-2 mb-3">
                        <Clock className="w-3.5 h-3.5" />
                        Seating Time (IST)
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {TIME_SLOTS.map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setForm({ ...form, time: slot })}
                            className={`py-2.5 text-xs font-mono border transition-colors cursor-pointer ${
                              form.time === slot
                                ? 'bg-brass text-obsidian border-brass font-semibold'
                                : 'bg-obsidian-soft text-ivory/80 border-ivory/15 hover:border-brass/60'
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Seating Zone */}
                  <div>
                    <label className="font-mono text-[11px] tracking-[0.2em] uppercase text-brass flex items-center gap-2 mb-3">
                      <Sparkles className="w-3.5 h-3.5" />
                      Atmosphere Preference
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {SEATING_OPTIONS.map((zone) => {
                        const active = form.seating === zone.id;
                        return (
                          <button
                            key={zone.id}
                            type="button"
                            onClick={() => setForm({ ...form, seating: zone.id })}
                            className={`p-4 text-left border transition-colors cursor-pointer ${
                              active
                                ? 'bg-brass/15 border-brass text-ivory'
                                : 'bg-obsidian-soft border-ivory/15 text-ivory/75 hover:border-ivory/35'
                            }`}
                          >
                            <p className="font-serif text-lg leading-tight">{zone.id}</p>
                            <p className="mt-1 text-[11px] text-muted">{zone.desc}</p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="group w-full py-4 bg-brass text-obsidian font-mono text-xs tracking-[0.22em] uppercase font-semibold hover:bg-brass-light transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Continue to Guest Details
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </motion.div>
              )}

              {/* STEP 2: GUEST DETAILS */}
              {step === 2 && (
                <motion.form
                  key="step-2"
                  onSubmit={handleConfirm}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  {/* Selected Summary Pill */}
                  <div className="bg-obsidian-soft border border-ivory/15 p-4 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
                    <span className="text-ivory/85">
                      {form.guests} · {form.date} · {form.time} ·{' '}
                      <span className="text-brass">{form.seating}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="inline-flex items-center gap-1 text-brass hover:text-brass-light uppercase cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      Edit
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="font-mono text-[11px] tracking-[0.18em] uppercase text-ivory/70 block mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Rohan Kulkarni"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full bg-obsidian-soft border border-ivory/20 focus:border-brass px-4 py-3 text-sm text-ivory placeholder:text-muted outline-none"
                      />
                    </div>

                    <div>
                      <label className="font-mono text-[11px] tracking-[0.18em] uppercase text-ivory/70 block mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        placeholder="+91 98220 00000"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full bg-obsidian-soft border border-ivory/20 focus:border-brass px-4 py-3 text-sm text-ivory placeholder:text-muted outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="font-mono text-[11px] tracking-[0.18em] uppercase text-ivory/70 block mb-2">
                      Occasion
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {OCCASIONS.map((occ) => (
                        <button
                          key={occ}
                          type="button"
                          onClick={() => setForm({ ...form, occasion: occ })}
                          className={`px-3.5 py-2 text-xs font-mono border transition-colors cursor-pointer ${
                            form.occasion === occ
                              ? 'bg-brass text-obsidian border-brass font-semibold'
                              : 'bg-obsidian-soft text-ivory/75 border-ivory/15 hover:border-ivory/40'
                          }`}
                        >
                          {occ}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="font-mono text-[11px] tracking-[0.18em] uppercase text-ivory/70 block mb-2">
                      Dietary or Seating Notes (Optional)
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Allergies, Jain preference, high chair, etc."
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      className="w-full bg-obsidian-soft border border-ivory/20 focus:border-brass px-4 py-3 text-sm text-ivory placeholder:text-muted outline-none resize-none"
                    />
                  </div>

                  {error && (
                    <p className="text-xs text-terracotta font-mono">{error}</p>
                  )}

                  <button
                    type="submit"
                    className="w-full py-4 bg-brass text-obsidian font-mono text-xs tracking-[0.22em] uppercase font-semibold hover:bg-brass-light transition-colors cursor-pointer"
                  >
                    Confirm Reservation
                  </button>
                </motion.form>
              )}

              {/* STEP 3: CONFIRMATION CARD */}
              {step === 3 && (
                <motion.div
                  key="step-3"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="py-6 text-center space-y-6"
                >
                  <CheckCircle2 className="w-12 h-12 text-brass mx-auto" />

                  <div>
                    <p className="font-mono text-xs tracking-[0.25em] uppercase text-brass">
                      Table Held · Ref {bookingRef}
                    </p>
                    <h3 className="font-serif text-3xl sm:text-4xl text-ivory mt-2">
                      We look forward to hosting you,{' '}
                      <span className="italic text-brass">{form.name}</span>.
                    </h3>
                  </div>

                  <div className="bg-obsidian-soft border border-ivory/15 p-5 max-w-md mx-auto text-left space-y-2 text-xs font-mono">
                    <div className="flex justify-between">
                      <span className="text-muted">DATE & TIME</span>
                      <span>
                        {form.date} · {form.time}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted">PARTY & SEATING</span>
                      <span>
                        {form.guests} · {form.seating}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted">CONTACT</span>
                      <span>{form.phone}</span>
                    </div>
                    {form.occasion !== 'None' && (
                      <div className="flex justify-between">
                        <span className="text-muted">OCCASION</span>
                        <span className="text-brass">{form.occasion}</span>
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={resetForm}
                    className="px-6 py-3 border border-ivory/25 text-xs font-mono tracking-[0.2em] uppercase text-ivory hover:border-brass hover:text-brass transition-colors cursor-pointer"
                  >
                    Book Another Table
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}