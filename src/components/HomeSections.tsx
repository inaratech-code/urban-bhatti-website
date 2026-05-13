'use client';

import dynamic from 'next/dynamic';
import Hero from '@/components/sections/Hero';

const Story = dynamic(() => import('@/components/sections/Story'), {
  ssr: false,
  loading: () => <div className="min-h-[50vh] bg-brand-dark" aria-hidden />,
});

const FoodShowcase = dynamic(() => import('@/components/sections/FoodShowcase'), {
  ssr: false,
  loading: () => <div className="min-h-screen bg-brand-dark" aria-hidden />,
});

const ParallaxSection = dynamic(() => import('@/components/sections/ParallaxSection'), {
  ssr: false,
  loading: () => <div className="min-h-[50vh] bg-brand-dark" aria-hidden />,
});

const LocationSection = dynamic(() => import('@/components/sections/LocationSection'), {
  ssr: false,
  loading: () => <div className="min-h-screen bg-brand-dark" aria-hidden />,
});

const SocialSection = dynamic(() => import('@/components/sections/SocialSection'), {
  ssr: false,
  loading: () => <div className="min-h-screen bg-brand-dark" aria-hidden />,
});

const Footer = dynamic(() => import('@/components/sections/Footer'), {
  ssr: false,
  loading: () => <div className="min-h-screen bg-brand-dark" aria-hidden />,
});

/**
 * Below-hero sections load client-only so Next doesn’t inject `<link rel=preload>`
 * for their images into the initial HTML (they sit under the splash for seconds,
 * which triggers “preloaded but not used” warnings).
 */
export default function HomeSections() {
  return (
    <main className="relative bg-brand-dark">
      <Hero />
      <Story />
      <FoodShowcase />
      <ParallaxSection />
      <LocationSection />
      <SocialSection />
      <Footer />
    </main>
  );
}
