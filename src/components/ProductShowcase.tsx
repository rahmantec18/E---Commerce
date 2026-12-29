import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpDown, SlidersHorizontal } from 'lucide-react';
import type { CategoryId, Product, SortOption } from '../types';
import { CATEGORY_MAP } from '../data/categories';
import { ProductCard } from './ProductCard';

interface ProductShowcaseProps {
  id?: string;
  activeCategory: CategoryId;
  products: Product[];
  wishlistIds: string[];
  onToggleWishlist: (id: string) => void;
  onQuickAdd: (product: Product, variantIndex: number) => void;
  onOpenQuickView: (product: Product) => void;
}

export const ProductShowcase: React.FC<ProductShowcaseProps> = ({
  id,
  activeCategory,
  products,
  wishlistIds,
  onToggleWishlist,
  onQuickAdd,
  onOpenQuickView,
}) => {
  const [selectedChip, setSelectedChip] = useState('All');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const filterChips = useMemo(() => {
    if (activeCategory === 'all') {
      return ['All', 'Trending', 'New Arrivals', 'Streetwear', 'Tech & EDC', 'Wellness', 'Living'];
    }
    return CATEGORY_MAP[activeCategory].filterChips;
  }, [activeCategory]);

  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (activeCategory !== 'all') {
      list = list.filter((p) => p.category === activeCategory);
      if (selectedChip !== 'All') {
        list = list.filter((p) => p.tag === selectedChip);
      }
    } else if (selectedChip !== 'All') {
      if (selectedChip === 'Trending') list = list.filter((p) => p.isTrending);
      else if (selectedChip === 'New Arrivals') list = list.filter((p) => p.isNew);
      else if (selectedChip === 'Streetwear') list = list.filter((p) => p.category === 'streetwear');
      else if (selectedChip === 'Tech & EDC') list = list.filter((p) => p.category === 'tech');
      else if (selectedChip === 'Wellness') list = list.filter((p) => p.category === 'wellness');
      else if (selectedChip === 'Living') list = list.filter((p) => p.category === 'living');
    }

    switch (sortBy) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        list.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        list.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)));
        break;
      default:
        list.sort((a, b) => Number(Boolean(b.isTrending)) - Number(Boolean(a.isTrending)));
    }

    return list;
  }, [products, activeCategory, selectedChip, sortBy]);

  const heading =
    activeCategory === 'all' ? 'Trending Across All Worlds' : `Curated ${CATEGORY_MAP[activeCategory].name}`;

  const subheading =
    activeCategory === 'all'
      ? 'Small-batch essentials, hardware icons, and clean rituals built for daily rotation.'
      : CATEGORY_MAP[activeCategory].tagline;

  return (
    <section id={id} className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
      {/* Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <span
            className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.2em]"
            style={{ color: 'var(--accent)' }}
          >
            {activeCategory === 'all' ? 'Season 04 Index' : CATEGORY_MAP[activeCategory].badgeText}
          </span>
          <h2
            className={`mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl ${
              activeCategory === 'wellness' ? 'font-serif-editorial text-4xl font-normal italic sm:text-5xl' : 'font-display'
            }`}
          >
            {heading}
          </h2>
          <p className="mt-2 max-w-xl text-sm" style={{ color: 'var(--ink-muted)' }}>
            {subheading}
          </p>
        </div>

        <div className="flex items-center gap-3 self-start md:self-auto">
          <span className="font-mono-label text-xs" style={{ color: 'var(--ink-muted)' }}>
            {filteredProducts.length} item{filteredProducts.length === 1 ? '' : 's'}
          </span>
          <div
            className="relative flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
          >
            <ArrowUpDown className="h-3.5 w-3.5 opacity-60" />
            <label htmlFor="sort-select" className="sr-only">
              Sort products
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="cursor-pointer bg-transparent pr-1 outline-none"
              style={{ color: 'var(--ink)' }}
            >
              <option value="featured" style={{ color: '#111' }}>Featured</option>
              <option value="newest" style={{ color: '#111' }}>Newest</option>
              <option value="price-asc" style={{ color: '#111' }}>Price: Low to High</option>
              <option value="price-desc" style={{ color: '#111' }}>Price: High to Low</option>
              <option value="rating" style={{ color: '#111' }}>Top Rated</option>
            </select>
          </div>
        </div>
      </div>

      {/* Filter Chips Bar */}
      <div className="mb-8 flex items-center gap-2 overflow-x-auto pb-2">
        <SlidersHorizontal className="mr-1 h-4 w-4 shrink-0 opacity-50" />
        {filterChips.map((chip) => {
          const isActive = selectedChip === chip;
          return (
            <button
              key={chip}
              type="button"
              onClick={() => setSelectedChip(chip)}
              className="relative shrink-0 px-4 py-2 text-xs font-semibold transition-all active:scale-95"
              style={{
                color: isActive ? 'var(--bg)' : 'var(--ink)',
                borderRadius: activeCategory === 'streetwear' ? '4px' : '9999px',
                border: `1px solid ${isActive ? 'var(--ink)' : 'var(--border)'}`,
                backgroundColor: isActive ? 'var(--ink)' : 'var(--surface)',
              }}
            >
              {chip}
            </button>
          );
        })}
      </div>

      {/* Animated Product Grid */}
      <motion.div layout className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={wishlistIds.includes(product.id)}
              onToggleWishlist={onToggleWishlist}
              onQuickAdd={onQuickAdd}
              onOpenQuickView={onOpenQuickView}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      {filteredProducts.length === 0 && (
        <div
          className="mt-8 rounded-2xl border p-12 text-center"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
        >
          <p className="text-sm font-medium" style={{ color: 'var(--ink-muted)' }}>
            No products match this filter yet.
          </p>
          <button
            type="button"
            onClick={() => setSelectedChip('All')}
            className="mt-4 rounded-full px-5 py-2 text-xs font-bold"
            style={{ backgroundColor: 'var(--ink)', color: 'var(--bg)' }}
          >
            Reset Filter
          </button>
        </div>
      )}
    </section>
  );
};
