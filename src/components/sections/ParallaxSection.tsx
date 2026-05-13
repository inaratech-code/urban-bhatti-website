'use client';

import { useScroll, useTransform, motion } from 'framer-motion';
import { useRef } from 'react';

export default function ParallaxSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -400]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.1, 1]);

  return (
    <div ref={containerRef} className="relative w-full">
    <section className="relative h-[150vh] w-full flex items-center justify-center overflow-hidden bg-brand-dark py-40">
      <div className="absolute inset-0 z-0">
         <motion.div 
            style={{ scale }}
            className="w-full h-full"
         >
            <img 
                src="/images/hero.png" 
                className="w-full h-full object-cover opacity-20 grayscale"
                alt="background"
            />
         </motion.div>
      </div>

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-20 px-[10vw]">
        <motion.div 
          style={{ y: y1 }}
          className="glass-card aspect-[3/4] overflow-hidden group"
        >
          <img 
            src="/images/meat.png" 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            alt="Parallax 1"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
          <div className="absolute bottom-8 left-8">
            <h4 className="font-bebas text-4xl text-white">SMOKY GOODNESS</h4>
          </div>
        </motion.div>

        <motion.div 
          style={{ y: y2 }}
          className="glass-card aspect-[3/4] overflow-hidden mt-40 group"
        >
          <img 
            src="/images/momos.png" 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            alt="Parallax 2"
          />
           <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
           <div className="absolute bottom-8 left-8">
            <h4 className="font-bebas text-4xl text-white">THE URBAN VIBE</h4>
          </div>
        </motion.div>
      </div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none">
        <h2 className="font-bebas text-[15vw] text-brand-orange opacity-10 whitespace-nowrap uppercase">
          STREET FOOD REIMAGINED
        </h2>
      </div>
    </section>
    </div>
  );
}
