import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { CATEGORY_LIST } from '../data/categories';
import type { CategoryId } from '../types';
import { NudgeFooter } from './framer/NudgeFooter';

interface FooterProps {
  onSelectCategory: (id: CategoryId) => void;
  onNotify: (title: string, description?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectCategory, onNotify }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
    onNotify('Welcome to KOVA', 'Use code KOVA10 at checkout for 10% off.');
  };

  return (
    <footer className="border-t" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}>
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <span
                className="flex h-8 w-8 items-center justify-center rounded-lg text-xs font-extrabold"
                style={{ backgroundColor: 'var(--ink)', color: 'var(--bg)' }}
              >
                KV
              </span>
              <span className="font-display text-xl font-extrabold tracking-[0.14em]">KOVA</span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
              Early access to numbered streetwear drops, CNC hardware revisions, clean botanical batches, and small-run
              home objects.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 flex max-w-sm gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.com"
                className="flex-1 rounded-full border px-4 py-2.5 text-xs outline-none"
                style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)' }}
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-bold transition-transform hover:opacity-90 active:scale-95"
                style={{ backgroundColor: 'var(--ink)', color: 'var(--bg)' }}
              >
                {subscribed ? (
                  <>
                    <Check className="h-3.5 w-3.5" /> Joined
                  </>
                ) : (
                  <>
                    Join <ArrowRight className="h-3.5 w-3.5" />
                  </>
                )}
              </button>
            </form>
            <p className="mt-2 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
              Get 10% off your first order with code <strong style={{ color: 'var(--ink)' }}>KOVA10</strong>.
            </p>
          </div>

          {/* Categories */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h4 className="font-mono-label text-[11px] font-bold uppercase tracking-[0.16em]" style={{ color: 'var(--ink-muted)' }}>
                Worlds
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectCategory('all');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="opacity-80 transition-opacity hover:opacity-100"
                  >
                    Flagship Index
                  </button>
                </li>
                {CATEGORY_LIST.map((cat) => (
                  <li key={cat.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectCategory(cat.id);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="opacity-80 transition-opacity hover:opacity-100"
                    >
                      {cat.shortName}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-mono-label text-[11px] font-bold uppercase tracking-[0.16em]" style={{ color: 'var(--ink-muted)' }}>
                Customer Care
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm opacity-80">
                <li>Shipping & Dispatch</li>
                <li>30-Day Returns</li>
                <li>2-Year Warranty</li>
                <li>Refill Program</li>
              </ul>
            </div>

            <div>
              <h4 className="font-mono-label text-[11px] font-bold uppercase tracking-[0.16em]" style={{ color: 'var(--ink-muted)' }}>
                Studio
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm opacity-80">
                <li>Copenhagen · Tokyo</li>
                <li>New York Flagship</li>
                <li>Sustainability Report</li>
                <li>Press & Stockists</li>
              </ul>
            </div>
          </div>
        </div>

        <NudgeFooter wordmark="KOVA" />

        <div
          className="mt-6 flex flex-col items-start justify-between gap-4 border-t pt-6 text-xs sm:flex-row sm:items-center"
          style={{ borderColor: 'var(--border)', color: 'var(--ink-muted)' }}
        >
          <span>© 2026 KOVA Concept Store. All rights reserved.</span>
          <span className="font-mono-label text-[11px]">Multi-Category Adaptive Commerce · USD $</span>
        </div>
      </div>
    </footer>
  );
};
