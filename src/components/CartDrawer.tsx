import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, Minus, Plus, ShoppingBag, ArrowRight, CheckCircle2, Tag, Truck } from 'lucide-react';
import type { CartItem } from '../types';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
  onClearCart: () => void;
  onNotify: (title: string, description?: string) => void;
}

const FREE_SHIP_THRESHOLD = 150;

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClearCart,
  onNotify,
}) => {
  const [promoInput, setPromoInput] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<'bag' | 'checkout' | 'success'>('bag');
  const [orderId, setOrderId] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerName, setCustomerName] = useState('');

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const discount = discountApplied ? Math.round(subtotal * 0.1) : 0;
  const shipping = subtotal === 0 || subtotal >= FREE_SHIP_THRESHOLD ? 0 : 12;
  const total = Math.max(0, subtotal - discount + shipping);
  const progressPct = Math.min(100, (subtotal / FREE_SHIP_THRESHOLD) * 100);
  const remainingForFreeShip = Math.max(0, FREE_SHIP_THRESHOLD - subtotal);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoInput.trim().toUpperCase() === 'KOVA10') {
      setDiscountApplied(true);
      onNotify('Promo applied!', '10% off your order with code KOVA10.');
    } else {
      onNotify('Invalid code', 'Try using code KOVA10 for 10% off.');
    }
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const id = `KV-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderId(id);
    setCheckoutStep('success');
    onClearCart();
    setDiscountApplied(false);
    setPromoInput('');
  };

  const handleCloseDrawer = () => {
    onClose();
    setTimeout(() => {
      if (checkoutStep === 'success') setCheckoutStep('bag');
      else setCheckoutStep('bag');
    }, 300);
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseDrawer}
            className="absolute inset-0 bg-black/55 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l shadow-2xl"
            style={{
              backgroundColor: 'var(--bg)',
              borderColor: 'var(--border)',
              color: 'var(--ink)',
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b px-6 py-5" style={{ borderColor: 'var(--border)' }}>
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5" />
                <h2 className="font-display text-lg font-extrabold tracking-tight">
                  {checkoutStep === 'bag' ? 'Your Bag' : checkoutStep === 'checkout' ? 'Express Checkout' : 'Confirmed'}
                </h2>
                {checkoutStep === 'bag' && (
                  <span className="font-mono-label rounded-full px-2 py-0.5 text-[11px] font-bold" style={{ backgroundColor: 'var(--surface-alt)' }}>
                    {items.reduce((acc, i) => acc + i.quantity, 0)}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={handleCloseDrawer}
                aria-label="Close bag"
                className="flex h-9 w-9 items-center justify-center rounded-full border transition-transform hover:scale-105"
                style={{ borderColor: 'var(--border)' }}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Free Shipping Progress Bar */}
            {checkoutStep === 'bag' && items.length > 0 && (
              <div className="border-b px-6 py-3.5" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}>
                <div className="mb-2 flex items-center justify-between text-xs font-medium">
                  <span className="flex items-center gap-1.5">
                    <Truck className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                    {remainingForFreeShip > 0
                      ? `Add $${remainingForFreeShip} more for free express shipping`
                      : 'Unlocked free express shipping!'}
                  </span>
                  <span className="font-mono-label text-[10px] opacity-60">{Math.round(progressPct)}%</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full" style={{ backgroundColor: 'var(--surface-alt)' }}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progressPct}%` }}
                    transition={{ duration: 0.4 }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: remainingForFreeShip === 0 ? '#10B981' : 'var(--accent)' }}
                  />
                </div>
              </div>
            )}

            {/* Main Content */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {checkoutStep === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex h-full flex-col items-center justify-center text-center"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600">
                    <CheckCircle2 className="h-9 w-9" />
                  </div>
                  <span className="font-mono-label mt-5 text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--accent)' }}>
                    Order {orderId}
                  </span>
                  <h3 className="font-display mt-2 text-2xl font-extrabold">Thanks, {customerName || 'friend'}.</h3>
                  <p className="mt-2 max-w-xs text-sm" style={{ color: 'var(--ink-muted)' }}>
                    Your demo order is confirmed! In production, a receipt would be sent to{' '}
                    <span className="font-semibold" style={{ color: 'var(--ink)' }}>
                      {customerEmail || 'your inbox'}
                    </span>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={handleCloseDrawer}
                    className="mt-8 rounded-full px-7 py-3 text-xs font-bold"
                    style={{ backgroundColor: 'var(--ink)', color: 'var(--bg)' }}
                  >
                    Continue Exploring
                  </button>
                </motion.div>
              ) : checkoutStep === 'checkout' ? (
                <form id="checkout-form" onSubmit={handlePlaceOrder} className="space-y-4">
                  <button
                    type="button"
                    onClick={() => setCheckoutStep('bag')}
                    className="text-xs font-semibold underline-offset-4 hover:underline"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    ← Back to bag
                  </button>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold">Full Name</label>
                    <input
                      required
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Jordan Rivera"
                      className="w-full rounded-xl border px-4 py-3 text-sm outline-none"
                      style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold">Email</label>
                    <input
                      required
                      type="email"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="jordan@studio.com"
                      className="w-full rounded-xl border px-4 py-3 text-sm outline-none"
                      style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold">Shipping Address</label>
                    <input
                      required
                      type="text"
                      placeholder="240 Mercer St, Apt 4B, New York"
                      className="w-full rounded-xl border px-4 py-3 text-sm outline-none"
                      style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
                    />
                  </div>
                  <div className="rounded-xl border p-3.5 text-xs" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}>
                    <div className="font-semibold">Simulated Demo Checkout</div>
                    <p className="mt-1" style={{ color: 'var(--ink-muted)' }}>
                      No real payment is collected. Submit to preview the order confirmation flow.
                    </p>
                  </div>
                </form>
              ) : items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full" style={{ backgroundColor: 'var(--surface-alt)' }}>
                    <ShoppingBag className="h-7 w-7 opacity-40" />
                  </div>
                  <p className="font-display mt-4 text-lg font-bold">Your bag is empty</p>
                  <p className="mt-1 max-w-xs text-xs" style={{ color: 'var(--ink-muted)' }}>
                    Explore our four curated design worlds and add your favorites.
                  </p>
                  <button
                    type="button"
                    onClick={handleCloseDrawer}
                    className="mt-6 rounded-full px-6 py-2.5 text-xs font-bold"
                    style={{ backgroundColor: 'var(--ink)', color: 'var(--bg)' }}
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <motion.div
                        key={item.key}
                        layout
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20, height: 0 }}
                        className="flex gap-3.5 rounded-2xl border p-3"
                        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
                      >
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="h-24 w-20 shrink-0 rounded-xl object-cover"
                        />
                        <div className="flex flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h3 className="text-sm font-bold leading-tight">{item.product.name}</h3>
                              <p className="mt-0.5 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                                {item.variant.name}
                                {item.size ? ` · Size ${item.size}` : ''}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => onRemove(item.key)}
                              aria-label="Remove item"
                              className="p-1 opacity-45 transition-opacity hover:opacity-100"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <div className="mt-auto flex items-center justify-between pt-2">
                            <div
                              className="flex items-center rounded-full border"
                              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)' }}
                            >
                              <button
                                type="button"
                                aria-label="Decrease"
                                onClick={() => onUpdateQty(item.key, -1)}
                                className="flex h-7 w-7 items-center justify-center rounded-full hover:opacity-70"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="font-mono-label w-6 text-center text-xs font-bold">{item.quantity}</span>
                              <button
                                type="button"
                                aria-label="Increase"
                                onClick={() => onUpdateQty(item.key, 1)}
                                className="flex h-7 w-7 items-center justify-center rounded-full hover:opacity-70"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                            <span className="font-mono-label text-sm font-bold">
                              ${(item.product.price * item.quantity).toLocaleString()}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>

                  {/* Promo Code */}
                  <form onSubmit={handleApplyPromo} className="flex gap-2 pt-2">
                    <div className="relative flex-1">
                      <Tag className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 opacity-45" />
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        placeholder="Promo code (KOVA10)"
                        className="w-full rounded-full border py-2.5 pl-9 pr-3 text-xs outline-none"
                        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
                      />
                    </div>
                    <button
                      type="submit"
                      className="rounded-full border px-4 text-xs font-bold transition-colors hover:opacity-80"
                      style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-alt)' }}
                    >
                      Apply
                    </button>
                  </form>
                </div>
              )}
            </div>

            {/* Footer Totals & Action */}
            {items.length > 0 && checkoutStep !== 'success' && (
              <div className="border-t px-6 py-5" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}>
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between" style={{ color: 'var(--ink-muted)' }}>
                    <span>Subtotal</span>
                    <span className="font-mono-label">${subtotal.toLocaleString()}</span>
                  </div>
                  {discountApplied && (
                    <div className="flex justify-between font-semibold text-emerald-600">
                      <span>Discount (KOVA10)</span>
                      <span className="font-mono-label">-${discount.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between" style={{ color: 'var(--ink-muted)' }}>
                    <span>Express Shipping</span>
                    <span className="font-mono-label">{shipping === 0 ? 'FREE' : `$${shipping}`}</span>
                  </div>
                  <div className="flex justify-between border-t pt-2.5 text-sm font-bold" style={{ borderColor: 'var(--border)' }}>
                    <span>Total</span>
                    <span className="font-mono-label">${total.toLocaleString()}</span>
                  </div>
                </div>

                {checkoutStep === 'bag' ? (
                  <button
                    type="button"
                    onClick={() => setCheckoutStep('checkout')}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-bold shadow-md transition-all hover:opacity-90 active:scale-[0.98]"
                    style={{ backgroundColor: 'var(--ink)', color: 'var(--bg)' }}
                  >
                    Checkout · ${total.toLocaleString()}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    form="checkout-form"
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-bold shadow-md transition-all hover:opacity-90 active:scale-[0.98]"
                    style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
                  >
                    Place Demo Order · ${total.toLocaleString()}
                  </button>
                )}
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
