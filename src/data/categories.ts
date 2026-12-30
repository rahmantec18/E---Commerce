import { assetUrl } from '../utils/assetUrl';
import type { CategoryMeta, CoreCategoryId } from '../types';

export const CATEGORY_LIST: CategoryMeta[] = [
  {
    id: 'streetwear',
    name: 'Streetwear & Apparel',
    shortName: 'Streetwear',
    tagline: 'Architectural silhouettes built for concrete movement.',
    aestheticLabel: 'Raw Urban Editorial',
    description:
      'Heavyweight 520 GSM organic fleece, weatherproof technical shells, and modular carry pieces cut in limited numbered drops.',
    heroImage: assetUrl('images/cat-streetwear.jpg'),
    accentHex: '#FF4D2A',
    bgHex: '#0D0D0F',
    inkHex: '#F4F4F0',
    cardBgHex: '#17171B',
    badgeText: 'DROP 04 // LIVE',
    statLabel: 'Batch Status',
    statValue: '142 / 500 Left',
    filterChips: ['All', 'Outerwear', 'Heavy Fleece', 'Modular Carry'],
    specHeading: 'Garment Specs & Fit',
    fontClass: 'font-display',
    buttonLabel: 'Explore Drop 04',
    previewPill: 'Dark Editorial',
  },
  {
    id: 'tech',
    name: 'Tech & Everyday Carry',
    shortName: 'Tech & EDC',
    tagline: 'Tactile hardware engineered without visual noise.',
    aestheticLabel: 'Precision Industrial',
    description:
      'CNC-machined anodized aluminum peripherals, studio-tuned spatial audio, and GaN power architecture designed to belong on your desk.',
    heroImage: assetUrl('images/cat-tech.jpg'),
    accentHex: '#2563EB',
    bgHex: '#EDF1F6',
    inkHex: '#0B1220',
    cardBgHex: '#FFFFFF',
    badgeText: 'REV 2.4 // HARDWARE',
    statLabel: 'Acoustic & Build',
    statValue: 'CNC 6063 Alloy',
    filterChips: ['All', 'Audio', 'Desk Input', 'Power'],
    specHeading: 'Technical Specifications',
    fontClass: 'font-tech',
    buttonLabel: 'Inspect Hardware',
    previewPill: 'Industrial Grid',
  },
  {
    id: 'wellness',
    name: 'Skincare & Wellness',
    shortName: 'Wellness',
    tagline: 'Clinical botanicals for calm, resilient daily rituals.',
    aestheticLabel: 'Botanical Apothecary',
    description:
      'Dermatologist-formulated actives wrapped in refillable frosted glass and matte ceramic vessels. Zero synthetic fragrance, zero filler.',
    heroImage: assetUrl('images/cat-wellness.jpg'),
    accentHex: '#B86B4B',
    bgHex: '#EEF2EA',
    inkHex: '#1D2F26',
    cardBgHex: '#F9FAF6',
    badgeText: 'CLEAN LAB // VERIFIED',
    statLabel: 'Formulation',
    statValue: '98% Bio-Origin',
    filterChips: ['All', 'Step 01 · Mist', 'Step 02 · Treat', 'Step 03 · Seal'],
    specHeading: 'Active Ingredients & Ritual',
    fontClass: 'font-serif-editorial',
    buttonLabel: 'Shop the Ritual',
    previewPill: 'Organic Calm',
  },
  {
    id: 'living',
    name: 'Home Objects & Desk',
    shortName: 'Living',
    tagline: 'Tactile forms that soften modern digital spaces.',
    aestheticLabel: 'Warm Architectural',
    description:
      'Cordless ambient lighting, hand-thrown stoneware, and carved travertine pieces crafted to elevate quiet mornings and late studio nights.',
    heroImage: assetUrl('images/cat-living.jpg'),
    accentHex: '#C97728',
    bgHex: '#F4EDE2',
    inkHex: '#28211C',
    cardBgHex: '#FAF6F0',
    badgeText: 'STUDIO EDITION',
    statLabel: 'Craft Origin',
    statValue: 'Small-Batch Kiln',
    filterChips: ['All', 'Lighting', 'Scent & Stone', 'Tableware'],
    specHeading: 'Material & Dimensions',
    fontClass: 'font-modern',
    buttonLabel: 'Browse Objects',
    previewPill: 'Scandi Warmth',
  },
];

export const CATEGORY_MAP: Record<CoreCategoryId, CategoryMeta> = CATEGORY_LIST.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<CoreCategoryId, CategoryMeta>
);

export const FLAGSHIP_MARQUEE_ITEMS = [
  'DROP 04: LIMITED STREETWEAR NOW LIVE',
  'FREE EXPRESS SHIPPING OVER $150',
  'CNC ALUMINUM TECH SERIES',
  'REFILLABLE BOTANICAL SKINCARE',
  'SMALL-BATCH ARCHITECTURAL OBJECTS',
  'USE CODE KOVA10 FOR 10% OFF FIRST ORDER',
];
