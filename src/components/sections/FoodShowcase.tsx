'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

const FOOD_ITEMS = [
  { id: 1, title: 'Grilled Meat', category: 'SMOKED', image: '/images/meat.png' },
  { id: 2, title: 'Smoky Momos', category: 'NEPALI', image: '/images/momos.png' },
  { id: 3, title: 'Urban Platter', category: 'FUSION', image: '/images/meat.png' },
  { id: 4, title: 'Fire Wings', category: 'STREET', image: '/images/hero.png' },
  { id: 5, title: 'Bhatti Burger', category: 'URBAN', image: '/images/momos.png' },
];

export default function FoodShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    const trigger = triggerRef.current;
    if (!el || !trigger) return;

    const pin = gsap.fromTo(
      el,
      { x: 0 },
      {
        x: () => -(el.scrollWidth - window.innerWidth),
        ease: 'none',
        scrollTrigger: {
          trigger,
          start: 'top top',
          end: () => `+=${Math.max(el.scrollWidth - window.innerWidth, 1) * 1.2}`,
          scrub: 0.65,
          pin: true,
          invalidateOnRefresh: true,
        },
      }
    );

    return () => {
      pin.scrollTrigger?.kill();
      pin.kill();
    };
  }, []);

  return (
    <section className="relative overflow-x-hidden bg-brand-dark">
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-[0.12]"
        style={{ backgroundImage: 'url(/images/hero.png)' }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-brand-dark via-brand-dark/85 to-brand-dark"
        aria-hidden
      />

      {/* Pin target: column = title band (no clip) + horizontal card track */}
      <div
        ref={triggerRef}
        className="relative z-10 flex min-h-screen flex-col overflow-visible"
      >
        {/* Watermark — own row so it is never clipped by scroll or section overflow */}
        <header className="pointer-events-none relative z-30 flex shrink-0 items-center gap-5 overflow-visible border-l-4 border-brand-orange pl-4 pr-[6vw] pb-2 pt-12 sm:gap-6 sm:pl-5 sm:pr-[8vw] sm:pt-14 md:pr-[10vw] md:pt-16">
          <h2 className="font-bebas text-[clamp(3.25rem,14vw,11rem)] uppercase leading-[0.92] tracking-tight text-brand-orange drop-shadow-[0_0_48px_rgba(235,119,46,0.35)] sm:text-[clamp(4rem,16vw,12rem)] select-none">
            THE MENU
          </h2>
        </header>

        <div className="relative z-20 flex min-h-0 flex-1 items-center py-6">
          <div
            ref={sectionRef}
            dir="ltr"
            className="flex h-[min(58vh,520px)] w-max min-w-full flex-row items-center gap-0 bg-transparent px-[6vw] sm:px-[8vw] md:px-[10vw] md:h-[min(62vh,560px)]"
          >
            {FOOD_ITEMS.map((item, index) => (
              <div
                key={item.id}
                className="flex h-full w-[88vw] shrink-0 items-stretch justify-center px-2 sm:w-[82vw] sm:px-3 md:w-[76vw] md:px-5"
              >
                <motion.div
                  whileHover={{ scale: 1.015 }}
                  className="group relative flex h-full w-full max-w-3xl flex-col overflow-visible rounded-2xl border border-white/10 bg-brand-dark/35 shadow-2xl backdrop-blur-md"
                >
                  {/* Image clips here only — badge stays outside this box */}
                  <div className="relative min-h-0 flex-1 overflow-hidden rounded-2xl">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full min-h-[240px] w-full object-cover opacity-95 transition-transform duration-700 group-hover:scale-105 sm:min-h-[280px]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/25 to-transparent opacity-90" />
                  </div>

                  <div
                    className="pointer-events-none absolute bottom-0 start-0 z-10 p-5 text-start sm:p-7 md:p-9"
                    dir="ltr"
                  >
                    <span className="mb-1.5 block text-[10px] font-bold tracking-[0.25em] text-brand-orange sm:text-xs">
                      {item.category}
                    </span>
                    <h3 className="font-bebas text-3xl uppercase leading-none text-white sm:text-5xl md:text-6xl lg:text-7xl">
                      {item.title}
                    </h3>
                  </div>

                  {/* Index badge — inset so rounded clip + viewport never cut it off */}
                  <div className="absolute end-4 top-4 z-20 sm:end-5 sm:top-5 md:end-6 md:top-6">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-brand-dark/50 font-bebas text-base text-white/85 shadow-lg backdrop-blur-sm sm:h-12 sm:w-12 sm:text-lg md:h-[3.25rem] md:w-[3.25rem]">
                      {String(index + 1).padStart(2, '0')}
                    </div>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
