import { useState, useEffect, useCallback, useMemo } from 'react';
import { MotionConfig, AnimatePresence, motion } from 'framer-motion';
import type { CategoryId, CartItem, Product, ToastMessage } from './types';
import { CATEGORY_MAP } from './data/categories';
import { PRODUCTS } from './data/products';
import { Navbar } from './components/Navbar';
import { SearchOverlay } from './components/SearchOverlay';
import { FlagshipHero } from './components/FlagshipHero';
import { CategoryWorldsBento } from './components/CategoryWorldsBento';
import { CategoryHeroBanner } from './components/CategoryHeroBanner';
import { ProductShowcase } from './components/ProductShowcase';
import { EditorialLookbook } from './components/EditorialLookbook';
import { ProductQuickView } from './components/ProductQuickView';
import { CartDrawer } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { Footer } from './components/Footer';
import { ToastNotification } from './components/ToastNotification';
import { SwatchAccordion } from './components/framer/SwatchAccordion';
import { ScrollZoomReveal } from './components/framer/ScrollZoomReveal';
import { StickyCardStack } from './components/framer/StickyCardStack';
import { FAQs } from './components/framer/FAQs';
import { InverseMenu } from './components/framer/InverseMenu';
import { WhatsAppChat } from './components/framer/WhatsAppChat';
import { assetUrl } from './utils/assetUrl';

