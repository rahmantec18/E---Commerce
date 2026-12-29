export type CategoryId = 'all' | 'streetwear' | 'tech' | 'wellness' | 'living';

export type CoreCategoryId = Exclude<CategoryId, 'all'>;

export interface ProductVariant {
  name: string;
  hex: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: CoreCategoryId;
  price: number;
  compareAtPrice?: number;
  badge?: string;
  rating: number;
  reviewCount: number;
  image: string;
  description: string;
  variants: ProductVariant[];
  sizes?: string[];
  tag: string;
  attributes: string[];
  specs: ProductSpec[];
  inStock: boolean;
  isTrending?: boolean;
  isNew?: boolean;
  releaseCode?: string;
}

export interface CategoryMeta {
  id: CoreCategoryId;
  name: string;
  shortName: string;
  tagline: string;
  aestheticLabel: string;
  description: string;
  heroImage: string;
  accentHex: string;
  bgHex: string;
  inkHex: string;
  cardBgHex: string;
  badgeText: string;
  statLabel: string;
  statValue: string;
  filterChips: string[];
  specHeading: string;
  fontClass: 'font-display' | 'font-tech' | 'font-serif-editorial' | 'font-modern';
  buttonLabel: string;
  previewPill: string;
}

export interface CartItem {
  key: string;
  product: Product;
  variant: ProductVariant;
  size?: string;
  quantity: number;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  type?: 'success' | 'info';
}

export type SortOption = 'featured' | 'newest' | 'price-asc' | 'price-desc' | 'rating';
