'use client';

import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';

export default function LocationSection() {
  return (
    <section className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-brand-dark px-4 py-24 md:py-40">
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-[0.1]"
        style={{ backgroundImage: 'url(/images/hero.png)' }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-brand-dark via-brand-dark/95 to-brand-dark"
        aria-hidden
      />

      <div className="relative z-10 mb-10 text-center md:mb-14">
        <span className="mb-3 block text-xs font-bold uppercase tracking-[0.5em] text-brand-orange md:text-sm">
          Visit us
        </span>
        <h2 className="font-bebas text-5xl uppercase leading-none text-white sm:text-7xl md:text-8xl lg:text-9xl">
          धनगढी, नेपाल
        </h2>
      </div>

      {/* Map panel: column layout so cards never cover the pin */}
      <div className="relative z-10 w-full max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-[#0c0202] shadow-2xl">
        <div className="relative aspect-[4/3] w-full sm:aspect-video">
          {/* Background stack */}
          <div className="absolute inset-0 overflow-hidden rounded-3xl">
            <div
              className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-overlay"
              style={{ backgroundImage: 'url(/images/meat.png)' }}
              aria-hidden
            />
            <div
              className="absolute inset-0 opacity-[0.08]"
              style={{
                backgroundImage: 'radial-gradient(circle, #EB772E 1px, transparent 1px)',
                backgroundSize: '36px 36px',
              }}
              aria-hidden
            />
            <div className="absolute left-1/2 top-1/3 h-[min(90vw,520px)] w-[min(90vw,520px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-orange/8 blur-[120px]" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/50" />
          </div>

          {/* Foreground: pin in upper area, info strip pinned to bottom */}
          <div className="relative z-20 flex h-full min-h-[280px] flex-col">
            <div className="flex flex-1 flex-col items-center justify-center px-6 pb-2 pt-10 sm:pt-12 md:pt-14">
              <motion.div
                animate={{
                  scale: [1, 1.15, 1],
                  opacity: [0.45, 0.85, 0.45],
                }}
                transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
                className="pointer-events-none absolute left-1/2 top-[38%] h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-orange/25 blur-2xl md:h-44 md:w-44"
              />
              <motion.div
                initial={{ y: 16, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, ease: 'easeOut' }}
                className="relative flex flex-col items-center"
              >
                <MapPin
                  className="relative z-10 h-14 w-14 text-brand-orange md:h-[4.25rem] md:w-[4.25rem]"
                  strokeWidth={1.5}
                />
                <div className="relative z-10 mt-4 rounded-xl border border-white/15 bg-brand-dark/80 px-6 py-2.5 shadow-lg backdrop-blur-md md:px-8 md:py-3">
                  <span className="font-bebas text-lg tracking-[0.2em] text-white md:text-2xl">
                    URBAN BHATTI HQ
                  </span>
                </div>
              </motion.div>
            </div>

            {/* Glass cards — dedicated bottom strip, no overlap with pin */}
            <div className="relative z-30 border-t border-white/10 bg-gradient-to-t from-black/70 to-black/40 px-4 py-4 backdrop-blur-md sm:px-6 sm:py-5">
              <div className="mx-auto grid max-w-3xl grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
                <div className="glass-card rounded-2xl p-4 sm:p-5">
                  <h4 className="mb-2 text-[10px] font-bold uppercase tracking-[0.35em] text-brand-orange sm:text-xs">
                    Location
                  </h4>
                  <p className="text-sm leading-relaxed text-white/80 sm:text-base">
                    Chatakpur, Dhangadhi
                    <br />
                    Kailali, Nepal
                  </p>
                </div>
                <div className="glass-card rounded-2xl p-4 sm:p-5">
                  <h4 className="mb-2 text-[10px] font-bold uppercase tracking-[0.35em] text-brand-orange sm:text-xs">
                    Hours
                  </h4>
                  <p className="text-sm leading-relaxed text-white/80 sm:text-base">
                    MON - SUN
                    <br />
                    12:00 PM - 10:00 PM
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