export function App() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('kova_cart_v1');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('kova_wishlist_v1');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [inverseMenuOpen, setInverseMenuOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Apply dynamic theme to root element for smooth CSS variable transitions
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', activeCategory);
  }, [activeCategory]);

  // Persist cart & wishlist
  useEffect(() => {
    try {
      localStorage.setItem('kova_cart_v1', JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('kova_wishlist_v1', JSON.stringify(wishlistIds));
    } catch {
      // ignore storage errors
    }
  }, [wishlistIds]);

  // Cmd/Ctrl + K shortcut for instant search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const notify = useCallback((title: string, description?: string, type: 'success' | 'info' = 'success') => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev.slice(-2), { id, title, description, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }, []);

  const handleAddToCart = useCallback(
    (product: Product, variantIndex = 0, size?: string, qty = 1) => {
      const variant = product.variants[variantIndex] || product.variants[0];
      const resolvedSize = size ?? (product.sizes ? product.sizes[Math.min(2, product.sizes.length - 1)] : undefined);
      const key = `${product.id}-${variant.name}-${resolvedSize ?? 'std'}`;

      setCart((prev) => {
        const existing = prev.find((i) => i.key === key);
        if (existing) {
          return prev.map((i) => (i.key === key ? { ...i, quantity: i.quantity + qty } : i));
        }
        return [...prev, { key, product, variant, size: resolvedSize, quantity: qty }];
      });

      notify(`Added ${product.name}`, `${variant.name}${resolvedSize ? ` · Size ${resolvedSize}` : ''} × ${qty}`);
    },
    [notify]
  );

  const handleUpdateQty = useCallback((key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const handleRemoveCartItem = useCallback((key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const handleClearCart = useCallback(() => {
    setCart([]);
  }, []);

  const handleToggleWishlist = useCallback(
    (productId: string) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      setWishlistIds((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          notify('Removed from saved', product?.name, 'info');
          return prev.filter((id) => id !== productId);
        }
        notify('Saved to wishlist', product?.name);
        return [...prev, productId];
      });
    },
    [notify]
  );

  const cartCount = useMemo(() => cart.reduce((sum, i) => sum + i.quantity, 0), [cart]);
  const wishlistedProducts = useMemo(
    () => PRODUCTS.filter((p) => wishlistIds.includes(p.id)),
    [wishlistIds]
  );

  const featuredProduct = PRODUCTS.find((p) => p.id === 'tech-kb-02') || PRODUCTS[0];

  const scrollToCatalog = () => {
    document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen transition-colors duration-500">
        <Navbar
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          cartCount={cartCount}
          wishlistCount={wishlistIds.length}
          onOpenCart={() => setCartOpen(true)}
          onOpenWishlist={() => setWishlistOpen(true)}
          onOpenSearch={() => setSearchOpen(true)}
          onOpenInverseMenu={() => setInverseMenuOpen(true)}
        />

        <main>
          <AnimatePresence mode="wait">
            {activeCategory === 'all' ? (
              <motion.div
                key="flagship-view"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                <FlagshipHero
                  featuredProduct={featuredProduct}
                  onExploreAll={scrollToCatalog}
                  onSelectCategory={setActiveCategory}
                  onOpenProduct={setQuickViewProduct}
                />

                <CategoryWorldsBento onSelectCategory={setActiveCategory} />

                <SwatchAccordion onSelectCategory={setActiveCategory} />

                <ScrollZoomReveal
                  videoUrl={assetUrl('videos/showreel.mp4')}
                  posterImage={assetUrl('images/editorial-drop.jpg')}
                  leftText="©2026"
                  rightText="Showreel"
                  buttonText="Play Film"
                />

                <ProductShowcase
                  id="catalog-section"
                  activeCategory="all"
                  products={PRODUCTS}
                  wishlistIds={wishlistIds}
                  onToggleWishlist={handleToggleWishlist}
                  onQuickAdd={(p, vIdx) => handleAddToCart(p, vIdx)}
                  onOpenQuickView={setQuickViewProduct}
                />

                <StickyCardStack onSelectCategory={setActiveCategory} />

                <EditorialLookbook products={PRODUCTS} onOpenProduct={setQuickViewProduct} />

                <FAQs />
              </motion.div>
            ) : (
              <motion.div
                key={`cat-${activeCategory}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <CategoryHeroBanner
                  category={CATEGORY_MAP[activeCategory]}
                  onBackHome={() => {
                    setActiveCategory('all');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                />

                <ProductShowcase
                  id="catalog-section"
                  activeCategory={activeCategory}
                  products={PRODUCTS}
                  wishlistIds={wishlistIds}
                  onToggleWishlist={handleToggleWishlist}
                  onQuickAdd={(p, vIdx) => handleAddToCart(p, vIdx)}
                  onOpenQuickView={setQuickViewProduct}
                />

                <CategoryWorldsBento onSelectCategory={setActiveCategory} />

                <FAQs />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <Footer onSelectCategory={setActiveCategory} onNotify={notify} />

        {/* Interactive Overlays & Drawers */}
        <SearchOverlay
          open={searchOpen}
          onClose={() => setSearchOpen(false)}
          products={PRODUCTS}
          onSelectProduct={setQuickViewProduct}
        />

        <ProductQuickView
          product={quickViewProduct}
          isWishlisted={quickViewProduct ? wishlistIds.includes(quickViewProduct.id) : false}
          onClose={() => setQuickViewProduct(null)}
          onToggleWishlist={handleToggleWishlist}
          onAddToCart={handleAddToCart}
        />

        <CartDrawer
          open={cartOpen}
          items={cart}
          onClose={() => setCartOpen(false)}
          onUpdateQty={handleUpdateQty}
          onRemove={handleRemoveCartItem}
          onClearCart={handleClearCart}
          onNotify={notify}
        />

        <WishlistDrawer
          open={wishlistOpen}
          products={wishlistedProducts}
          onClose={() => setWishlistOpen(false)}
          onRemove={handleToggleWishlist}
          onMoveToCart={(product) => {
            handleAddToCart(product, 0);
            handleToggleWishlist(product.id);
          }}
        />

        <ToastNotification toasts={toasts} />

        <InverseMenu
          open={inverseMenuOpen}
          activeCategory={activeCategory}
          onClose={() => setInverseMenuOpen(false)}
          onSelectCategory={setActiveCategory}
          onOpenSearch={() => setSearchOpen(true)}
          onOpenCart={() => setCartOpen(true)}
          onOpenWishlist={() => setWishlistOpen(true)}
        />

        <WhatsAppChat
          phoneNumber="+15550192834"
          message="Hey KOVA! I'd love styling help or product info for Season 04."
          buttonText="WhatsApp"
        />
      </div>
    </MotionConfig>
  );
}

export default App;
