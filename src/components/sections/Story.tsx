'use client';

import { motion } from 'framer-motion';
import { useRef } from 'react';

export default function Story() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[85vh] w-full flex-col items-center justify-center overflow-hidden bg-brand-dark px-4 py-24 md:py-28"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-[0.08]"
        style={{ backgroundImage: 'url(/images/fire.png)' }}
        aria-hidden
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-brand-dark via-transparent to-brand-dark" aria-hidden />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(235,119,46,0.08),_transparent_65%)]" aria-hidden />

      <div className="relative z-10 max-w-4xl space-y-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          <h2 className="font-bebas text-6xl leading-none text-white md:text-8xl lg:text-[10vw]">
            BORN FROM <span className="text-brand-orange">FIRE</span> AND FLAVOR.
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.15 }}
          className="space-y-6"
        >
          <p className="text-lg font-light leading-relaxed tracking-tight text-white/50 md:text-2xl md:leading-relaxed">
            In the heart of Dhangadhi, where the city&apos;s pulse meets the sizzle of the grill.
            Urban Bhatti is more than a kitchen; it&apos;s an urban sanctuary for those who crave
            the authentic, smoky essence of traditional wood-fired grilling met with modern soul.
          </p>
          <div className="flex justify-center pt-6">
            <div className="h-px w-20 bg-brand-orange/50" />
          </div>
          <p className="font-bebas text-3xl uppercase tracking-widest text-brand-orange md:text-5xl lg:text-6xl">
            Urban taste crafted with smoke.
          </p>
        </motion.div>
      </div>

      <div className="pointer-events-none absolute left-10 top-1/4 h-64 w-64 rounded-full bg-brand-orange/5 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-1/4 right-10 h-96 w-96 rounded-full bg-brand-orange/5 blur-[150px]" />
    </section>
  );
}
