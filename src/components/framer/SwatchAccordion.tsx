import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, ArrowUpRight } from 'lucide-react';
import type { CoreCategoryId } from '../../types';
import { CATEGORY_MAP } from '../../data/categories';
import { assetUrl } from '../../utils/assetUrl';

interface SwatchItem {
  id: string;
  index: string;
  title: string;
  category: CoreCategoryId;
  description: string;
  tags: string[];
  accent: string;
  bgGradient: string;
  image: string;
}

const SWATCH_ITEMS: SwatchItem[] = [
  {
    id: 'sw-street',
    index: '01',
    title: 'Streetwear',
    category: 'streetwear',
    description:
      '520 GSM organic loop-back fleece, taped 3-layer ripstop shells, and modular carry pieces cut in limited numbered drops.',
    tags: ['Drop 04', 'Boxy Fit', 'Weatherproof'],
    accent: '#FF4D2A',
    bgGradient: 'linear-gradient(160deg, rgba(16,16,20,0.45) 0%, rgba(16,16,20,0.88) 100%)',
    image: 'https://framerusercontent.com/images/KZzoIZZFWmevQrxW20QNfraoSxQ.jpg',
  },
  {
    id: 'sw-tech',
    index: '02',
    title: 'Tech & EDC',
    category: 'tech',
    description:
      'CNC-machined anodized aluminum keyboards, spatial 48dB ANC headphones, and Qi2 magnetic power docks without visual noise.',
    tags: ['CNC 6063', 'Spatial Audio', 'Qi2 15W'],
    accent: '#2563EB',
    bgGradient: 'linear-gradient(160deg, rgba(11,18,32,0.35) 0%, rgba(11,18,32,0.86) 100%)',
    image: 'https://framerusercontent.com/images/UOfiwX1MqEHC0FC9UNmOF30LY.jpg',
  },
  {
    id: 'sw-wellness',
    index: '03',
    title: 'Wellness',
    category: 'wellness',
    description:
      'Dermatologist-tested bio-peptides and ceramic barrier balms packaged in UV-shielded refillable glass vessels.',
    tags: ['Clean Lab', 'Refillable', '98% Bio'],
    accent: '#2F6F58',
    bgGradient: 'linear-gradient(160deg, rgba(20,44,34,0.32) 0%, rgba(20,44,34,0.84) 100%)',
    image: 'https://framerusercontent.com/images/W1vHh9m78CQqEck7nFU4aEdqsWw.jpg',
  },
  {
    id: 'sw-living',
    index: '04',
    title: 'Living Objects',
    category: 'living',
    description:
      'Cordless brushed-brass lighting, hand-turned raw travertine vessels, and wheel-thrown speckled stoneware for calm desks.',
    tags: ['Small-Batch', 'Warm 2700K', 'Stoneware'],
    accent: '#C97728',
    bgGradient: 'linear-gradient(160deg, rgba(44,28,16,0.32) 0%, rgba(44,28,16,0.86) 100%)',
    image: 'https://framerusercontent.com/images/d5EaywqblJ9eH7URTE5IBMBX73g.jpg',
  },
  {
    id: 'sw-materials',
    index: '05',
    title: 'Material Lab',
    category: 'tech',
    description:
      'Every piece begins with tactile surfaces — Japanese nylon, bead-blasted alloy, cold-pressed botanicals, and kiln-fired clay.',
    tags: ['Traceable', 'Durable', 'Zero Waste'],
    accent: '#0EA5A4',
    bgGradient: 'linear-gradient(160deg, rgba(12,48,54,0.34) 0%, rgba(12,48,54,0.86) 100%)',
    image: 'https://framerusercontent.com/images/55pg3RZwwb6bZpDnzTRmAEHvhPA.jpg',
  },
];

interface SwatchAccordionProps {
  onSelectCategory: (id: CoreCategoryId) => void;
}

export const SwatchAccordion: React.FC<SwatchAccordionProps> = ({ onSelectCategory }) => {
  const [activeId, setActiveId] = useState<string>(SWATCH_ITEMS[0].id);

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10 lg:py-22">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span
            className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.2em]"
            style={{ color: 'var(--accent)' }}
          >
            Swatch Accordion
          </span>
          <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Texture, craft & identity.
          </h2>
        </div>
        <p className="max-w-md text-sm" style={{ color: 'var(--ink-muted)' }}>
          Expand each sculptural swatch strip to explore the design philosophy behind every KOVA vertical.
        </p>
      </div>

      {/* Desktop & Tablet Horizontal Expanding Accordion / Mobile Stacked */}
      <div className="flex flex-col gap-3 lg:h-[460px] lg:flex-row">
        {SWATCH_ITEMS.map((item) => {
          const isActive = activeId === item.id;
          return (
            <motion.div
              key={item.id}
              layout
              onClick={() => setActiveId(item.id)}
              transition={{ type: 'spring', stiffness: 260, damping: 28 }}
              className={`group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border p-5 text-white shadow-sm sm:p-6 ${
                isActive ? 'min-h-[300px] lg:flex-[3.4]' : 'min-h-[76px] lg:flex-[0.75]'
              }`}
              style={{
                borderColor: 'rgba(255, 255, 255, 0.22)',
              }}
            >
              {/* Layered Texture Image */}
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                onError={(e) => {
                  const fallback =
                    item.id === 'sw-materials'
                      ? assetUrl('images/editorial-drop.jpg')
                      : CATEGORY_MAP[item.category].heroImage;
                  if (e.currentTarget.src !== fallback) {
                    e.currentTarget.src = fallback;
                  }
                }}
                className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0" style={{ background: item.bgGradient }} />

              {/* Top Strip Row */}
              <div className="relative z-10 flex items-center justify-between gap-3">
                <span className="font-mono-label text-xs font-bold tracking-widest text-white/80">
                  {item.index}
                </span>
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/60 bg-white/10 backdrop-blur-md transition-transform duration-300 ${
                    isActive ? 'rotate-45' : 'group-hover:rotate-90'
                  }`}
                >
                  <Plus className="h-4 w-4 text-white" />
                </span>
              </div>

              {/* Collapsed Vertical Label (desktop only) */}
              {!isActive && (
                <div className="relative z-10 mt-auto lg:flex lg:items-end lg:justify-center lg:pb-2">
                  <span className="font-display text-lg font-bold tracking-tight lg:-rotate-90 lg:origin-bottom lg:whitespace-nowrap">
                    {item.title}
                  </span>
                </div>
              )}

              {/* Expanded Content */}
              {isActive && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.08 }}
                  className="relative z-10 mt-auto max-w-md pt-10"
                >
                  <div className="mb-3 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono-label rounded-full border border-white/55 bg-white/12 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider backdrop-blur-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/85">{item.description}</p>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectCategory(item.category);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-zinc-950 transition-transform hover:scale-105 active:scale-95"
                  >
                    Enter {item.title}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
