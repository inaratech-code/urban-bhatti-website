'use client';

import { motion } from 'framer-motion';
import { Camera } from 'lucide-react';

function IconInstagram({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function IconFacebook({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M13.5 22v-8.21h2.75l.41-3.19H13.5V8.57c0-.92.26-1.55 1.58-1.55h1.69V4.11A22.9 22.9 0 0 0 14.23 4c-2.44 0-4.12 1.49-4.12 4.22v2.38H7v3.19h3.11V22h3.39z" />
    </svg>
  );
}

function IconYoutube({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M23.5 7.2s-.23-1.66-.95-2.39c-.9-.95-1.91-.95-2.37-1C17.11 3.5 12 3.5 12 3.5h-.01s-5.11 0-8.18.31c-.46.05-1.47.05-2.37 1C.73 5.54.5 7.2.5 7.2S.12 9.11.12 11.01v1.96c0 1.9.38 3.81.38 3.81s.23 1.66.95 2.39c.9.95 2.08.92 2.61 1.02 1.9.18 8.06.23 8.94.23.88 0 7.04-.05 8.94-.23.53-.1 1.71-.07 2.61-1.02.72-.73.95-2.39.95-2.39s.38-1.9.38-3.81v-1.96c0-1.9-.38-3.81-.38-3.81zM9.75 15.02V8.98L15.5 12l-5.75 3.02z" />
    </svg>
  );
}

const POSTS = [
  { id: 1, image: '/images/meat.png', label: 'From the grill' },
  { id: 2, image: '/images/momos.png', label: 'Street plates' },
  { id: 3, image: '/images/hero.png', label: 'Behind the smoke' },
];

const SOCIAL_LINKS = [
  { name: 'Instagram', href: 'https://instagram.com', Icon: IconInstagram },
  { name: 'Facebook', href: 'https://facebook.com', Icon: IconFacebook },
  { name: 'YouTube', href: 'https://youtube.com', Icon: IconYoutube },
] as const;

export default function SocialSection() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-brand-dark py-24 md:py-32">
      {/* Background layers */}
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-[0.14]"
        style={{ backgroundImage: 'url(/images/momos.png)' }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-brand-dark via-brand-dark/92 to-brand-dark"
        aria-hidden
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(235,119,46,0.12),_transparent_55%)]" aria-hidden />

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center px-4 sm:px-6">
        <div className="mb-12 text-center md:mb-16">
          <h2 className="font-bebas text-6xl uppercase leading-none text-white md:text-8xl lg:text-[7rem]">
            THE <span className="text-brand-orange">URBAN</span> FEED
          </h2>
          <p className="mt-4 text-sm uppercase tracking-[0.35em] text-white/45">@urbanbhatti</p>
        </div>

        {/* Social row — horizontal, clear direction */}
        <nav
          aria-label="Social media"
          className="mb-14 flex w-full max-w-xl flex-row flex-wrap items-center justify-center gap-4 sm:gap-6"
        >
          {SOCIAL_LINKS.map(({ name, href, Icon }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-row items-center gap-3 rounded-full border border-white/10 bg-white/5 px-5 py-3 transition-colors hover:border-brand-orange/50 hover:bg-brand-orange/10"
            >
              <Icon className="h-5 w-5 shrink-0 text-brand-orange" />
              <span className="font-bebas text-lg tracking-widest text-white/90 group-hover:text-white">
                {name}
              </span>
            </a>
          ))}
        </nav>

        {/* Posts grid — consistent columns */}
        <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {POSTS.map((post, i) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -8 }}
              className="group relative aspect-square overflow-hidden rounded-2xl border border-white/10 bg-brand-dark/50 shadow-xl"
            >
              <div className="absolute left-4 top-4 z-20 flex flex-row items-center gap-2">
                <Camera className="h-4 w-4 text-white/50" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-white/45">
                  {post.label}
                </span>
              </div>
              <img
                src={post.image}
                alt=""
                className="h-full w-full object-cover opacity-70 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100 group-hover:grayscale-0 grayscale"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80" />
            </motion.article>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.24 }}
            whileHover={{ y: -8, scale: 1.01 }}
            className="flex aspect-square flex-col items-center justify-center rounded-2xl border border-dashed border-brand-orange/45 bg-brand-dark/60 p-8 text-center shadow-inner"
          >
            <IconInstagram className="mb-5 h-12 w-12 text-brand-orange" />
            <h3 className="font-bebas text-3xl text-white md:text-4xl">JOIN THE VIBE</h3>
            <p className="mt-3 max-w-[14rem] text-sm leading-relaxed text-white/45">
              Tag us and show your plate — we repost the boldest shots.
            </p>
          </motion.div>
        </div>

        {/* Single marquee row — readable direction */}
        <div className="mt-16 w-full overflow-hidden border-y border-white/5 py-6">
          <div className="social-marquee-track">
            {[0, 1].map((dup) => (
              <span
                key={dup}
                className="shrink-0 pr-12 font-bebas text-5xl uppercase text-white/15 md:text-7xl"
              >
                #SMOKED · #GRILLED · #URBAN · #DHANGADHI ·
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
