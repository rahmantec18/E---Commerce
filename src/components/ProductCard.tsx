import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Plus, Star, Eye } from 'lucide-react';
import type { Product } from '../types';
import { CATEGORY_MAP } from '../data/categories';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onQuickAdd: (product: Product, variantIndex: number) => void;
  onOpenQuickView: (product: Product) => void;
  themeContext?: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isWishlisted,
  onToggleWishlist,
  onQuickAdd,
  onOpenQuickView,
}) => {
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const catMeta = CATEGORY_MAP[product.category];
  const discount = product.compareAtPrice
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
    : 0;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col overflow-hidden border transition-all duration-300 hover:shadow-xl"
      style={{
        backgroundColor: 'var(--surface)',
        borderColor: 'var(--border)',
        borderRadius: 'var(--card-radius)',
      }}
    >
      {/* Image Stage */}
      <div
        className="relative aspect-[3/3.6] cursor-pointer overflow-hidden"
        style={{ backgroundColor: 'var(--surface-alt)' }}
        onClick={() => onOpenQuickView(product)}
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Top Badges Row */}
        <div className="pointer-events-none absolute left-3 right-3 top-3 flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {product.badge && (
              <span
                className="font-mono-label px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider shadow-xs"
                style={{
                  backgroundColor: 'var(--badge-bg)',
                  color: 'var(--badge-ink)',
                  borderRadius: product.category === 'streetwear' ? '2px' : '9999px',
                }}
              >
                {product.badge}
              </span>
            )}
            {discount > 0 && (
              <span
                className="font-mono-label px-2 py-1 text-[10px] font-bold"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-ink)',
                  borderRadius: product.category === 'streetwear' ? '2px' : '9999px',
                }}
              >
                -{discount}%
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleWishlist(product.id);
            }}
            aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            className="pointer-events-auto flex h-9 w-9 items-center justify-center rounded-full border bg-white/90 text-zinc-900 backdrop-blur-md transition-transform hover:scale-110 active:scale-95"
            style={{ borderColor: 'rgba(0,0,0,0.08)' }}
          >
            <Heart
              className={`h-4 w-4 transition-colors ${isWishlisted ? 'fill-[#FF4D2A] text-[#FF4D2A]' : ''}`}
            />
          </button>
        </div>

        {/* Hover Quick-Action Bar */}
        <div className="absolute inset-x-3 bottom-3 flex items-center gap-2 opacity-100 transition-all duration-300 sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onQuickAdd(product, selectedVariantIdx);
            }}
            className="flex flex-1 items-center justify-center gap-1.5 py-2.5 text-xs font-bold shadow-lg backdrop-blur-md transition-transform active:scale-95"
            style={{
              backgroundColor: 'var(--ink)',
              color: 'var(--bg)',
              borderRadius: 'var(--btn-radius)',
            }}
          >
            <Plus className="h-3.5 w-3.5" />
            Quick Add · ${product.price}
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenQuickView(product);
            }}
            aria-label="Quick view"
            className="flex h-9 w-9 shrink-0 items-center justify-center border bg-white/90 text-zinc-900 shadow-lg backdrop-blur-md transition-transform hover:scale-105"
            style={{ borderRadius: 'var(--btn-radius)', borderColor: 'rgba(0,0,0,0.08)' }}
          >
            <Eye className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Content Details */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <span
            className="font-mono-label text-[10px] font-semibold uppercase tracking-[0.14em]"
            style={{ color: 'var(--ink-muted)' }}
          >
            {catMeta.shortName} · {product.tag}
          </span>
          <span className="flex items-center gap-1 text-[11px] font-semibold">
            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onOpenQuickView(product)}
          className="mt-2 text-left focus:outline-none"
        >
          <h3
            className={`text-base font-bold leading-snug transition-opacity group-hover:opacity-75 sm:text-[17px] ${
              product.category === 'wellness'
                ? 'font-serif-editorial text-2xl font-normal leading-tight'
                : product.category === 'streetwear'
                  ? 'font-display tracking-tight'
                  : product.category === 'tech'
                    ? 'font-tech'
                    : ''
            }`}
          >
            {product.name}
          </h3>
          <p className="mt-0.5 text-xs" style={{ color: 'var(--ink-muted)' }}>
            {product.subtitle}
          </p>
        </button>

        {/* Micro Attribute Chips */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {product.attributes.slice(0, 2).map((attr) => (
            <span
              key={attr}
              className="rounded px-2 py-0.5 text-[10px] font-medium"
              style={{ backgroundColor: 'var(--surface-alt)', color: 'var(--ink-muted)' }}
            >
              {attr}
            </span>
          ))}
        </div>

        {/* Bottom Row: Swatches & Price */}
        <div className="mt-auto flex items-center justify-between gap-3 border-t pt-4" style={{ borderColor: 'var(--border)', marginTop: '1rem' }}>
          <div className="flex items-center gap-1.5">
            {product.variants.map((variant, idx) => (
              <button
                key={variant.name}
                type="button"
                title={variant.name}
                onClick={() => setSelectedVariantIdx(idx)}
                className={`h-4 w-4 rounded-full border transition-transform ${
                  selectedVariantIdx === idx ? 'scale-110 ring-2 ring-offset-1' : 'opacity-80 hover:opacity-100'
                }`}
                style={{
                  backgroundColor: variant.hex,
                  borderColor: 'rgba(128,128,128,0.35)',
                  ['--tw-ring-color' as string]: 'var(--ink)',
                  ['--tw-ring-offset-color' as string]: 'var(--surface)',
                }}
              />
            ))}
          </div>

          <div className="flex items-baseline gap-1.5">
            {product.compareAtPrice && (
              <span className="text-xs line-through opacity-45">${product.compareAtPrice}</span>
            )}
            <span className="font-mono-label text-sm font-bold sm:text-base">${product.price}</span>
          </div>
        </div>
      </div>
    </motion.article>
  );
};
