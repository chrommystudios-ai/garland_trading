import type { CategorySlug, Product } from '../types/product';

export const products: Product[] = [
  // ── COINS (3) ────────────────────────────────────────────────────────────────
  {
    id: 'coin-1',
    slug: 'dubai-skyline-silver-coin-1oz',
    category: 'coins',
    nameEN: 'Dubai Skyline Silver Coin 1oz',
    priceAED: 185,
    weightGrams: 31.1,
    purity: '999',
    dimensions: '39mm × 2.8mm',
    finish: 'Proof Mirror',
    sku: 'AH-CN-001',
    descriptionEN:
      'Struck in 999 fine silver with a micro-engraved Dubai skyline relief and mirror-polished field.',
    images: [
      'https://images.unsplash.com/photo-1610375461246-83df859d849d?w=1000&q=85',
      'https://images.unsplash.com/photo-1611517135513-eb680a0c5a7b?w=1000&q=85',
      'https://images.unsplash.com/photo-1621981386829-9b458a2cddde?w=1000&q=85',
    ],
    isFeatured: true,
  },
  {
    id: 'coin-2',
    slug: 'arabian-falcon-coin-2oz',
    category: 'coins',
    nameEN: 'Arabian Falcon Coin 2oz',
    priceAED: 360,
    weightGrams: 62.2,
    purity: '999',
    dimensions: '45mm × 3.8mm',
    finish: 'Satin Relief',
    sku: 'AH-CN-002',
    descriptionEN:
      'High-relief 2oz pure silver collector coin celebrating Arabian falconry with frosted feather detailing.',
    images: [
      'https://images.unsplash.com/photo-1607292803062-5b8ff0531b88?w=1000&q=85',
      'https://images.unsplash.com/photo-1624365168968-f283d506c6b6?w=1000&q=85',
      'https://images.unsplash.com/photo-1618403088890-3d9ff6f4c8b4?w=1000&q=85',
    ],
    isFeatured: false,
  },
  {
    id: 'coin-3',
    slug: 'burj-heritage-coin-5oz',
    category: 'coins',
    nameEN: 'Burj Heritage Coin 5oz',
    priceAED: 890,
    weightGrams: 155.5,
    purity: '999',
    dimensions: '65mm × 5.2mm',
    finish: 'Antique & Proof',
    sku: 'AH-CN-003',
    descriptionEN:
      'Limited-edition 5oz exhibition medallion presented in a black lacquer vault case with numbered certificate.',
    images: [
      'https://images.unsplash.com/photo-1543699565-003b8adda5fc?w=1000&q=85',
      'https://images.unsplash.com/photo-1610375461246-83df859d849d?w=1000&q=85',
      'https://images.unsplash.com/photo-1607292803062-5b8ff0531b88?w=1000&q=85',
    ],
    isFeatured: false,
  },

  // ── BARS (3) ─────────────────────────────────────────────────────────────────
  {
    id: 'bar-1',
    slug: 'signature-silver-bar-100g',
    category: 'bars',
    nameEN: 'Signature Silver Bar 100g',
    priceAED: 420,
    weightGrams: 100,
    purity: '999',
    dimensions: '55mm × 31mm × 6.5mm',
    finish: 'Mirror Minted',
    sku: 'AH-BR-001',
    descriptionEN:
      'Precision-minted 100g investment bar sealed in tamper-evident assay packaging with serial verification.',
    images: [
      'https://images.unsplash.com/photo-1589787168422-5765d4c3a9d1?w=1000&q=85',
      'https://images.unsplash.com/photo-1610375461246-83df859d849d?w=1000&q=85',
      'https://images.unsplash.com/photo-1624365168968-f283d506c6b6?w=1000&q=85',
    ],
    isFeatured: true,
  },
  {
    id: 'bar-2',
    slug: 'vault-silver-bar-250g',
    category: 'bars',
    nameEN: 'Vault Silver Bar 250g',
    priceAED: 990,
    weightGrams: 250,
    purity: '999',
    dimensions: '72mm × 38mm × 9mm',
    finish: 'Brushed Cast',
    sku: 'AH-BR-002',
    descriptionEN:
      'Substantial 250g cast silver bar with softened chamfered edges and deep-stamped refinery hallmark.',
    images: [
      'https://images.unsplash.com/photo-1624365168968-f283d506c6b6?w=1000&q=85',
      'https://images.unsplash.com/photo-1589787168422-5765d4c3a9d1?w=1000&q=85',
      'https://images.unsplash.com/photo-1543699565-003b8adda5fc?w=1000&q=85',
    ],
    isFeatured: false,
  },
  {
    id: 'bar-3',
    slug: 'kilo-master-bar-1kg',
    category: 'bars',
    nameEN: 'Kilo Master Bar 1kg',
    priceAED: 3650,
    weightGrams: 1000,
    purity: '999',
    dimensions: '115mm × 52mm × 17mm',
    finish: 'Artisan Cast',
    sku: 'AH-BR-003',
    descriptionEN:
      'Flagship 1-kilogram 999 fine silver bullion bar crafted for institutional and private wealth vaults.',
    images: [
      'https://images.unsplash.com/photo-1618403088890-3d9ff6f4c8b4?w=1000&q=85',
      'https://images.unsplash.com/photo-1589787168422-5765d4c3a9d1?w=1000&q=85',
      'https://images.unsplash.com/photo-1610375461246-83df859d849d?w=1000&q=85',
    ],
    isFeatured: false,
  },

  // ── MEN (3) ──────────────────────────────────────────────────────────────────
  {
    id: 'men-1',
    slug: 'silver-watch',
    category: 'men',
    nameEN: 'Silver Watch',
    priceAED: 540,
    weightGrams: 18,
    purity: '925',
    dimensions: '40mm Case',
    finish: 'Brushed & Rhodium',
    sku: 'AH-MN-001',
    descriptionEN:
      'Refined 925 sterling silver timepiece crafted with a brushed dial and polished case for everyday and evening wear.',
    images: [
      'https://ik.imagekit.io/chrommystudios/Men/Mens%20-%20Watches.png?updatedAt=1796218129526',
      'https://ik.imagekit.io/chrommystudios/Men/Mens%20-%20Watches.png?updatedAt=1796218129526',
      'https://ik.imagekit.io/chrommystudios/Men/Mens%20-%20Watches.png?updatedAt=1796218129526',
    ],
    isFeatured: true,
  },
  {
    id: 'men-2',
    slug: 'silver-buttons',
    category: 'men',
    nameEN: 'Silver Buttons',
    priceAED: 680,
    weightGrams: 34,
    purity: '925',
    dimensions: '18mm × 18mm',
    finish: 'High Polish',
    sku: 'AH-MN-002',
    descriptionEN:
      'Hand-finished solid 925 sterling silver dress buttons crafted for bespoke tailoring and formal attire.',
    images: [
      'https://ik.imagekit.io/chrommystudios/Men/Mens%20-%20Silver%20Buttons.png?updatedAt=1796218541400',
      'https://ik.imagekit.io/chrommystudios/Men/Mens%20-%20Silver%20Buttons.png?updatedAt=1796218541400',
      'https://ik.imagekit.io/chrommystudios/Men/Mens%20-%20Silver%20Buttons.png?updatedAt=1796218541400',
    ],
    isFeatured: false,
  },
  {
    id: 'men-3',
    slug: 'mens-silver-ring',
    category: 'men',
    nameEN: 'Silver Ring',
    priceAED: 820,
    weightGrams: 42,
    purity: '925',
    dimensions: '8mm Band',
    finish: 'Oxidized Satin',
    sku: 'AH-MN-003',
    descriptionEN:
      'Architectural solid 925 sterling silver signet ring with clean bevelled edges and subtle oxidized depth.',
    images: [
      'https://ik.imagekit.io/chrommystudios/Men/Mens%20-%20Rings.png?updatedAt=1796218880894',
      'https://ik.imagekit.io/chrommystudios/Men/Mens%20-%20Rings.png?updatedAt=1796218880894',
      'https://ik.imagekit.io/chrommystudios/Men/Mens%20-%20Rings.png?updatedAt=1796218880894',
    ],
    isFeatured: false,
  },

  // ── WOMEN (3) ────────────────────────────────────────────────────────────────
  {
    id: 'women-1',
    slug: 'silver-necklace',
    category: 'women',
    nameEN: 'Silver Necklace',
    priceAED: 760,
    weightGrams: 16,
    purity: '925',
    dimensions: '45cm · Pendant 16mm',
    finish: 'Mirror Rhodium',
    sku: 'AH-WM-001',
    descriptionEN:
      'Graceful 925 sterling silver necklace finished in luminous rhodium for effortless everyday and evening elegance.',
    images: [
      'https://ik.imagekit.io/chrommystudios/Women/Women%20-%20Necklace.png?updatedAt=1796219689961',
      'https://ik.imagekit.io/chrommystudios/Women/Women%20-%20Necklace.png?updatedAt=1796219689961',
      'https://ik.imagekit.io/chrommystudios/Women/Women%20-%20Necklace.png?updatedAt=1796219689961',
    ],
    isFeatured: true,
  },
  {
    id: 'women-2',
    slug: 'silver-studs',
    category: 'women',
    nameEN: 'Silver Studs',
    priceAED: 490,
    weightGrams: 11,
    purity: '925',
    dimensions: '12mm × 12mm',
    finish: 'Hand-Engraved Polish',
    sku: 'AH-WM-002',
    descriptionEN:
      'Delicate 925 sterling silver stud earrings balanced for weightless daily and evening wear.',
    images: [
      'https://ik.imagekit.io/chrommystudios/Women/Women%20-%20Studs.png?updatedAt=1796220392603',
      'https://ik.imagekit.io/chrommystudios/Women/Women%20-%20Studs.png?updatedAt=1796220392603',
      'https://ik.imagekit.io/chrommystudios/Women/Women%20-%20Studs.png?updatedAt=1796220392603',
    ],
    isFeatured: false,
  },
  {
    id: 'women-3',
    slug: 'womens-silver-ring',
    category: 'women',
    nameEN: 'Silver Ring',
    priceAED: 920,
    weightGrams: 14,
    purity: '925',
    dimensions: '4mm Band',
    finish: 'Satin & Mirror Edge',
    sku: 'AH-WM-003',
    descriptionEN:
      'Sculpted 925 sterling silver ring with contrasting satin faces and mirror-polished bevelled edges.',
    images: [
      'https://ik.imagekit.io/chrommystudios/Women/Women%20-%20Rings.png?updatedAt=1796220392991',
      'https://ik.imagekit.io/chrommystudios/Women/Women%20-%20Rings.png?updatedAt=1796220392991',
      'https://ik.imagekit.io/chrommystudios/Women/Women%20-%20Rings.png?updatedAt=1796220392991',
    ],
    isFeatured: false,
  },

  // ── POOJA (3) ────────────────────────────────────────────────────────────────
  {
    id: 'pooja-1',
    slug: 'saraswathy-statue',
    category: 'pooja',
    nameEN: 'Saraswathy Statue',
    priceAED: 1650,
    weightGrams: 110,
    purity: '999',
    dimensions: '110mm × 85mm',
    finish: 'Repoussé & Mirror',
    sku: 'AH-PJ-001',
    descriptionEN:
      'Fine silver sculpted Goddess Saraswathy devotional statue with intricate traditional iconography.',
    images: [
      'https://ik.imagekit.io/chrommystudios/Pooja/Pooja%20-%20Saraswathy%20Statue.png?updatedAt=1796221201255',
      'https://ik.imagekit.io/chrommystudios/Pooja/Pooja%20-%20Saraswathy%20Statue.png?updatedAt=1796221201255',
      'https://ik.imagekit.io/chrommystudios/Pooja/Pooja%20-%20Saraswathy%20Statue.png?updatedAt=1796221201255',
    ],
    isFeatured: true,
  },
  {
    id: 'pooja-2',
    slug: 'mahalaxmi-statue',
    category: 'pooja',
    nameEN: 'Mahalaxmi Statue',
    priceAED: 980,
    weightGrams: 95,
    purity: '999',
    dimensions: '105mm × 80mm',
    finish: 'Mirror Polish',
    sku: 'AH-PJ-002',
    descriptionEN:
      'Fine silver sculpted Goddess Mahalaxmi idol crafted for daily worship and festive occasions.',
    images: [
      'https://ik.imagekit.io/chrommystudios/Pooja/Pooja%20-%20Mahalaxmi%20statue.png?updatedAt=1796221201203',
      'https://ik.imagekit.io/chrommystudios/Pooja/Pooja%20-%20Mahalaxmi%20statue.png?updatedAt=1796221201203',
      'https://ik.imagekit.io/chrommystudios/Pooja/Pooja%20-%20Mahalaxmi%20statue.png?updatedAt=1796221201203',
    ],
    isFeatured: false,
  },
  {
    id: 'pooja-3',
    slug: 'ganesha-statue',
    category: 'pooja',
    nameEN: 'Ganesha Statue',
    priceAED: 2400,
    weightGrams: 165,
    purity: '999',
    dimensions: '110mm × 85mm',
    finish: 'Antique & Bright',
    sku: 'AH-PJ-003',
    descriptionEN:
      'Fine 999 silver sculpted Lord Ganesha devotional statue with intricate traditional detailing and velvet presentation box.',
    images: [
      'https://ik.imagekit.io/chrommystudios/Pooja/Pooja%20-%20Ganesha%20statue.png?updatedAt=1796221201222',
      'https://ik.imagekit.io/chrommystudios/Pooja/Pooja%20-%20Ganesha%20statue.png?updatedAt=1796221201222',
      'https://ik.imagekit.io/chrommystudios/Pooja/Pooja%20-%20Ganesha%20statue.png?updatedAt=1796221201222',
    ],
    isFeatured: false,
  },

  // ── NOVELTIES (3) ────────────────────────────────────────────────────────────
  {
    id: 'novelty-1',
    slug: 'silver-tumblers',
    category: 'novelties',
    nameEN: 'Silver Tumblers',
    priceAED: 850,
    weightGrams: 48,
    purity: '925',
    dimensions: '95mm × 72mm',
    finish: 'Mirror Polish',
    sku: 'AH-NV-001',
    descriptionEN:
      'Weighted 925 sterling silver tumblers crafted with a smooth mirror finish for refined hospitality and gifting.',
    images: [
      'https://ik.imagekit.io/chrommystudios/Novelties/Novelties%20-%20Tumblers.png?updatedAt=1796221650664',
      'https://ik.imagekit.io/chrommystudios/Novelties/Novelties%20-%20Tumblers.png?updatedAt=1796221650664',
      'https://ik.imagekit.io/chrommystudios/Novelties/Novelties%20-%20Tumblers.png?updatedAt=1796221650664',
    ],
    isFeatured: true,
  },
  {
    id: 'novelty-2',
    slug: 'silver-lamp',
    category: 'novelties',
    nameEN: 'Silver Lamp',
    priceAED: 640,
    weightGrams: 54,
    purity: '925',
    dimensions: '140mm × 80mm',
    finish: 'Brushed Satin',
    sku: 'AH-NV-002',
    descriptionEN:
      'Architectural sterling silver ceremonial lamp crafted with balanced proportions and luminous polish.',
    images: [
      'https://ik.imagekit.io/chrommystudios/Novelties/Novelties%20-%20Lamp.png?updatedAt=1796221922936',
      'https://ik.imagekit.io/chrommystudios/Novelties/Novelties%20-%20Lamp.png?updatedAt=1796221922936',
      'https://ik.imagekit.io/chrommystudios/Novelties/Novelties%20-%20Lamp.png?updatedAt=1796221922936',
    ],
    isFeatured: false,
  },
  {
    id: 'novelty-3',
    slug: 'silver-cups',
    category: 'novelties',
    nameEN: 'Silver Cups',
    priceAED: 2950,
    weightGrams: 220,
    purity: '925',
    dimensions: '85mm × 70mm',
    finish: 'Architectural Mirror',
    sku: 'AH-NV-003',
    descriptionEN:
      'Collector-grade solid 925 sterling silver cups crafted with refined silhouette and mirror-polished finish.',
    images: [
      'https://ik.imagekit.io/chrommystudios/Novelties/Novelties%20-%20Cups.png?updatedAt=1796222310524',
      'https://ik.imagekit.io/chrommystudios/Novelties/Novelties%20-%20Cups.png?updatedAt=1796222310524',
      'https://ik.imagekit.io/chrommystudios/Novelties/Novelties%20-%20Cups.png?updatedAt=1796222310524',
    ],
    isFeatured: false,
  },
];

export function getProductsByCategory(category: CategorySlug): Product[] {
  return products.filter((p) => p.category === category);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.isFeatured);
}

export function searchProducts(query: string): Product[] {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  return products.filter(
    (p) =>
      p.nameEN.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q)
  );
}
