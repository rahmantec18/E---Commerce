import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, ShoppingBag, Heart, Menu } from 'lucide-react';
import type { CategoryId } from '../types';
import { CATEGORY_LIST } from '../data/categories';

interface NavbarProps {
  activeCategory: CategoryId;
  onSelectCategory: (id: CategoryId) => void;
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenSearch: () => void;
  onOpenInverseMenu: () => void;
}

const NAV_ITEMS: { id: CategoryId; label: string }[] = [
  { id: 'all', label: 'Flagship' },
  ...CATEGORY_LIST.map((c) => ({ id: c.id as CategoryId, label: c.shortName })),
];

export const Navbar: React.FC<NavbarProps> = ({
  activeCategory,
  onSelectCategory,
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  onOpenSearch,
  onOpenInverseMenu,
}) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id: CategoryId) => {
    onSelectCategory(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled ? 'border-b shadow-sm backdrop-blur-xl' : 'border-b border-transparent backdrop-blur-md'
        }`}
        style={{
          backgroundColor: 'var(--nav-bg)',
          borderColor: scrolled ? 'var(--border)' : 'transparent',
        }}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
          {/* Left: Menu + Brand Wordmark */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenInverseMenu}
              aria-label="Open inverse menu"
              className="flex h-10 items-center gap-2 rounded-full border px-3 text-xs font-semibold transition-transform hover:opacity-85 active:scale-95"
              style={{
                borderColor: 'var(--border)',
                color: 'var(--ink)',
                backgroundColor: 'color-mix(in srgb, var(--surface) 70%, transparent)',
              }}
            >
              <Menu className="h-4 w-4" />
              <span className="hidden sm:inline">Menu</span>
            </button>

            <button
              type="button"
              onClick={() => handleNavClick('all')}
              className="group flex items-center gap-2.5 focus:outline-none"
            >
              <span
                className="flex h-8 w-8 items-center justify-center rounded-lg text-xs font-extrabold tracking-tight transition-transform duration-300 group-hover:rotate-6"
                style={{
                  backgroundColor: 'var(--ink)',
                  color: 'var(--bg)',
                }}
              >
                KV
              </span>
              <span className="font-display text-xl font-extrabold tracking-[0.14em]" style={{ color: 'var(--ink)' }}>
                KOVA
              </span>
            </button>
          </div>

          {/* Center: Category World Switcher */}
          <nav
            aria-label="Primary categories"
            className="hidden items-center gap-1 rounded-full border p-1 lg:flex"
            style={{ borderColor: 'var(--border)', backgroundColor: 'color-mix(in srgb, var(--surface) 60%, transparent)' }}
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeCategory === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className="relative px-4 py-1.5 text-xs font-semibold tracking-wide transition-colors duration-200 focus:outline-none"
                  style={{
                    color: isActive ? 'var(--bg)' : 'var(--ink-muted)',
                  }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full"
                      style={{ backgroundColor: 'var(--ink)' }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right: Actions */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search products"
              className="flex h-10 items-center gap-2 rounded-full border px-3 text-xs font-medium transition-all hover:opacity-85 active:scale-95 sm:px-3.5"
              style={{
                borderColor: 'var(--border)',
                color: 'var(--ink)',
                backgroundColor: 'color-mix(in srgb, var(--surface) 70%, transparent)',
              }}
            >
              <Search className="h-4 w-4" />
              <span className="hidden sm:inline">Search</span>
              <kbd
                className="font-mono-label hidden rounded px-1.5 py-0.5 text-[10px] opacity-60 xl:inline"
                style={{ backgroundColor: 'var(--surface-alt)' }}
              >
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={onOpenWishlist}
              aria-label="Open wishlist"
              className="relative flex h-10 w-10 items-center justify-center rounded-full border transition-all hover:opacity-85 active:scale-95"
              style={{
                borderColor: 'var(--border)',
                color: 'var(--ink)',
                backgroundColor: 'color-mix(in srgb, var(--surface) 70%, transparent)',
              }}
            >
              <Heart className="h-4 w-4" />
              {wishlistCount > 0 && (
                <motion.span
                  key={wishlistCount}
                  initial={{ scale: 0.5 }}
                  animate={{ scale: 1 }}
                  className="absolute -right-1 -top-1 flex h-4.5 min-w-4.5 items-center justify-center rounded-full px-1 text-[10px] font-bold"
                  style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
                >
                  {wishlistCount}
                </motion.span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label="Open shopping bag"
              className="relative flex h-10 items-center gap-2 rounded-full px-3.5 text-xs font-semibold transition-all hover:opacity-90 active:scale-95 sm:px-4"
              style={{
                backgroundColor: 'var(--ink)',
                color: 'var(--bg)',
              }}
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">Bag</span>
              <motion.span
                key={cartCount}
                initial={{ scale: 0.7 }}
                animate={{ scale: 1 }}
                className="font-mono-label flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[11px] font-bold"
                style={{
                  backgroundColor: cartCount > 0 ? 'var(--accent)' : 'color-mix(in srgb, var(--bg) 20%, transparent)',
                  color: cartCount > 0 ? 'var(--accent-ink)' : 'var(--bg)',
                }}
              >
                {cartCount}
              </motion.span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
};
