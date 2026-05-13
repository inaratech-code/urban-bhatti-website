'use client';

import { ReactLenis } from 'lenis/react';
import { ReactNode } from 'react';

export default function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <ReactLenis root options={{ lerp: 0.1, duration: 1.5, smoothWheel: true }}>
      {/* Non-static positioning for Lenis + Framer scroll offset calculations */}
      <div className="relative min-h-0 w-full">{children}</div>
    </ReactLenis>
  );
}
