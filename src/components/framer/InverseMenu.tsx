import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, Search, ShoppingBag, Heart } from 'lucide-react';
import { CATEGORY_LIST } from '../../data/categories';
import { assetUrl } from '../../utils/assetUrl';
import type { CategoryId } from '../../types';

interface InverseMenuProps {
  open: boolean;
  activeCategory: CategoryId;
  onClose: () => void;
  onSelectCategory: (id: CategoryId) => void;
  onOpenSearch: () => void;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
}

const MENU_ITEMS = [
  {
    id: 'all' as CategoryId,
    index: '00',
    title: 'Flagship',
    subtitle: 'Curated index across all worlds',
    image: assetUrl('images/editorial-drop.jpg'),
  },
  ...CATEGORY_LIST.map((c, idx) => ({
    id: c.id as CategoryId,
    index: `0${idx + 1}`,
    title: c.shortName,
    subtitle: c.aestheticLabel,
    image: c.heroImage,
  })),
];

export const InverseMenu: React.FC<InverseMenuProps> = ({
  open,
  activeCategory,
  onClose,
  onSelectCategory,
  onOpenSearch,
  onOpenCart,
  onOpenWishlist,
}) => {
  const [hoveredIdx, setHoveredIdx] = useState(0);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const previewItem = MENU_ITEMS[hoveredIdx] || MENU_ITEMS[0];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ clipPath: 'circle(0% at calc(100% - 48px) 36px)' }}
          animate={{ clipPath: 'circle(150% at calc(100% - 48px) 36px)' }}
          exit={{ clipPath: 'circle(0% at calc(100% - 48px) 36px)' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col overflow-y-auto"
          style={{
            backgroundColor: 'var(--ink)',
            color: 'var(--bg)',
          }}
        >
          {/* Top Bar */}
          <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-4 py-5 sm:px-6 lg:px-10">
            <div className="flex items-center gap-3">
              <span
                className="flex h-8 w-8 items-center justify-center rounded-lg text-xs font-extrabold"
                style={{ backgroundColor: 'var(--bg)', color: 'var(--ink)' }}
              >
                KV
              </span>
              <span className="font-display text-lg font-extrabold tracking-[0.16em]">INVERSE MENU</span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close inverse menu"
              className="flex h-11 w-11 items-center justify-center rounded-full border transition-transform hover:rotate-90"
              style={{ borderColor: 'color-mix(in srgb, var(--bg) 25%, transparent)' }}
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Center Split: Oversized Nav Links + Live Preview Image */}
          <div className="mx-auto grid w-full max-w-[1440px] flex-1 items-center gap-10 px-4 py-8 sm:px-6 lg:grid-cols-12 lg:px-10">
            <nav className="space-y-1 lg:col-span-7">
              {MENU_ITEMS.map((item, idx) => {
                const isActive = activeCategory === item.id;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + idx * 0.055, duration: 0.4 }}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onClick={() => {
                      onSelectCategory(item.id);
                      onClose();
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="group flex w-full items-baseline justify-between border-b py-4 text-left transition-all sm:py-5"
                    style={{ borderColor: 'color-mix(in srgb, var(--bg) 16%, transparent)' }}
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span className="font-mono-label text-xs opacity-50">{item.index}</span>
                      <span
                        className="font-display text-4xl font-extrabold tracking-tight transition-transform duration-300 group-hover:translate-x-3 sm:text-6xl lg:text-7xl"
                        style={{ color: isActive ? 'var(--accent)' : 'var(--bg)' }}
                      >
                        {item.title}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="hidden text-xs opacity-60 sm:inline">{item.subtitle}</span>
                      <ArrowUpRight className="h-5 w-5 opacity-55 transition-transform group-hover:rotate-12 group-hover:opacity-100" />
                    </div>
                  </motion.button>
                );
              })}
            </nav>

            {/* Right Live Hover Image Frame */}
            <div className="hidden lg:col-span-5 lg:block">
              <div className="relative aspect-[4/4.6] overflow-hidden rounded-3xl border" style={{ borderColor: 'color-mix(in srgb, var(--bg) 20%, transparent)' }}>
                <AnimatePresence mode="wait">
                  <motion.img
                    key={previewItem.id}
                    src={previewItem.image}
                    alt={previewItem.title}
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <span className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-white/75">
                    {previewItem.subtitle}
                  </span>
                  <div className="font-display mt-1 text-3xl font-extrabold">{previewItem.title}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Utility Bar */}
          <div
            className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-4 border-t px-4 py-6 text-xs sm:px-6 lg:px-10"
            style={{ borderColor: 'color-mix(in srgb, var(--bg) 16%, transparent)' }}
          >
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenSearch();
                }}
                className="inline-flex items-center gap-2 opacity-80 transition-opacity hover:opacity-100"
              >
                <Search className="h-4 w-4" /> Search
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenWishlist();
                }}
                className="inline-flex items-center gap-2 opacity-80 transition-opacity hover:opacity-100"
              >
                <Heart className="h-4 w-4" /> Wishlist
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenCart();
                }}
                className="inline-flex items-center gap-2 opacity-80 transition-opacity hover:opacity-100"
              >
                <ShoppingBag className="h-4 w-4" /> Shopping Bag
              </button>
            </div>

            <div className="font-mono-label opacity-65">Copenhagen · Tokyo · New York · Promo: KOVA10</div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
