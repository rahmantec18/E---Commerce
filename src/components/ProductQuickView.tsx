import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, Heart, Check, ShoppingBag, Truck, ShieldCheck, Minus, Plus, Rotate3d, Image as ImageIcon } from 'lucide-react';
import type { Product } from '../types';
import { CATEGORY_MAP } from '../data/categories';
import { Interactive3DViewer } from './framer/Interactive3DViewer';

interface ProductQuickViewProps {
  product: Product | null;
  isWishlisted: boolean;
  onClose: () => void;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product, variantIndex: number, size: string | undefined, qty: number) => void;
}

export const ProductQuickView: React.FC<ProductQuickViewProps> = ({
  product,
  isWishlisted,
  onClose,
  onToggleWishlist,
  onAddToCart,
}) => {
  const [prevProductId, setPrevProductId] = useState<string | null>(null);
  const [variantIdx, setVariantIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | undefined>(undefined);
  const [quantity, setQuantity] = useState(1);
  const [viewMode, setViewMode] = useState<'photo' | '3d'>('photo');

  if (product && product.id !== prevProductId) {
    setPrevProductId(product.id);
    setVariantIdx(0);
    setSelectedSize(product.sizes ? product.sizes[Math.min(2, product.sizes.length - 1)] : undefined);
    setQuantity(1);
    setViewMode('photo');
  } else if (!product && prevProductId !== null) {
    setPrevProductId(null);
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && product) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ type: 'spring', stiffness: 340, damping: 30 }}
            className="relative z-10 grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-3xl border shadow-2xl md:grid-cols-12 md:overflow-hidden"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border)',
              color: 'var(--ink)',
            }}
          >
            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close quick view"
              className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border bg-white/90 text-zinc-900 shadow-sm backdrop-blur-md transition-transform hover:scale-105"
              style={{ borderColor: 'rgba(0,0,0,0.08)' }}
            >
              <X className="h-4 w-4" />
            </button>

            {/* Left Product Image / Interactive 3D Stage */}
            <div className="relative aspect-[4/4.2] md:col-span-6 md:aspect-auto md:min-h-[480px]" style={{ backgroundColor: 'var(--surface-alt)' }}>
              {viewMode === '3d' ? (
                <Interactive3DViewer
                  category={product.category}
                  colorHex={product.variants[variantIdx]?.hex || '#444444'}
                  productName={product.name}
                />
              ) : (
                <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
              )}

              {product.badge && viewMode === 'photo' && (
                <span
                  className="font-mono-label absolute left-4 top-4 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider"
                  style={{ backgroundColor: 'var(--badge-bg)', color: 'var(--badge-ink)' }}
                >
                  {product.badge}
                </span>
              )}

              {/* Photo / 3D Mode Switcher */}
              <div className="absolute bottom-4 left-4 z-10 flex items-center gap-1 rounded-full border border-white/25 bg-black/70 p-1 text-[11px] font-bold text-white backdrop-blur-md">
                <button
                  type="button"
                  onClick={() => setViewMode('photo')}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 transition-colors ${
                    viewMode === 'photo' ? 'bg-white text-zinc-950' : 'text-white/80 hover:text-white'
                  }`}
                >
                  <ImageIcon className="h-3.5 w-3.5" />
                  Photo
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('3d')}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 transition-colors ${
                    viewMode === '3d' ? 'bg-[#FF4D2A] text-white' : 'text-white/80 hover:text-white'
                  }`}
                >
                  <Rotate3d className="h-3.5 w-3.5" />
                  3D Preview
                </button>
              </div>
            </div>

            {/* Right Details Column */}
            <div className="flex flex-col p-6 sm:p-8 md:col-span-6 md:max-h-[90vh] md:overflow-y-auto">
              <div className="flex items-center justify-between gap-2 pr-8">
                <span
                  className="font-mono-label text-[10px] font-semibold uppercase tracking-[0.18em]"
                  style={{ color: 'var(--accent)' }}
                >
                  {CATEGORY_MAP[product.category].name} · {product.releaseCode}
                </span>
              </div>

              <h2
                className={`mt-2 text-2xl font-extrabold sm:text-3xl ${
                  product.category === 'wellness' ? 'font-serif-editorial text-4xl font-normal' : 'font-display'
                }`}
              >
                {product.name}
              </h2>
              <p className="mt-1 text-sm" style={{ color: 'var(--ink-muted)' }}>
                {product.subtitle}
              </p>

              {/* Price & Rating */}
              <div className="mt-4 flex items-center justify-between border-b pb-4" style={{ borderColor: 'var(--border)' }}>
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono-label text-2xl font-bold">${product.price}</span>
                  {product.compareAtPrice && (
                    <span className="text-sm line-through opacity-45">${product.compareAtPrice}</span>
                  )}
                </div>
                <div className="flex items-center gap-1.5 text-xs font-semibold">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  <span>{product.rating.toFixed(1)}</span>
                  <span className="opacity-55">({product.reviewCount} reviews)</span>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                {product.description}
              </p>

              {/* Variant Selector */}
              <div className="mt-5">
                <div className="mb-2 flex items-center justify-between text-xs">
                  <span className="font-semibold">Finish / Edition</span>
                  <span style={{ color: 'var(--ink-muted)' }}>{product.variants[variantIdx]?.name}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((variant, idx) => (
                    <button
                      key={variant.name}
                      type="button"
                      onClick={() => setVariantIdx(idx)}
                      className="flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-all"
                      style={{
                        borderColor: variantIdx === idx ? 'var(--ink)' : 'var(--border)',
                        backgroundColor: variantIdx === idx ? 'var(--surface-alt)' : 'transparent',
                      }}
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-black/15"
                        style={{ backgroundColor: variant.hex }}
                      />
                      <span>{variant.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selector (if applicable) */}
              {product.sizes && product.sizes.length > 0 && (
                <div className="mt-5">
                  <div className="mb-2 text-xs font-semibold">Size</div>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((size) => {
                      const active = selectedSize === size;
                      return (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setSelectedSize(size)}
                          className="min-w-[3rem] rounded-lg border px-3 py-2 text-xs font-bold transition-all"
                          style={{
                            borderColor: active ? 'var(--ink)' : 'var(--border)',
                            backgroundColor: active ? 'var(--ink)' : 'transparent',
                            color: active ? 'var(--bg)' : 'var(--ink)',
                          }}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Quantity + Add to Bag Row */}
              <div className="mt-6 flex items-center gap-3">
                <div
                  className="flex h-12 items-center rounded-full border px-2"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)' }}
                >
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="flex h-8 w-8 items-center justify-center rounded-full hover:opacity-70"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="font-mono-label w-7 text-center text-sm font-bold">{quantity}</span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="flex h-8 w-8 items-center justify-center rounded-full hover:opacity-70"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onAddToCart(product, variantIdx, selectedSize, quantity);
                    onClose();
                  }}
                  className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full text-sm font-bold shadow-md transition-transform hover:opacity-90 active:scale-[0.98]"
                  style={{ backgroundColor: 'var(--ink)', color: 'var(--bg)' }}
                >
                  <ShoppingBag className="h-4 w-4" />
                  Add to Bag · ${(product.price * quantity).toLocaleString()}
                </button>

                <button
                  type="button"
                  onClick={() => onToggleWishlist(product.id)}
                  aria-label="Toggle wishlist"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border transition-transform hover:scale-105"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <Heart
                    className={`h-4 w-4 ${isWishlisted ? 'fill-[#FF4D2A] text-[#FF4D2A]' : ''}`}
                  />
                </button>
              </div>

              {/* Category-Specific Specs Table */}
              <div className="mt-6 rounded-2xl border p-4" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)' }}>
                <div className="mb-2.5 flex items-center justify-between">
                  <span className="font-mono-label text-[10px] font-bold uppercase tracking-[0.16em]" style={{ color: 'var(--ink-muted)' }}>
                    {CATEGORY_MAP[product.category].specHeading}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-600">
                    <Check className="h-3 w-3" /> In Stock
                  </span>
                </div>
                <dl className="divide-y text-xs" style={{ borderColor: 'var(--border)' }}>
                  {product.specs.map((spec) => (
                    <div key={spec.label} className="flex items-center justify-between py-2" style={{ borderColor: 'var(--border)' }}>
                      <dt style={{ color: 'var(--ink-muted)' }}>{spec.label}</dt>
                      <dd className="font-semibold text-right">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="mt-4 flex items-center gap-5 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                <span className="flex items-center gap-1.5">
                  <Truck className="h-3.5 w-3.5" /> Free shipping $150+
                </span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5" /> 30-day returns
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
