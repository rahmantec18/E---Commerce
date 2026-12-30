import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, ArrowUpRight } from 'lucide-react';
import { LOOKBOOK_HOTSPOTS } from '../data/products';
import { assetUrl } from '../utils/assetUrl';
import type { Product } from '../types';

interface EditorialLookbookProps {
  products: Product[];
  onOpenProduct: (product: Product) => void;
}

export const EditorialLookbook: React.FC<EditorialLookbookProps> = ({ products, onOpenProduct }) => {
  const [activeHotspot, setActiveHotspot] = useState(LOOKBOOK_HOTSPOTS[0].id);

  const selectedSpot = LOOKBOOK_HOTSPOTS.find((h) => h.id === activeHotspot) || LOOKBOOK_HOTSPOTS[0];
  const selectedProduct = products.find((p) => p.id === selectedSpot.productId);

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10 lg:py-24">
      <div
        className="overflow-hidden rounded-3xl border shadow-sm"
        style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
      >
        <div className="grid items-stretch lg:grid-cols-12">
          {/* Left Shoppable Flat-Lay Canvas */}
          <div className="relative aspect-[16/11] w-full overflow-hidden lg:col-span-8 lg:aspect-auto lg:min-h-[500px]">
            <img
              src={assetUrl('images/editorial-drop.jpg')}
              alt="KOVA Season 04 Shoppable Editorial Flatlay"
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-black/18" />

            {/* Interactive Hotspots */}
            {LOOKBOOK_HOTSPOTS.map((spot) => {
              const isSelected = spot.id === activeHotspot;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setActiveHotspot(spot.id)}
                  style={{ left: spot.left, top: spot.top }}
                  className="group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none"
                  aria-label={`Inspect ${spot.label}`}
                >
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-full border-2 border-white shadow-lg transition-transform duration-300 ${
                      isSelected ? 'scale-115 bg-[#FF4D2A] text-white' : 'bg-black/65 text-white hover:scale-110'
                    }`}
                  >
                    <Plus className={`h-4 w-4 transition-transform ${isSelected ? 'rotate-45' : ''}`} />
                  </span>
                  {isSelected && (
                    <motion.span
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="pointer-events-none absolute left-1/2 top-11 hidden -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-3 py-1 text-[11px] font-bold text-zinc-900 shadow-lg sm:block"
                    >
                      {spot.label} · {spot.price}
                    </motion.span>
                  )}
                </button>
              );
            })}

            <div className="absolute left-5 top-5 rounded-full bg-black/60 px-3.5 py-1.5 font-mono-label text-[10px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md">
              Interactive Lookbook · Tap Hotspots
            </div>
          </div>

          {/* Right Active Hotspot Panel */}
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-4 lg:p-10">
            <div>
              <span className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.18em]" style={{ color: 'var(--accent)' }}>
                Shop the Frame
              </span>
              <h2 className="font-display mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
                Built to mix across every category.
              </h2>
              <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                Streetwear silhouettes paired with precision aluminum audio, botanical daily essentials, and kiln-fired
                home objects.
              </p>

              {/* Active Product Spotlight */}
              {selectedProduct && (
                <motion.div
                  key={selectedProduct.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="mt-7 rounded-2xl border p-4"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)' }}
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={selectedProduct.image}
                      alt={selectedProduct.name}
                      className="h-20 w-16 shrink-0 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="font-mono-label text-[10px] uppercase tracking-wider opacity-60">
                        {selectedProduct.releaseCode}
                      </div>
                      <div className="truncate text-sm font-bold">{selectedProduct.name}</div>
                      <div className="mt-0.5 truncate text-xs" style={{ color: 'var(--ink-muted)' }}>
                        {selectedProduct.subtitle}
                      </div>
                      <div className="font-mono-label mt-1.5 text-sm font-bold">${selectedProduct.price}</div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenProduct(selectedProduct)}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-full py-2.5 text-xs font-bold transition-all hover:opacity-90 active:scale-[0.98]"
                    style={{ backgroundColor: 'var(--ink)', color: 'var(--bg)' }}
                  >
                    Inspect Product
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </motion.div>
              )}
            </div>

            {/* Hotspot Switcher Pills */}
            <div className="mt-6 flex flex-wrap gap-2 border-t pt-5" style={{ borderColor: 'var(--border)' }}>
              {LOOKBOOK_HOTSPOTS.map((spot) => (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setActiveHotspot(spot.id)}
                  className="rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-all"
                  style={{
                    borderColor: activeHotspot === spot.id ? 'var(--ink)' : 'var(--border)',
                    backgroundColor: activeHotspot === spot.id ? 'var(--ink)' : 'transparent',
                    color: activeHotspot === spot.id ? 'var(--bg)' : 'var(--ink-muted)',
                  }}
                >
                  {spot.label.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
