'use client';

import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="relative h-screen w-full flex flex-col items-center justify-center bg-brand-dark overflow-hidden">
      {/* Background Fire */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/images/fire.png" 
          className="w-full h-full object-cover opacity-60"
          alt="fire"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/20 to-transparent z-10" />
      </div>

      {/* Content */}
      <div className="relative z-20 text-center px-4">
        <motion.h2 
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          className="font-bebas text-[15vw] leading-none text-white uppercase"
        >
          SEE YOU AT <br />
          <span className="text-brand-orange">THE BHATTI.</span>
        </motion.h2>

        <motion.div
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           transition={{ delay: 1, duration: 1 }}
           className="mt-20 flex flex-col items-center"
        >
          <div className="w-px h-24 bg-gradient-to-b from-brand-orange to-transparent" />
          <p className="mt-8 font-bebas text-3xl uppercase tracking-[0.45em] text-white/25 md:text-4xl md:tracking-[0.5em]">
            EST. 2025 • DHANGADHI
          </p>
        </motion.div>
      </div>

      <div className="absolute bottom-6 left-0 right-0 z-30 flex flex-col items-center gap-3 px-5 sm:bottom-8 sm:flex-row sm:justify-between sm:px-10">
        <p className="max-w-[min(100%,48rem)] text-center text-xs uppercase leading-relaxed tracking-[0.16em] text-white/35 sm:text-left sm:text-sm sm:tracking-[0.18em]">
          © 2025{' '}
          <span className="text-white/55">URBAN BHATTI</span>
          {' '}
          • <span className="text-brand-orange">BHATTI</span> •{' '}
          <span className="text-white/55">ALL RIGHTS RESERVED</span>
          {' '}
          •{' '}
          <a
            href="https://www.inaratech.com.np"
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand-orange transition-opacity hover:opacity-90 hover:underline"
          >
            INARA TECH
          </a>
        </p>
        <p className="text-center text-xs uppercase tracking-[0.18em] text-white/30 sm:text-right sm:text-sm sm:tracking-[0.2em]">
          DESIGNED FOR THE BOLD
        </p>
      </div>
    </footer>
  );
}
