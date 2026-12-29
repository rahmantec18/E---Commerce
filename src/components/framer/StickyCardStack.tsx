import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CATEGORY_LIST } from '../../data/categories';
import type { CoreCategoryId, CategoryMeta } from '../../types';

interface StickyCardItemProps {
  cat: CategoryMeta;
  index: number;
  total: number;
  onSelect: (id: CoreCategoryId) => void;
}

const StickyCardItem: React.FC<StickyCardItemProps> = ({ cat, index, total, onSelect }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start start', 'end start'],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.93 - (total - 1 - index) * 0.015]);

  return (
    <div
      ref={cardRef}
      className="sticky"
      style={{
        top: `${88 + index * 22}px`,
        marginBottom: index === total - 1 ? '0px' : '28px',
        zIndex: index + 1,
      }}
    >
      <motion.div
        style={{
          scale,
          backgroundColor: cat.bgHex,
          color: cat.inkHex,
          borderColor: cat.id === 'streetwear' ? 'rgba(255,255,255,0.14)' : 'rgba(0,0,0,0.08)',
        }}
        className="grid overflow-hidden rounded-3xl border shadow-2xl transition-shadow lg:grid-cols-12"
      >
        <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-6">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span
                className="font-mono-label rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-widest"
                style={{
                  backgroundColor: cat.accentHex,
                  color: cat.id === 'streetwear' ? '#0C0C0F' : '#FFFFFF',
                }}
              >
                0{index + 1} · {cat.badgeText}
              </span>
              <span className="font-mono-label text-[11px] opacity-65">{cat.statValue}</span>
            </div>

            <h3
              className={`mt-6 leading-[0.98] ${
                cat.id === 'wellness'
                  ? 'font-serif-editorial text-4xl italic sm:text-6xl'
                  : 'font-display text-3xl font-extrabold tracking-tight sm:text-5xl'
              }`}
            >
              {cat.name}
            </h3>

            <p className="mt-4 max-w-md text-sm leading-relaxed opacity-80 sm:text-base">{cat.description}</p>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t pt-6" style={{ borderColor: cat.id === 'streetwear' ? 'rgba(255,255,255,0.14)' : 'rgba(0,0,0,0.1)' }}>
            <span className="font-mono-label text-[11px] uppercase tracking-widest opacity-65">
              {cat.aestheticLabel}
            </span>

            <button
              type="button"
              onClick={() => {
                onSelect(cat.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold transition-transform hover:scale-105 active:scale-95"
              style={{ backgroundColor: cat.inkHex, color: cat.bgHex }}
            >
              {cat.buttonLabel}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="relative aspect-[16/10] overflow-hidden lg:col-span-6 lg:aspect-auto lg:min-h-[360px]">
          <img
            src={cat.heroImage}
            alt={cat.name}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>
      </motion.div>
    </div>
  );
};

interface StickyCardStackProps {
  onSelectCategory: (id: CoreCategoryId) => void;
}

export const StickyCardStack: React.FC<StickyCardStackProps> = ({ onSelectCategory }) => {
  return (
    <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10 lg:py-24">
      <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span
            className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.2em]"
            style={{ color: 'var(--accent)' }}
          >
            Sticky Card Stack
          </span>
          <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Scroll through our four worlds.
          </h2>
        </div>
        <p className="max-w-sm text-sm" style={{ color: 'var(--ink-muted)' }}>
          Each vertical stacks into focus as you scroll, showcasing its distinct palette, craft, and purpose.
        </p>
      </div>

      <div className="relative pb-6">
        {CATEGORY_LIST.map((cat, idx) => (
          <StickyCardItem
            key={cat.id}
            cat={cat}
            index={idx}
            total={CATEGORY_LIST.length}
            onSelect={onSelectCategory}
          />
        ))}
      </div>
    </section>
  );
};
