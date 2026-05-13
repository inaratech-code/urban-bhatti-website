'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { useEffect, useState } from 'react';

/** Total visible splash ~2–3s before exit (min hold + short buffer) */
const MIN_MS = 2100;
const AFTER_READY_MS = 280;
const IMAGE_FAILSAFE_MS = 2800;
/** One full turn — slightly quicker spin */
const ROTATE_DURATION_S = 2.35;
/** Zoom-in: snappier than before */
const ZOOM_DURATION_S = 0.55;

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);
  const [imageReady, setImageReady] = useState(false);
  const [minTimeDone, setMinTimeDone] = useState(false);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    const minTimer = setTimeout(() => setMinTimeDone(true), MIN_MS);
    const failSafe = setTimeout(() => setImageReady(true), IMAGE_FAILSAFE_MS);
    return () => {
      clearTimeout(minTimer);
      clearTimeout(failSafe);
    };
  }, []);

  useEffect(() => {
    if (!imageReady || !minTimeDone) return;
    const t = setTimeout(() => setLoading(false), AFTER_READY_MS);
    return () => clearTimeout(t);
  }, [imageReady, minTimeDone]);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="splash"
          initial={{ opacity: 1 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.55, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-black"
        >
          <motion.div
            className="relative z-10 flex flex-col items-center px-6"
            initial={{ scale: 0.28, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
              duration: ZOOM_DURATION_S,
              ease: [0.16, 1, 0.3, 1],
            }}
            style={{ transformOrigin: 'center center' }}
          >
            {/* Logo column: glow sits behind cap only */}
            <div className="relative flex h-[min(72vw,320px)] w-[min(72vw,320px)] items-center justify-center">
              <motion.div
                aria-hidden
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
              >
                <motion.div
                  className="h-[min(95%,340px)] w-[min(95%,340px)] rounded-full bg-[radial-gradient(circle,var(--color-brand-orange)_0%,transparent_70%)] opacity-45 blur-3xl"
                  animate={{ opacity: [0.3, 0.48, 0.3], scale: [1, 1.06, 1] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                />
              </motion.div>

              <div className="relative z-10 flex h-full w-full items-center justify-center">
                <motion.div
                  className="relative h-full w-full overflow-hidden rounded-full border-2 border-brand-orange shadow-[0_0_32px_rgba(235,119,46,0.45)]"
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: ROTATE_DURATION_S,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                >
                  <Image
                    src="/images/urban-bhatti-logo.jpeg"
                    alt="Urban Bhatti"
                    width={640}
                    height={640}
                    priority
                    className="h-full w-full object-contain bg-black"
                    sizes="(max-width: 768px) 72vw, 320px"
                    onLoad={() => setImageReady(true)}
                  />
                </motion.div>
              </div>
            </div>

            {/* Tagline — static while logo rotates; zooms in with the loader block */}
            <p className="mt-10 text-center font-[family-name:var(--font-anton)] text-[clamp(0.8rem,3.2vw,1.05rem)] uppercase tracking-[0.38em] text-brand-orange [text-shadow:0_0_28px_rgba(235,119,46,0.45)]">
              FIRE IS WAKING
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
