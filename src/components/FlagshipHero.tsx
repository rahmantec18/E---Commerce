import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, ShieldCheck, Truck, Layers } from 'lucide-react';
import type { CategoryId, Product } from '../types';
import { FLAGSHIP_MARQUEE_ITEMS } from '../data/categories';
import { MagneticGlowButton } from './framer/MagneticGlowButton';
import { RotatingLogo } from './framer/RotatingLogo';
import { assetUrl } from '../utils/assetUrl';

interface FlagshipHeroProps {
  featuredProduct: Product;
  onExploreAll: () => void;
  onSelectCategory: (id: CategoryId) => void;
  onOpenProduct: (product: Product) => void;
}

export const FlagshipHero: React.FC<FlagshipHeroProps> = ({
  featuredProduct,
  onExploreAll,
  onSelectCategory,
  onOpenProduct,
}) => {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-4 pb-12 pt-8 sm:px-6 sm:pt-12 lg:px-10 lg:pb-16 lg:pt-14">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="flex flex-wrap items-center gap-4"
            >
              <div
                className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold tracking-wide"
                style={{
                  borderColor: 'var(--border)',
                  backgroundColor: 'var(--surface)',
                  color: 'var(--ink)',
                }}
              >
                <span className="h-2 w-2 animate-pulse rounded-full" style={{ backgroundColor: 'var(--accent)' }} />
                <span>Season 04 · Four Distinct Design Worlds</span>
              </div>

              <div className="hidden items-center gap-2 sm:flex">
                <RotatingLogo size={68} color="#1a1a1d" />
                <span className="font-mono-label text-[10px] uppercase tracking-widest opacity-55">
                  Drag 3D Mark
                </span>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display mt-6 text-[2.75rem] font-extrabold leading-[0.98] tracking-[-0.03em] sm:text-6xl lg:text-[4.5rem]"
            >
              Curated for how{' '}
              <span className="font-serif-editorial font-normal italic tracking-normal" style={{ color: 'var(--accent)' }}>
                this generation
              </span>{' '}
              lives.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-6 max-w-xl text-base leading-relaxed sm:text-lg"
              style={{ color: 'var(--ink-muted)' }}
            >
              One flagship concept store. Four distinct business categories — each crafted with its own visual
              language, tactile materials, and modern aesthetic. Switch worlds instantly.
            </motion.p>

            {/* Primary Magnetic Glow CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <MagneticGlowButton
                text="Shop Collection"
                onClick={onExploreAll}
                animationStyle="spotlight"
                glowColor="#FF4D2A"
                outerGlowColor="rgba(255, 77, 42, 0.28)"
                innerColor="#111110"
                textColor="#FFFFFF"
                icon={<ArrowRight className="h-4 w-4" />}
              />

              <MagneticGlowButton
                text="Enter Drop 04"
                onClick={() => onSelectCategory('streetwear')}
                animationStyle="spin"
                spinSpeed={4}
                glowColor="#2563EB"
                outerGlowColor="rgba(37, 99, 235, 0.22)"
                innerColor="#FFFFFF"
                textColor="#111110"
                icon={<Sparkles className="h-4 w-4 text-[#FF4D2A]" />}
              />
            </motion.div>

            {/* Minimal Trust Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.34 }}
              className="mt-10 grid grid-cols-3 gap-4 border-t pt-6 sm:max-w-lg"
              style={{ borderColor: 'var(--border)' }}
            >
              <div>
                <div className="font-display text-xl font-bold sm:text-2xl">4 Worlds</div>
                <div className="mt-0.5 text-xs" style={{ color: 'var(--ink-muted)' }}>
                  Unique category UI
                </div>
              </div>
              <div>
                <div className="font-display text-xl font-bold sm:text-2xl">4.9 / 5</div>
                <div className="mt-0.5 text-xs" style={{ color: 'var(--ink-muted)' }}>
                  Verified drop reviews
                </div>
              </div>
              <div>
                <div className="font-display text-xl font-bold sm:text-2xl">48h</div>
                <div className="mt-0.5 text-xs" style={{ color: 'var(--ink-muted)' }}>
                  Express carbon-neutral
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Visual Collage Column */}
          <div className="relative lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-12 gap-3 sm:gap-4"
            >
              {/* Tall Primary Card */}
              <button
                type="button"
                onClick={() => onSelectCategory('streetwear')}
                className="group relative col-span-7 aspect-[3/4] overflow-hidden rounded-3xl text-left shadow-lg"
              >
                <img
                  src={assetUrl('images/prod-sw-hoodie.jpg')}
                  alt="KOVA Streetwear Drop 04 Heavyweight Hoodie"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white sm:bottom-6 sm:left-6">
                  <span className="font-mono-label inline-block rounded bg-[#FF4D2A] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-black">
                    Streetwear · Dark UI
                  </span>
                  <div className="font-display mt-2 text-lg font-bold sm:text-2xl">Drop 04 Live</div>
                </div>
              </button>

              {/* Right Stacked Pair */}
              <div className="col-span-5 flex flex-col gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={() => onSelectCategory('tech')}
                  className="group relative aspect-[4/4.3] overflow-hidden rounded-3xl text-left shadow-md"
                >
                  <img
                    src={assetUrl('images/cat-tech.jpg')}
                    alt="KOVA Tech and Everyday Carry"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent" />
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 text-white">
                    <span className="font-mono-label text-[10px] uppercase tracking-wider text-sky-300">
                      Industrial Tech
                    </span>
                    <div className="font-tech text-sm font-bold sm:text-base">Precision EDC</div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => onSelectCategory('wellness')}
                  className="group relative flex-1 overflow-hidden rounded-3xl text-left shadow-md"
                >
                  <img
                    src={assetUrl('images/prod-well-serum.jpg')}
                    alt="KOVA Clean Botanical Skincare"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/60 via-transparent to-transparent" />
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 text-white">
                    <span className="font-mono-label text-[10px] uppercase tracking-wider text-amber-200">
                      Botanical Lab
                    </span>
                    <div className="font-serif-editorial text-lg leading-none sm:text-xl">Clean Rituals</div>
                  </div>
                </button>
              </div>
            </motion.div>

            {/* Floating Interactive Product Pill */}
            <motion.button
              type="button"
              onClick={() => onOpenProduct(featuredProduct)}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.38 }}
              whileHover={{ y: -4 }}
              className="absolute -bottom-5 left-4 z-10 hidden items-center gap-3 rounded-2xl border p-2.5 pr-4 shadow-xl backdrop-blur-xl sm:flex lg:-left-8"
              style={{
                backgroundColor: 'color-mix(in srgb, var(--surface) 88%, transparent)',
                borderColor: 'var(--border)',
                color: 'var(--ink)',
              }}
            >
              <img
                src={featuredProduct.image}
                alt={featuredProduct.name}
                className="h-12 w-12 rounded-xl object-cover"
              />
              <div className="text-left">
                <div className="font-mono-label text-[10px] font-semibold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                  Trending #1
                </div>
                <div className="text-xs font-bold">{featuredProduct.name}</div>
                <div className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                  ${featuredProduct.price} · Tap to view
                </div>
              </div>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Infinite Editorial Ticker */}
      <div
        className="w-full overflow-hidden border-y py-3"
        style={{ backgroundColor: 'var(--ink)', color: 'var(--bg)', borderColor: 'var(--border)' }}
      >
        <div className="animate-marquee flex items-center gap-10">
          {[...FLAGSHIP_MARQUEE_ITEMS, ...FLAGSHIP_MARQUEE_ITEMS].map((item, idx) => (
            <span key={idx} className="font-mono-label flex items-center gap-10 whitespace-nowrap text-[11px] font-medium tracking-[0.18em]">
              <span>{item}</span>
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: 'var(--accent)' }} />
            </span>
          ))}
        </div>
      </div>

      {/* Service Value Strip */}
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-4 border-b px-4 py-6 sm:grid-cols-3 sm:px-6 lg:px-10" style={{ borderColor: 'var(--border)' }}>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full" style={{ backgroundColor: 'var(--surface-alt)' }}>
            <Layers className="h-4 w-4" />
          </div>
          <div>
            <div className="text-xs font-bold">Bespoke Category Aesthetics</div>
            <div className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
              Each vertical adapts color, layout & typography
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full" style={{ backgroundColor: 'var(--surface-alt)' }}>
            <Truck className="h-4 w-4" />
          </div>
          <div>
            <div className="text-xs font-bold">Free Express Delivery Over $150</div>
            <div className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
              Tracked global dispatch inside 24–48 hours
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full" style={{ backgroundColor: 'var(--surface-alt)' }}>
            <ShieldCheck className="h-4 w-4" />
          </div>
          <div>
            <div className="text-xs font-bold">30-Day Effortless Returns</div>
            <div className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
              2-year hardware & garment craftsmanship guarantee
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
