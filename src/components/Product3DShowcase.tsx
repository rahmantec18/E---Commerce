import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Interactive3DViewer } from './framer/Interactive3DViewer';
import { MagneticGlowButton } from './framer/MagneticGlowButton';
import type { CoreCategoryId, Product } from '../types';

interface Product3DShowcaseProps {
  products: Product[];
  onOpenProduct: (product: Product) => void;
}

const DEMO_SLOTS: { category: CoreCategoryId; label: string; productId: string }[] = [
  { category: 'tech', label: 'Headphones', productId: 'tech-hp-01' },
  { category: 'wellness', label: 'Serum Vessel', productId: 'well-sr-01' },
  { category: 'living', label: 'Brass Lamp', productId: 'liv-lm-01' },
  { category: 'streetwear', label: 'Modular Sling', productId: 'sw-sling-03' },
];

export const Product3DShowcase: React.FC<Product3DShowcaseProps> = ({ products, onOpenProduct }) => {
  const [activeSlotIdx, setActiveSlotIdx] = useState(0);
  const slot = DEMO_SLOTS[activeSlotIdx];
  const activeProduct = products.find((p) => p.id === slot.productId) || products[0];
  const [variantIdx, setVariantIdx] = useState(0);

  const selectedVariant = activeProduct.variants[variantIdx] || activeProduct.variants[0];

  const handleSlotChange = (idx: number) => {
    setActiveSlotIdx(idx);
    setVariantIdx(0);
  };

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10 lg:py-22">
      <div
        className="overflow-hidden rounded-3xl border shadow-sm"
        style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
      >
        <div className="grid items-stretch lg:grid-cols-12">
          {/* Left Interactive 3D Stage */}
          <div className="relative h-[380px] sm:h-[460px] lg:col-span-7 lg:h-[520px]">
            <Interactive3DViewer
              category={slot.category}
              colorHex={selectedVariant.hex}
              productName={activeProduct.name}
            />
          </div>

          {/* Right Controls & Metadata */}
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-10">
            <div>
              <span
                className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.2em]"
                style={{ color: 'var(--accent)' }}
              >
                Interactive 3D Viewer
              </span>
              <h2 className="font-display mt-2 text-2xl font-extrabold tracking-tight sm:text-4xl">
                Inspect every angle before you add.
              </h2>
              <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                Switch between flagship product forms, tint finishes live with color swatches, drag to orbit 360°, and
                scroll to zoom.
              </p>

              {/* Category Object Selector */}
              <div className="mt-6 flex flex-wrap gap-2">
                {DEMO_SLOTS.map((item, idx) => {
                  const active = idx === activeSlotIdx;
                  return (
                    <button
                      key={item.category}
                      type="button"
                      onClick={() => handleSlotChange(idx)}
                      className="rounded-full border px-4 py-2 text-xs font-bold transition-all active:scale-95"
                      style={{
                        borderColor: active ? 'var(--ink)' : 'var(--border)',
                        backgroundColor: active ? 'var(--ink)' : 'var(--bg)',
                        color: active ? 'var(--bg)' : 'var(--ink)',
                      }}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              {/* Active Finish Swatches */}
              <motion.div
                key={activeProduct.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 rounded-2xl border p-4"
                style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)' }}
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="text-sm font-bold">{activeProduct.name}</div>
                    <div className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                      {selectedVariant.name} · ${activeProduct.price}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {activeProduct.variants.map((v, i) => (
                      <button
                        key={v.name}
                        type="button"
                        title={v.name}
                        onClick={() => setVariantIdx(i)}
                        className={`h-6 w-6 rounded-full border transition-transform ${
                          variantIdx === i ? 'scale-110 ring-2 ring-offset-2' : 'opacity-80 hover:opacity-100'
                        }`}
                        style={{
                          backgroundColor: v.hex,
                          borderColor: 'rgba(120,120,120,0.35)',
                          ['--tw-ring-color' as string]: 'var(--ink)',
                          ['--tw-ring-offset-color' as string]: 'var(--bg)',
                        }}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="mt-8">
              <MagneticGlowButton
                text={`Open ${activeProduct.name}`}
                onClick={() => onOpenProduct(activeProduct)}
                animationStyle="spotlight"
                glowColor="#FF4D2A"
                outerGlowColor="rgba(255, 77, 42, 0.25)"
                innerColor="#111110"
                textColor="#FFFFFF"
                icon={<ArrowRight className="h-4 w-4" />}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
