import type {
  CategoryInfo,
  CategorySlug,
  KidsSubcategorySlug,
  SubcategoryInfo,
} from '../types/product';

export const categories: readonly CategoryInfo[] = [
  {
    slug: 'kids',
    index: '01',
    nameEN: 'Kids',
    subtitleEN: 'Heirloom 925 Sterling Silver',
    descriptionEN:
      'Hallmarked 925 sterling silver bangles, bracelets, kaappus, kadas, and payals crafted for childhood milestones and cherished gifting.',
    image: '/kids/baby-bangles/meenakari-floral-baby-bangles-19g.webp',
  },
] as const;

export const kidsSubcategories: readonly SubcategoryInfo[] = [
  {
    slug: 'baby-bangles',
    index: '01',
    nameEN: 'Baby Bangles',
    subtitleEN: 'Adjustable, Enamel & Nazariya',
    descriptionEN:
      'Lightweight adjustable charm bangles, protective black-bead nazariya pairs, and sculpted heirloom designs in 925 sterling silver.',
    image: '/kids/baby-bangles/meenakari-floral-baby-bangles-19g.webp',
  },
  {
    slug: 'baby-bracelets',
    index: '02',
    nameEN: 'Baby Bracelets',
    subtitleEN: 'Fine Chain & Charm Links',
    descriptionEN:
      'Delicate sterling silver link chains and black-bead wristlets finished with child-safe clasps and playful enamel accents.',
    image: '/kids/baby-bracelets/baby-bracelet-01.webp',
  },
  {
    slug: 'baby-kaappu',
    index: '03',
    nameEN: 'Baby Kaappu',
    subtitleEN: 'Traditional Smooth Silver',
    descriptionEN:
      'Classic South Indian smooth sterling silver baby kaappus formed with rounded ball terminals for gentle everyday wear.',
    image: '/kids/baby-kaappu/baby-kaappu-10g.webp',
  },
  {
    slug: 'baby-kada',
    index: '04',
    nameEN: 'Baby Kada',
    subtitleEN: 'Solid Punjabi & Plain Kadas',
    descriptionEN:
      'Beveled Punjabi kadas and smooth open-cuff plain baby kadas forged in hallmarked 925 sterling silver.',
    image: '/kids/baby-kada/baby-punjabi-kada-9g.webp',
  },
  {
    slug: 'baby-payal',
    index: '05',
    nameEN: 'Baby Payal',
    subtitleEN: 'Ghungroo, Rope & Bead Anklets',
    descriptionEN:
      'Traditional silver baby anklets spanning softly chiming ghungroo pairs, braided rope cuffs, and adjustable black-bead payals.',
    image: '/kids/baby-payal/ghungroo-black-bead-baby-payal-16g.webp',
  },
] as const;

export function isKidsSubcategorySlug(value: string): value is KidsSubcategorySlug {
  return kidsSubcategories.some((sub) => sub.slug === value);
}

export function getCategoryBySlug(slug: CategorySlug | string): CategoryInfo | undefined {
  return categories.find((cat) => cat.slug === slug);
}

export function getSubcategoryBySlug(
  slug: KidsSubcategorySlug | string
): SubcategoryInfo | undefined {
  return kidsSubcategories.find((sub) => sub.slug === slug);
}
