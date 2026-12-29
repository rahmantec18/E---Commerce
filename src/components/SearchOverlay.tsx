import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ArrowUpRight, Sparkles } from 'lucide-react';
import type { Product } from '../types';
import { TRENDING_SEARCHES } from '../data/products';
import { CATEGORY_MAP } from '../data/categories';

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

export const SearchOverlay: React.FC<SearchOverlayProps> = ({
  open,
  onClose,
  products,
  onSelectProduct,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClose = () => {
    setQuery('');
    onClose();
  };

  useEffect(() => {
    if (open) {
      const t = setTimeout(() => inputRef.current?.focus(), 80);
      return () => clearTimeout(t);
    }
  }, [open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        setQuery('');
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.filter((p) => p.isTrending).slice(0, 6);
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tag.toLowerCase().includes(q) ||
        p.attributes.some((a) => a.toLowerCase().includes(q))
    );
  }, [query, products]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-16 sm:pt-24">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-black/55 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: -18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -14, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl border shadow-2xl"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border)',
              color: 'var(--ink)',
            }}
          >
            {/* Input Row */}
            <div className="flex items-center gap-3 border-b px-5 py-4" style={{ borderColor: 'var(--border)' }}>
              <Search className="h-5 w-5 shrink-0 opacity-60" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search streetwear, headphones, serum, lamps..."
                className="w-full bg-transparent text-base outline-none placeholder:opacity-50"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="text-xs font-medium opacity-60 hover:opacity-100"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close search"
                className="flex h-8 w-8 items-center justify-center rounded-full transition-colors hover:opacity-80"
                style={{ backgroundColor: 'var(--surface-alt)' }}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Trending Pills */}
            <div className="border-b px-5 py-3.5" style={{ borderColor: 'var(--border)' }}>
              <div className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em]" style={{ color: 'var(--ink-muted)' }}>
                <Sparkles className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                Trending Right Now
              </div>
              <div className="flex flex-wrap gap-2">
                {TRENDING_SEARCHES.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="rounded-full border px-3 py-1 text-xs font-medium transition-all hover:opacity-85"
                    style={{
                      borderColor: 'var(--border)',
                      backgroundColor: query === term ? 'var(--ink)' : 'var(--bg)',
                      color: query === term ? 'var(--bg)' : 'var(--ink)',
                    }}
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>

            {/* Results */}
            <div className="max-h-[55vh] overflow-y-auto p-3">
              <div className="px-2 pb-2 text-[11px] font-medium uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                {query ? `${results.length} matching item${results.length === 1 ? '' : 's'}` : 'Trending Picks'}
              </div>

              {results.length === 0 ? (
                <div className="py-12 text-center text-sm" style={{ color: 'var(--ink-muted)' }}>
                  No products found for “{query}”. Try searching for headphones, hoodie, or lamp.
                </div>
              ) : (
                <div className="grid gap-1.5 sm:grid-cols-2">
                  {results.map((product) => (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => {
                        onSelectProduct(product);
                        handleClose();
                      }}
                      className="group flex items-center gap-3 rounded-xl p-2 text-left transition-colors"
                      style={{ backgroundColor: 'transparent' }}
                      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--surface-alt)')}
                      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-14 w-12 shrink-0 rounded-lg object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="truncate text-sm font-semibold">{product.name}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-0 transition-opacity group-hover:opacity-70" />
                        </div>
                        <p className="truncate text-xs" style={{ color: 'var(--ink-muted)' }}>
                          {CATEGORY_MAP[product.category].shortName} · ${product.price}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
