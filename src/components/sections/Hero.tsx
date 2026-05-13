'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!textRef.current) return;

    const chars = textRef.current.querySelectorAll('.char');
    gsap.fromTo(
      chars,
      { y: 100, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.04, duration: 0.95, ease: 'power4.out', delay: 0.35 }
    );
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative flex h-screen w-full items-center justify-center overflow-hidden"
    >
      {/* —— Background stack (image + mood + vignette + topo lines) —— */}
      <div className="absolute inset-0 z-0">
        {/* Base photography: grill / smoke / warmth */}
        <img
          src="/images/hero.png"
          alt=""
          loading="lazy"
          fetchPriority="low"
          decoding="async"
          className="h-full w-full scale-[1.08] object-cover blur-[0.5px] brightness-[0.55] contrast-[1.08] saturate-[1.05]"
        />

        {/* Warm ember glow (no extra image fetch — avoids unused preload under splash) */}
        <div
          className="pointer-events-none absolute inset-0 opacity-30 mix-blend-soft-light bg-[radial-gradient(ellipse_at_15%_85%,rgba(235,119,46,0.55),transparent_45%),radial-gradient(ellipse_at_85%_15%,rgba(255,150,80,0.22),transparent_40%),radial-gradient(ellipse_at_50%_50%,rgba(80,20,0,0.35),transparent_55%)]"
          aria-hidden
        />

        {/* Heavy dark wash for legibility */}
        <div className="absolute inset-0 bg-black/45" aria-hidden />
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/25 to-black/80"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/50"
          aria-hidden
        />

        {/* Vignette */}
        <div
          className="absolute inset-0"
          style={{
            boxShadow: 'inset 0 0 min(120px, 18vw) rgba(0,0,0,0.75), inset 0 0 min(280px, 45vw) rgba(0,0,0,0.35)',
          }}
          aria-hidden
        />

        {/* Concentric line texture */}
        <div className="hero-topo-overlay absolute inset-0" aria-hidden />

        {/* Bottom falloff into site background */}
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-brand-dark to-transparent opacity-90" />
      </div>

      {/* —— Foreground —— */}
      <div className="relative z-20 flex flex-col items-center px-4 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.88, y: -12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
          className="mb-6 md:mb-8"
        >
          <div className="relative mx-auto h-[clamp(4.5rem,18vw,7.5rem)] w-[clamp(4.5rem,18vw,7.5rem)] overflow-hidden rounded-full border-2 border-brand-orange/80 shadow-[0_0_40px_rgba(235,119,46,0.35)] ring-2 ring-white/10 ring-offset-4 ring-offset-black/20">
            <Image
              src="/images/urban-bhatti-logo.jpeg"
              alt="Urban Bhatti"
              width={200}
              height={200}
              className="h-full w-full object-contain bg-black"
            />
          </div>
        </motion.div>

        <h1
          ref={textRef}
          className="font-bebas uppercase leading-[0.82] tracking-[-0.02em] text-[#f4efe6] reveal-text drop-shadow-[0_4px_32px_rgba(0,0,0,0.85)]"
        >
          <span className="block text-[clamp(3.25rem,16vw,9.5rem)]">
            {'URBAN'.split('').map((char, i) => (
              <span key={`u-${i}`} className="char inline-block">
                {char}
              </span>
            ))}
          </span>
          <span className="-mt-1 block text-[clamp(3.25rem,16vw,9.5rem)] md:-mt-2">
            {'BHATTI'.split('').map((char, i) => (
              <span key={`b-${i}`} className="char inline-block">
                {char}
              </span>
            ))}
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.15, duration: 0.8, ease: 'easeOut' }}
          className="mt-5 font-[family-name:var(--font-satoshi)] text-sm font-light uppercase tracking-[0.35em] text-white md:mt-7 md:text-base"
        >
          Smoked. Grilled. Urban.
        </motion.p>

        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.45, duration: 0.6 }}
          className="mt-5 text-[10px] font-bold uppercase tracking-[0.4em] text-brand-orange/90 md:text-xs"
        >
          Established 2025
        </motion.span>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2"
      >
        <div className="h-20 w-px bg-gradient-to-b from-transparent via-brand-orange to-transparent" />
        <span className="text-[10px] uppercase tracking-[0.4em] text-white/35">Scroll to explore</span>
      </motion.div>
    </section>
  );
}
