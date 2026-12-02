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
    slug: 'obsidian-silver-cufflinks',
    category: 'men',
    nameEN: 'Obsidian Silver Cufflinks',
    priceAED: 540,
    weightGrams: 18,
    purity: '925',
    dimensions: '18mm × 18mm',
    finish: 'Brushed & Rhodium',
    sku: 'AH-MN-001',
    descriptionEN:
      'Architectural square 925 sterling silver cufflinks inlaid with matte black onyx for evening tailoring.',
    images: [
      'https://ik.imagekit.io/chrommystudios/Men/Mens%20-%20Watches.png?updatedAt=1796218129526',
      'https://ik.imagekit.io/chrommystudios/Men/Mens%20-%20Watches.png?updatedAt=1796218129526',
      'https://ik.imagekit.io/chrommystudios/Men/Mens%20-%20Watches.png?updatedAt=1796218129526',
    ],
    isFeatured: true,
  },
  {
    id: 'men-2',
    slug: 'heritage-curb-bracelet',
    category: 'men',
    nameEN: 'Heritage Curb Bracelet',
    priceAED: 680,
    weightGrams: 34,
    purity: '925',
    dimensions: '21cm × 8mm',
    finish: 'High Polish',
    sku: 'AH-MN-002',
    descriptionEN:
      'Hand-finished solid 925 sterling silver curb bracelet featuring a flush-fit box clasp.',
    images: [
      'https://ik.imagekit.io/chrommystudios/Men/Mens%20-%20Silver%20Buttons.png?updatedAt=1796218541400',
      'https://ik.imagekit.io/chrommystudios/Men/Mens%20-%20Silver%20Buttons.png?updatedAt=1796218541400',
      'https://ik.imagekit.io/chrommystudios/Men/Mens%20-%20Silver%20Buttons.png?updatedAt=1796218541400',
    ],
    isFeatured: false,
  },
  {
    id: 'men-3',
    slug: 'architectural-box-chain',
    category: 'men',
    nameEN: 'Architectural Box Chain',
    priceAED: 820,
    weightGrams: 42,
    purity: '925',
    dimensions: '55cm × 4.5mm',
    finish: 'Oxidized Satin',
    sku: 'AH-MN-003',
    descriptionEN:
      'Precision-linked Venetian box chain in heavy 925 sterling silver with subtle oxidized depth.',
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
    slug: 'crescent-solitaire-necklace',
    category: 'women',
    nameEN: 'Crescent Solitaire Necklace',
    priceAED: 760,
    weightGrams: 16,
    purity: '925',
    dimensions: '45cm · Pendant 16mm',
    finish: 'Mirror Rhodium',
    sku: 'AH-WM-001',
    descriptionEN:
      'Minimalist crescent silhouette suspended from a fine 925 sterling chain, finished in luminous rhodium.',
    images: [
      'https://ik.imagekit.io/chrommystudios/Women/Women%20-%20Necklace.png?updatedAt=1796219689961',
      'https://ik.imagekit.io/chrommystudios/Women/Women%20-%20Necklace.png?updatedAt=1796219689961',
      'https://ik.imagekit.io/chrommystudios/Women/Women%20-%20Necklace.png?updatedAt=1796219689961',
    ],
    isFeatured: true,
  },
  {
    id: 'women-2',
    slug: 'filigree-drop-earrings',
    category: 'women',
    nameEN: 'Filigree Drop Earrings',
    priceAED: 490,
    weightGrams: 11,
    purity: '925',
    dimensions: '38mm × 14mm',
    finish: 'Hand-Engraved Polish',
    sku: 'AH-WM-002',
    descriptionEN:
      'Delicate mashrabiya-inspired silver drop earrings balanced for weightless evening wear.',
    images: [
      'https://ik.imagekit.io/chrommystudios/Women/Women%20-%20Studs.png?updatedAt=1796220392603',
      'https://ik.imagekit.io/chrommystudios/Women/Women%20-%20Studs.png?updatedAt=1796220392603',
      'https://ik.imagekit.io/chrommystudios/Women/Women%20-%20Studs.png?updatedAt=1796220392603',
    ],
    isFeatured: false,
  },
  {
    id: 'women-3',
    slug: 'sculpted-silver-bangle-set',
    category: 'women',
    nameEN: 'Sculpted Silver Bangle Set',
    priceAED: 920,
    weightGrams: 38,
    purity: '925',
    dimensions: '62mm Inner Diameter',
    finish: 'Satin & Mirror Edge',
    sku: 'AH-WM-003',
    descriptionEN:
      'Matched pair of architectural sterling silver bangles with contrasting satin faces and bevelled edges.',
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
    slug: 'royal-silver-pooja-thali',
    category: 'pooja',
    nameEN: 'Royal Silver Pooja Thali',
    priceAED: 1650,
    weightGrams: 110,
    purity: '925',
    dimensions: '200mm × 18mm',
    finish: 'Repoussé & Mirror',
    sku: 'AH-PJ-001',
    descriptionEN:
      'Hand-embossed 925 sterling silver ceremonial thali featuring lotus border artistry.',
    images: [
      'https://ik.imagekit.io/chrommystudios/Pooja/Pooja%20-%20Saraswathy%20Statue.png?updatedAt=1796221201255',
      'https://ik.imagekit.io/chrommystudios/Pooja/Pooja%20-%20Saraswathy%20Statue.png?updatedAt=1796221201255',
      'https://ik.imagekit.io/chrommystudios/Pooja/Pooja%20-%20Saraswathy%20Statue.png?updatedAt=1796221201255',
    ],
    isFeatured: true,
  },
  {
    id: 'pooja-2',
    slug: 'lotus-twin-diya-set',
    category: 'pooja',
    nameEN: 'Lotus Twin Diya Set',
    priceAED: 980,
    weightGrams: 56,
    purity: '925',
    dimensions: '75mm × 40mm (each)',
    finish: 'Mirror Polish',
    sku: 'AH-PJ-002',
    descriptionEN:
      'Matched pair of solid sterling silver lotus oil lamps crafted for daily prayer and festive illumination.',
    images: [
      'https://ik.imagekit.io/chrommystudios/Pooja/Pooja%20-%20Mahalaxmi%20statue.png?updatedAt=1796221201203',
      'https://ik.imagekit.io/chrommystudios/Pooja/Pooja%20-%20Mahalaxmi%20statue.png?updatedAt=1796221201203',
      'https://ik.imagekit.io/chrommystudios/Pooja/Pooja%20-%20Mahalaxmi%20statue.png?updatedAt=1796221201203',
    ],
    isFeatured: false,
  },
  {
    id: 'pooja-3',
    slug: 'lakshmi-ganesh-silver-idol',
    category: 'pooja',
    nameEN: 'Lakshmi-Ganesh Silver Idol',
    priceAED: 2400,
    weightGrams: 165,
    purity: '999',
    dimensions: '110mm × 85mm',
    finish: 'Antique & Bright',
    sku: 'AH-PJ-003',
    descriptionEN:
      'Fine 999 silver sculpted devotional idol pair with intricate traditional iconography and velvet presentation box.',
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
    slug: 'executive-silver-pen',
    category: 'novelties',
    nameEN: 'Executive Silver Pen',
    priceAED: 850,
    weightGrams: 48,
    purity: '925',
    dimensions: '138mm × 11mm',
    finish: 'Guilloché Barley',
    sku: 'AH-NV-001',
    descriptionEN:
      'Weighted 925 sterling silver rollerball pen with engine-turned guilloché barrel and precision twist mechanism.',
    images: [
      'https://ik.imagekit.io/chrommystudios/Novelties/Novelties%20-%20Tumblers.png?updatedAt=1796221650664',
      'https://ik.imagekit.io/chrommystudios/Novelties/Novelties%20-%20Tumblers.png?updatedAt=1796221650664',
      'https://ik.imagekit.io/chrommystudios/Novelties/Novelties%20-%20Tumblers.png?updatedAt=1796221650664',
    ],
    isFeatured: true,
  },
  {
    id: 'novelty-2',
    slug: 'engraved-silver-card-holder',
    category: 'novelties',
    nameEN: 'Engraved Silver Card Holder',
    priceAED: 640,
    weightGrams: 54,
    purity: '925',
    dimensions: '94mm × 60mm × 8mm',
    finish: 'Brushed Satin',
    sku: 'AH-NV-002',
    descriptionEN:
      'Slim architectural business card case crafted in solid sterling silver with concealed magnetic closure.',
    images: [
      'https://ik.imagekit.io/chrommystudios/Novelties/Novelties%20-%20Lamp.png?updatedAt=1796221922936',
      'https://ik.imagekit.io/chrommystudios/Novelties/Novelties%20-%20Lamp.png?updatedAt=1796221922936',
      'https://ik.imagekit.io/chrommystudios/Novelties/Novelties%20-%20Lamp.png?updatedAt=1796221922936',
    ],
    isFeatured: false,
  },
  {
    id: 'novelty-3',
    slug: 'miniature-burj-khalifa',
    category: 'novelties',
    nameEN: 'Miniature Burj Khalifa',
    priceAED: 2950,
    weightGrams: 220,
    purity: '925',
    dimensions: '185mm × 65mm Base',
    finish: 'Architectural Mirror',
    sku: 'AH-NV-003',
    descriptionEN:
      'Collector-grade scale sculpture of Dubai’s iconic spire cast in solid 925 sterling silver on a black marble plinth.',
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
