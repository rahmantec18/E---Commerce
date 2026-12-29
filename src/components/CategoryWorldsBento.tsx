import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CATEGORY_LIST } from '../data/categories';
import type { CoreCategoryId } from '../types';

interface CategoryWorldsBentoProps {
  onSelectCategory: (id: CoreCategoryId) => void;
}

export const CategoryWorldsBento: React.FC<CategoryWorldsBentoProps> = ({ onSelectCategory }) => {
  return (
    <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
      <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.2em]" style={{ color: 'var(--accent)' }}>
            Choose Your Aesthetic
          </span>
          <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Four categories. Four distinct identities.
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
          Click any category below to transform the entire storefront into a tailored visual experience designed for
          that business vertical.
        </p>
      </div>

      {/* Bento Showcase Grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
        {CATEGORY_LIST.map((cat, idx) => {
          const spanClass =
            idx === 0
              ? 'lg:col-span-7'
              : idx === 1
                ? 'lg:col-span-5'
                : idx === 2
                  ? 'lg:col-span-5'
                  : 'lg:col-span-7';

          const radiusStyle =
            cat.id === 'streetwear'
              ? '0.5rem'
              : cat.id === 'tech'
                ? '1rem'
                : cat.id === 'wellness'
                  ? '2rem'
                  : '1.25rem';

          return (
            <motion.button
              key={cat.id}
              type="button"
              onClick={() => {
                onSelectCategory(cat.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
              className={`group relative flex min-h-[340px] flex-col justify-between overflow-hidden border p-6 text-left shadow-sm transition-shadow hover:shadow-xl sm:min-h-[380px] sm:p-8 ${spanClass}`}
              style={{
                backgroundColor: cat.bgHex,
                color: cat.inkHex,
                borderRadius: radiusStyle,
                borderColor: cat.id === 'streetwear' ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.08)',
              }}
            >
              {/* Background Texture for uniqueness */}
              {cat.id === 'tech' && <div className="tech-grid-pattern pointer-events-none absolute inset-0 opacity-70" />}
              {cat.id === 'streetwear' && <div className="street-grid-lines pointer-events-none absolute inset-0 opacity-80" />}

              {/* Top Image Anchor */}
              <div
                className="pointer-events-none absolute bottom-0 right-0 h-[78%] w-[52%] overflow-hidden sm:h-[88%] sm:w-[46%]"
                style={{
                  borderTopLeftRadius: cat.id === 'wellness' ? '9999px' : radiusStyle,
                }}
              >
                <img
                  src={cat.heroImage}
                  alt={cat.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(90deg, ${cat.bgHex} 0%, transparent 45%)`,
                  }}
                />
              </div>

              {/* Top Row Pills */}
              <div className="relative z-10 flex items-center justify-between gap-2">
                <span
                  className="font-mono-label inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em]"
                  style={{ backgroundColor: cat.accentHex, color: cat.id === 'streetwear' ? '#0C0C0F' : '#FFFFFF' }}
                >
                  {cat.badgeText}
                </span>
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-full border transition-transform duration-300 group-hover:rotate-12 group-hover:scale-105"
                  style={{
                    borderColor: cat.id === 'streetwear' ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.14)',
                    backgroundColor: cat.cardBgHex,
                    color: cat.inkHex,
                  }}
                >
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>

              {/* Bottom Editorial Copy */}
              <div className="relative z-10 mt-auto max-w-[62%] sm:max-w-[56%]">
                <div className="font-mono-label text-[10px] uppercase tracking-[0.18em] opacity-65">
                  {cat.aestheticLabel}
                </div>
                <h3
                  className={`mt-2 ${
                    cat.id === 'wellness'
                      ? 'font-serif-editorial text-4xl font-normal italic leading-none sm:text-5xl'
                      : cat.id === 'streetwear'
                        ? 'font-display text-3xl font-extrabold uppercase leading-[0.95] sm:text-4xl'
                        : cat.id === 'tech'
                          ? 'font-tech text-3xl font-bold tracking-tight sm:text-4xl'
                          : 'font-display text-3xl font-bold tracking-tight sm:text-4xl'
                  }`}
                >
                  {cat.name}
                </h3>
                <p className="mt-3 text-xs leading-relaxed opacity-75 sm:text-sm">{cat.tagline}</p>

                <div className="mt-5 inline-flex items-center gap-2 text-xs font-bold">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: cat.accentHex }}
                  />
                  <span>{cat.buttonLabel}</span>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
};
