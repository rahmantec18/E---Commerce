import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Cpu, Flame, Leaf, Sparkles, Compass } from 'lucide-react';
import type { CategoryMeta } from '../types';

interface CategoryHeroBannerProps {
  category: CategoryMeta;
  onBackHome: () => void;
}

export const CategoryHeroBanner: React.FC<CategoryHeroBannerProps> = ({ category, onBackHome }) => {
  // 1. STREETWEAR: Raw Urban Dark Editorial Layout
  if (category.id === 'streetwear') {
    return (
      <section className="street-grid-lines relative overflow-hidden border-b border-white/10 bg-[#0C0C0F] text-[#F4F4F0]">
        <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-10 lg:py-20">
          <button
            type="button"
            onClick={onBackHome}
            className="mb-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-400 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Flagship Worlds
          </button>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 bg-[#FF4D2A] px-3 py-1 font-mono-label text-[11px] font-bold uppercase tracking-widest text-black">
                <Flame className="h-3.5 w-3.5" />
                {category.badgeText}
              </div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="font-display mt-5 text-5xl font-extrabold uppercase leading-[0.9] tracking-[-0.04em] sm:text-7xl lg:text-[5.5rem]"
              >
                Concrete <span className="text-[#FF4D2A]">Armor</span>.
                <br />
                Drop 04.
              </motion.h1>

              <p className="mt-6 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                {category.description}
              </p>

              {/* Brutalist Stock Bar */}
              <div className="mt-8 max-w-md border border-white/15 bg-white/[0.03] p-4">
                <div className="flex items-center justify-between font-mono-label text-[11px] uppercase tracking-wider">
                  <span className="text-zinc-400">{category.statLabel}</span>
                  <span className="font-bold text-[#FF4D2A]">{category.statValue}</span>
                </div>
                <div className="mt-2.5 h-1.5 w-full overflow-hidden bg-white/10">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '72%' }}
                    transition={{ duration: 0.9, delay: 0.2 }}
                    className="h-full bg-[#FF4D2A]"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.55 }}
                className="relative aspect-[4/4.6] overflow-hidden border border-white/15"
              >
                <img
                  src={category.heroImage}
                  alt={category.name}
                  className="h-full w-full object-cover"
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between border border-white/20 bg-black/75 px-4 py-3 backdrop-blur-md">
                  <span className="font-mono-label text-[10px] uppercase tracking-widest text-zinc-300">
                    Edition 04 · 520 GSM
                  </span>
                  <span className="font-mono-label text-[10px] font-bold text-[#FF4D2A]">UNISEX CUT</span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // 2. TECH & EDC: Precision Industrial Grid Layout
  if (category.id === 'tech') {
    return (
      <section className="tech-grid-pattern relative overflow-hidden border-b border-slate-900/10 bg-[#EDF1F6] text-[#0B1220]">
        <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-10 lg:py-20">
          <button
            type="button"
            onClick={onBackHome}
            className="mb-8 inline-flex items-center gap-2 font-mono-label text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-600 transition-colors hover:text-[#2563EB]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Return / Flagship Index
          </button>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-md border border-blue-600/25 bg-white px-3 py-1.5 font-mono-label text-[11px] font-semibold text-[#2563EB] shadow-xs">
                <Cpu className="h-3.5 w-3.5" />
                {category.badgeText}
              </div>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-tech mt-5 text-4xl font-bold leading-[1.02] tracking-[-0.03em] sm:text-6xl"
              >
                Silent tools for <span className="text-[#2563EB]">focused</span> output.
              </motion.h1>

              <p className="mt-5 max-w-lg text-sm leading-relaxed text-slate-600 sm:text-base">
                {category.description}
              </p>

              {/* Spec Telemetry Cards */}
              <div className="mt-8 grid grid-cols-3 gap-3">
                {[
                  { label: 'Chassis', val: 'CNC 6063' },
                  { label: 'Acoustic', val: '48dB ANC' },
                  { label: 'Charge', val: '15W Qi2' },
                ].map((spec) => (
                  <div key={spec.label} className="rounded-xl border border-slate-900/10 bg-white p-3.5 shadow-xs">
                    <div className="font-mono-label text-[10px] uppercase tracking-wider text-slate-500">
                      {spec.label}
                    </div>
                    <div className="font-tech mt-1 text-base font-bold text-slate-900">{spec.val}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="relative overflow-hidden rounded-2xl border border-slate-900/10 bg-white p-3 shadow-lg"
              >
                <div className="mb-2.5 flex items-center justify-between px-2 font-mono-label text-[10px] text-slate-500">
                  <span>SERIES // KV-HARDWARE-2026</span>
                  <span className="flex items-center gap-1.5 text-emerald-600">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    IN STOCK
                  </span>
                </div>
                <div className="aspect-[16/11] overflow-hidden rounded-xl bg-slate-100">
                  <img
                    src={category.heroImage}
                    alt={category.name}
                    className="h-full w-full object-cover"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // 3. WELLNESS: Serene Botanical Apothecary Layout
  if (category.id === 'wellness') {
    return (
      <section className="relative overflow-hidden border-b border-[#1D2F26]/10 bg-[#EEF2EA] text-[#1D2F26]">
        <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-10 lg:py-20">
          <button
            type="button"
            onClick={onBackHome}
            className="mb-8 inline-flex items-center gap-2 text-xs font-medium text-[#556A5F] transition-colors hover:text-[#1D2F26]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Flagship
          </button>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6 lg:pr-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#B86B4B]/25 bg-[#F9FAF6] px-4 py-1.5 text-xs font-medium text-[#B86B4B]">
                <Leaf className="h-3.5 w-3.5" />
                {category.badgeText}
              </div>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-serif-editorial mt-5 text-5xl font-normal leading-[0.98] sm:text-7xl"
              >
                Quiet chemistry for <em className="text-[#B86B4B]">living</em> skin.
              </motion.h1>

              <p className="mt-6 max-w-lg text-sm leading-relaxed text-[#556A5F] sm:text-base">
                {category.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-2.5">
                {['98% Bio-Origin', 'Refillable Glass', 'Fragrance Free', 'Cruelty Free'].map((pill) => (
                  <span
                    key={pill}
                    className="rounded-full border border-[#1D2F26]/12 bg-[#F9FAF6] px-4 py-2 text-xs font-medium text-[#1D2F26]"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex justify-center lg:col-span-6 lg:justify-end">
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="relative w-full max-w-md overflow-hidden rounded-t-full rounded-b-3xl border border-[#1D2F26]/10 bg-[#F9FAF6] p-3 shadow-md"
              >
                <div className="aspect-[4/4.6] overflow-hidden rounded-t-full rounded-b-2xl">
                  <img
                    src={category.heroImage}
                    alt={category.name}
                    className="h-full w-full object-cover"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // 4. LIVING: Warm Scandinavian Architectural Layout
  return (
    <section className="relative overflow-hidden border-b border-[#28211C]/10 bg-[#F4EDE2] text-[#28211C]">
      <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-10 lg:py-20">
        <button
          type="button"
          onClick={onBackHome}
          className="mb-8 inline-flex items-center gap-2 text-xs font-medium text-[#6C5F55] transition-colors hover:text-[#28211C]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Flagship
        </button>

        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55 }}
              className="aspect-[4/4.5] overflow-hidden rounded-2xl border border-[#28211C]/10 bg-[#FAF6F0] p-2.5 shadow-sm"
            >
              <img
                src={category.heroImage}
                alt={category.name}
                className="h-full w-full rounded-xl object-cover"
              />
            </motion.div>
          </div>

          <div className="lg:col-span-7 lg:pl-8">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#28211C] px-3.5 py-1.5 font-mono-label text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F4EDE2]">
              <Compass className="h-3.5 w-3.5 text-[#D9822B]" />
              {category.badgeText}
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-display mt-5 text-4xl font-bold leading-[1.04] tracking-tight sm:text-6xl"
            >
              Warm objects for{' '}
              <span className="font-serif-editorial font-normal italic text-[#C97728]">intentional</span> spaces.
            </motion.h1>

            <p className="mt-6 max-w-xl text-sm leading-relaxed text-[#6C5F55] sm:text-base">
              {category.description}
            </p>

            <div className="mt-8 grid max-w-lg grid-cols-2 gap-4 border-t border-[#28211C]/12 pt-6">
              <div>
                <div className="flex items-center gap-1.5 text-xs font-bold">
                  <Sparkles className="h-3.5 w-3.5 text-[#C97728]" />
                  Raw Honed Stone
                </div>
                <p className="mt-1 text-xs text-[#6C5F55]">Each travertine vessel carries one-of-one mineral grain.</p>
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-xs font-bold">
                  <Sparkles className="h-3.5 w-3.5 text-[#C97728]" />
                  Small-Batch Kiln
                </div>
                <p className="mt-1 text-xs text-[#6C5F55]">Wheel-thrown stoneware fired with satin matte glazes.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
