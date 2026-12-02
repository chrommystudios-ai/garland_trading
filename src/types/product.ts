export type CategorySlug =
  | 'coins'
  | 'bars'
  | 'men'
  | 'women'
  | 'pooja'
  | 'novelties';

export interface Product {
  id: string;
  slug: string;
  category: CategorySlug;
  nameEN: string;
  priceAED: number | null;
  weightGrams: number | null;
  purity: '999' | '925';
  dimensions: string;
  finish: string;
  sku: string;
  descriptionEN: string;
  images: [string, string, string];
  isFeatured: boolean;
}

export interface CategoryInfo {
  slug: CategorySlug;
  index: string;
  nameEN: string;
  subtitleEN: string;
  descriptionEN: string;
  image: string;
}

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';
