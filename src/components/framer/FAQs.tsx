import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';

interface FAQItem {
  q: string;
  a: string;
  tag: string;
}

const FAQ_DATA: FAQItem[] = [
  {
    tag: 'Drops',
    q: 'How do KOVA limited streetwear drops work?',
    a: 'Each drop is milled in numbered small batches of 250–500 pieces. Once sold out, core cuts may return in future colorways, while numbered editions remain archived permanently.',
  },
  {
    tag: 'Shipping',
    q: 'How fast is shipping and when is it free?',
    a: 'All in-stock orders ship tracked within 24–48 hours. Orders over $150 automatically unlock free carbon-neutral express shipping worldwide.',
  },
  {
    tag: '3D Preview',
    q: 'Are the 3D product previews true to material and finish?',
    a: 'Yes! Open any product quick-view and toggle to 3D Stage to drag, orbit, and inspect silhouettes, anodized finishes, and proportions interactively before adding to bag.',
  },
  {
    tag: 'Warranty',
    q: 'What is your return policy and hardware warranty?',
    a: 'Enjoy 30-day effortless returns and exchanges on unworn apparel and unopened skincare. All KOVA Tech & EDC hardware includes a 2-year craftsmanship warranty.',
  },
  {
    tag: 'Refills',
    q: 'Can I refill skincare serums and ceramic jars?',
    a: 'Yes. Dew Peptide Serum, Cloud Barrier Cream, and Botanical Calm Mist all support recyclable refill pods and aluminum sleeves to reduce packaging waste by 72%.',
  },
  {
    tag: 'Promo',
    q: 'Is there a first-order discount code?',
    a: 'Use code KOVA10 inside the shopping bag drawer to take 10% off your first order across all four design categories.',
  },
];

export const FAQs: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10 lg:py-22">
      <div className="grid gap-10 lg:grid-cols-12">
        {/* Left Sticky Heading */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <span
              className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.2em]"
              style={{ color: 'var(--accent)' }}
            >
              FAQs
            </span>
            <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Clear answers, zero fine print.
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
              Everything you need to know about numbered drops, 3D previews, express global dispatch, refills, and
              warranty protection.
            </p>
          </div>
        </div>

        {/* Right Smooth Accordion List */}
        <div className="space-y-3 lg:col-span-7">
          {FAQ_DATA.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-2xl border transition-colors"
                style={{
                  borderColor: isOpen ? 'var(--ink)' : 'var(--border)',
                  backgroundColor: 'var(--surface)',
                }}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                >
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
                    <span
                      className="font-mono-label w-fit rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider"
                      style={{
                        backgroundColor: isOpen ? 'var(--accent)' : 'var(--surface-alt)',
                        color: isOpen ? 'var(--accent-ink)' : 'var(--ink-muted)',
                      }}
                    >
                      {item.tag}
                    </span>
                    <span className="text-sm font-bold sm:text-base">{item.q}</span>
                  </div>

                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ type: 'spring', stiffness: 380, damping: 26 }}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border"
                    style={{ borderColor: 'var(--border)', color: 'var(--ink)' }}
                  >
                    <Plus className="h-4 w-4" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div
                        className="border-t px-5 pb-5 pt-4 text-sm leading-relaxed sm:px-6"
                        style={{ borderColor: 'var(--border)', color: 'var(--ink-muted)' }}
                      >
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
