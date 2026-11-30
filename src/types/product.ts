export type CategorySlug =
  | 'coins'
  | 'bars'
  | 'men'
  | 'women'
  | 'pooja'
  | 'novelties'
  | 'custom';

export interface Product {
  id: string;
  slug: string;
  category: CategorySlug;
  nameEN: string;
  nameAR: string;
  priceAED: number | null;
  weightGrams: number | null;
  purity: '999' | '925';
  dimensions: string;
  finish: string;
  sku: string;
  descriptionEN: string;
  descriptionAR: string;
  images: [string, string, string];
  isFeatured: boolean;
}

export interface CategoryInfo {
  slug: CategorySlug;
  index: string;
  nameEN: string;
  nameAR: string;
  subtitleEN: string;
  subtitleAR: string;
  descriptionEN: string;
  descriptionAR: string;
  image: string;
}

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';
