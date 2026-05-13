'use client';

import { motion } from 'framer-motion';

/**
 * Lightweight ambient layer (no Three.js) — avoids R3F's deprecated THREE.Clock
 * while keeping a warm, smoky “ember” feel behind the site.
 */
export default function ThreeBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden opacity-[0.42]"
    >
      <div className="absolute inset-0 bg-[#210000]" />

      <motion.div
        className="absolute left-[8%] top-[18%] h-[min(45vw,420px)] w-[min(45vw,420px)] rounded-full bg-brand-orange/25 blur-[100px]"
        animate={{ opacity: [0.2, 0.38, 0.2], scale: [1, 1.12, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute right-[5%] top-[40%] h-[min(55vw,480px)] w-[min(55vw,480px)] rounded-full bg-brand-orange/15 blur-[120px]"
        animate={{ opacity: [0.15, 0.32, 0.15], scale: [1.05, 1, 1.05] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />
      <motion.div
        className="absolute bottom-[10%] left-[25%] h-[min(40vw,360px)] w-[min(40vw,360px)] rounded-full bg-[#5c1500]/30 blur-[90px]"
        animate={{ opacity: [0.12, 0.28, 0.12], x: [0, 24, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Fine grain specks — pure CSS */}
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 30%, rgba(255,200,160,0.12) 0, transparent 40%), radial-gradient(circle at 80% 70%, rgba(235,119,46,0.08) 0, transparent 35%)',
        }}
      />
    </div>
  );
}
