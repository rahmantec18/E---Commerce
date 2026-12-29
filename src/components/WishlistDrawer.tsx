import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import type { Product } from '../types';

interface WishlistDrawerProps {
  open: boolean;
  products: Product[];
  onClose: () => void;
  onRemove: (productId: string) => void;
  onMoveToCart: (product: Product) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  open,
  products,
  onClose,
  onRemove,
  onMoveToCart,
}) => {
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/55 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l shadow-2xl"
            style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--ink)' }}
          >
            <div className="flex items-center justify-between border-b px-6 py-5" style={{ borderColor: 'var(--border)' }}>
              <div className="flex items-center gap-2.5">
                <Heart className="h-5 w-5" style={{ color: 'var(--accent)' }} />
                <h2 className="font-display text-lg font-extrabold">Saved Items</h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close wishlist"
                className="flex h-9 w-9 items-center justify-center rounded-full border"
                style={{ borderColor: 'var(--border)' }}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {products.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full" style={{ backgroundColor: 'var(--surface-alt)' }}>
                    <Heart className="h-6 w-6 opacity-40" />
                  </div>
                  <p className="font-display mt-4 text-lg font-bold">Nothing saved yet</p>
                  <p className="mt-1 max-w-xs text-xs" style={{ color: 'var(--ink-muted)' }}>
                    Tap the heart on any item to keep your rotation organized.
                  </p>
                </div>
              ) : (
                <div className="space-y-3.5">
                  {products.map((product) => (
                    <div
                      key={product.id}
                      className="flex gap-3.5 rounded-2xl border p-3"
                      style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
                    >
                      <img src={product.image} alt={product.name} className="h-24 w-20 rounded-xl object-cover" />
                      <div className="flex flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="text-sm font-bold">{product.name}</h3>
                            <p className="font-mono-label mt-0.5 text-xs font-semibold">${product.price}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemove(product.id)}
                            aria-label="Remove from saved"
                            className="p-1 opacity-45 hover:opacity-100"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => onMoveToCart(product)}
                          className="mt-auto inline-flex items-center justify-center gap-1.5 rounded-full py-2 text-xs font-bold transition-all hover:opacity-90"
                          style={{ backgroundColor: 'var(--ink)', color: 'var(--bg)' }}
                        >
                          <ShoppingBag className="h-3.5 w-3.5" />
                          Move to Bag
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
