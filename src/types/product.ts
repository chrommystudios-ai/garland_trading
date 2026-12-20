export type CategorySlug = 'kids';

export type KidsSubcategorySlug =
  | 'baby-bangles'
  | 'baby-bracelets'
  | 'baby-kaappu'
  | 'baby-kada'
  | 'baby-payal';

export interface Product {
  readonly id: string;
  readonly slug: string;
  readonly category: CategorySlug;
  readonly subcategory: KidsSubcategorySlug;
  readonly subcategoryLabel: string;
  readonly nameEN: string;
  readonly weightGrams: number | null;
  readonly purity: '925' | '999';
  readonly priceAED: number | null;
  readonly sku: string;
  readonly finish: string;
  readonly descriptionEN: string;
  readonly images: readonly [string, ...string[]];
  readonly isFeatured: boolean;
}

export interface SubcategoryInfo {
  readonly slug: KidsSubcategorySlug;
  readonly index: string;
  readonly nameEN: string;
  readonly subtitleEN: string;
  readonly descriptionEN: string;
  readonly image: string;
}

export interface CategoryInfo {
  readonly slug: CategorySlug;
  readonly index: string;
  readonly nameEN: string;
  readonly subtitleEN: string;
  readonly descriptionEN: string;
  readonly image: string;
}

export type SortOption = 'featured' | 'weight-asc' | 'weight-desc' | 'name-asc';
