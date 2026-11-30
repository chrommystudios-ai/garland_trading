import type { CategorySlug, Product } from '../types/product';

export const products: Product[] = [
  // ── COINS (3) ────────────────────────────────────────────────────────────────
  {
    id: 'coin-1',
    slug: 'dubai-skyline-silver-coin-1oz',
    category: 'coins',
    nameEN: 'Dubai Skyline Silver Coin 1oz',
    nameAR: 'عملة أفق دبي الفضية ١ أونصة',
    priceAED: 185,
    weightGrams: 31.1,
    purity: '999',
    dimensions: '39mm × 2.8mm',
    finish: 'Proof Mirror',
    sku: 'AH-CN-001',
    descriptionEN:
      'Struck in 999 fine silver with a micro-engraved Dubai skyline relief and mirror-polished field.',
    descriptionAR:
      'عملة من الفضة النقية عيار ٩٩٩ بنقش بارز لأفق دبي وتشطيب مرآتي فاخر.',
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
    nameAR: 'عملة الصقر العربي ٢ أونصة',
    priceAED: 360,
    weightGrams: 62.2,
    purity: '999',
    dimensions: '45mm × 3.8mm',
    finish: 'Satin Relief',
    sku: 'AH-CN-002',
    descriptionEN:
      'High-relief 2oz pure silver collector coin celebrating Arabian falconry with frosted feather detailing.',
    descriptionAR:
      'عملة مقتنيات بوزن أونصتين من الفضة النقية تجسد الصقر العربي بتفاصيل دقيقة.',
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
    nameAR: 'عملة تراث برج خليفة ٥ أونصة',
    priceAED: 890,
    weightGrams: 155.5,
    purity: '999',
    dimensions: '65mm × 5.2mm',
    finish: 'Antique & Proof',
    sku: 'AH-CN-003',
    descriptionEN:
      'Limited-edition 5oz exhibition medallion presented in a black lacquer vault case with numbered certificate.',
    descriptionAR:
      'ميدالية إصدار محدود بوزن ٥ أونصات في علبة فاخرة مع شهادة مرقمة.',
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
    nameAR: 'سبيكة الفضة المميزة ١٠٠ جم',
    priceAED: 420,
    weightGrams: 100,
    purity: '999',
    dimensions: '55mm × 31mm × 6.5mm',
    finish: 'Mirror Minted',
    sku: 'AH-BR-001',
    descriptionEN:
      'Precision-minted 100g investment bar sealed in tamper-evident assay packaging with serial verification.',
    descriptionAR:
      'سبيكة استثمارية بوزن ١٠٠ غرام مختومة ومغلفة بشهادة فحص ورقم تسلسلي.',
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
    nameAR: 'سبيكة الخزنة الفضية ٢٥٠ جم',
    priceAED: 990,
    weightGrams: 250,
    purity: '999',
    dimensions: '72mm × 38mm × 9mm',
    finish: 'Brushed Cast',
    sku: 'AH-BR-002',
    descriptionEN:
      'Substantial 250g cast silver bar with softened chamfered edges and deep-stamped refinery hallmark.',
    descriptionAR:
      'سبيكة فضة مصبوبة بوزن ٢٥٠ غرام بحواف مصقولة وختم نقاء عميق.',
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
    nameAR: 'سبيكة الكيلو الفاخرة ١ كجم',
    priceAED: 3650,
    weightGrams: 1000,
    purity: '999',
    dimensions: '115mm × 52mm × 17mm',
    finish: 'Artisan Cast',
    sku: 'AH-BR-003',
    descriptionEN:
      'Flagship 1-kilogram 999 fine silver bullion bar crafted for institutional and private wealth vaults.',
    descriptionAR:
      'سبيكة فضة نقية بوزن ١ كيلوغرام عيار ٩٩٩ مخصصة للمستثمرين وكبار المقتنين.',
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
    nameAR: 'أزرار أكمام فضة وأونيكس',
    priceAED: 540,
    weightGrams: 18,
    purity: '925',
    dimensions: '18mm × 18mm',
    finish: 'Brushed & Rhodium',
    sku: 'AH-MN-001',
    descriptionEN:
      'Architectural square 925 sterling silver cufflinks inlaid with matte black onyx for evening tailoring.',
    descriptionAR:
      'أزرار أكمام هندسية من الفضة الإسترلينية عيار ٩٢٥ مرصعة بحجر الأونيكس الأسود.',
    images: [
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=1000&q=85',
      'https://images.unsplash.com/photo-1603561596112-0a132b757442?w=1000&q=85',
      'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=1000&q=85',
    ],
    isFeatured: true,
  },
  {
    id: 'men-2',
    slug: 'heritage-curb-bracelet',
    category: 'men',
    nameEN: 'Heritage Curb Bracelet',
    nameAR: 'سوار فضة رجالي كلاسيكي',
    priceAED: 680,
    weightGrams: 34,
    purity: '925',
    dimensions: '21cm × 8mm',
    finish: 'High Polish',
    sku: 'AH-MN-002',
    descriptionEN:
      'Hand-finished solid 925 sterling silver curb bracelet featuring a flush-fit box clasp.',
    descriptionAR:
      'سوار رجالي متين من الفضة الإسترلينية عيار ٩٢٥ بمشبك مخفي مصقول يدوياً.',
    images: [
      'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=1000&q=85',
      'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=1000&q=85',
      'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?w=1000&q=85',
    ],
    isFeatured: false,
  },
  {
    id: 'men-3',
    slug: 'architectural-box-chain',
    category: 'men',
    nameEN: 'Architectural Box Chain',
    nameAR: 'سلسلة فضة هندسية للرجال',
    priceAED: 820,
    weightGrams: 42,
    purity: '925',
    dimensions: '55cm × 4.5mm',
    finish: 'Oxidized Satin',
    sku: 'AH-MN-003',
    descriptionEN:
      'Precision-linked Venetian box chain in heavy 925 sterling silver with subtle oxidized depth.',
    descriptionAR:
      'سلسلة فينيسية ثقيلة من الفضة الإسترلينية عيار ٩٢٥ بلمسة ساتان عصرية.',
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=1000&q=85',
      'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=1000&q=85',
      'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?w=1000&q=85',
    ],
    isFeatured: false,
  },

  // ── WOMEN (3) ────────────────────────────────────────────────────────────────
  {
    id: 'women-1',
    slug: 'crescent-solitaire-necklace',
    category: 'women',
    nameEN: 'Crescent Solitaire Necklace',
    nameAR: 'عقد الهلال الفضي النسائي',
    priceAED: 760,
    weightGrams: 16,
    purity: '925',
    dimensions: '45cm · Pendant 16mm',
    finish: 'Mirror Rhodium',
    sku: 'AH-WM-001',
    descriptionEN:
      'Minimalist crescent silhouette suspended from a fine 925 sterling chain, finished in luminous rhodium.',
    descriptionAR:
      'عقد بتصميم هلال رقيق من الفضة الإسترلينية عيار ٩٢٥ مطلي بالروديوم اللامع.',
    images: [
      'https://images.unsplash.com/photo-1515562141589-67f0d569b6c4?w=1000&q=85',
      'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=1000&q=85',
      'https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=1000&q=85',
    ],
    isFeatured: true,
  },
  {
    id: 'women-2',
    slug: 'filigree-drop-earrings',
    category: 'women',
    nameEN: 'Filigree Drop Earrings',
    nameAR: 'أقراط فضة مزخرفة متدلية',
    priceAED: 490,
    weightGrams: 11,
    purity: '925',
    dimensions: '38mm × 14mm',
    finish: 'Hand-Engraved Polish',
    sku: 'AH-WM-002',
    descriptionEN:
      'Delicate mashrabiya-inspired silver drop earrings balanced for weightless evening wear.',
    descriptionAR:
      'أقراط فضية متدلية مستوحاة من زخارف المشربية، خفيفة ومصاغة يدوياً.',
    images: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=1000&q=85',
      'https://images.unsplash.com/photo-1515562141589-67f0d569b6c4?w=1000&q=85',
      'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=1000&q=85',
    ],
    isFeatured: false,
  },
  {
    id: 'women-3',
    slug: 'sculpted-silver-bangle-set',
    category: 'women',
    nameEN: 'Sculpted Silver Bangle Set',
    nameAR: 'طقم أساور فضة منحوتة',
    priceAED: 920,
    weightGrams: 38,
    purity: '925',
    dimensions: '62mm Inner Diameter',
    finish: 'Satin & Mirror Edge',
    sku: 'AH-WM-003',
    descriptionEN:
      'Matched pair of architectural sterling silver bangles with contrasting satin faces and bevelled edges.',
    descriptionAR:
      'طقم من سوارين من الفضة الإسترلينية بتصميم منحوت وحواف عاكسة للضوء.',
    images: [
      'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=1000&q=85',
      'https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=1000&q=85',
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=1000&q=85',
    ],
    isFeatured: false,
  },

  // ── POOJA (3) ────────────────────────────────────────────────────────────────
  {
    id: 'pooja-1',
    slug: 'royal-silver-pooja-thali',
    category: 'pooja',
    nameEN: 'Royal Silver Pooja Thali',
    nameAR: 'طبق بوجا فضي ملكي',
    priceAED: 1650,
    weightGrams: 110,
    purity: '925',
    dimensions: '200mm × 18mm',
    finish: 'Repoussé & Mirror',
    sku: 'AH-PJ-001',
    descriptionEN:
      'Hand-embossed 925 sterling silver ceremonial thali featuring lotus border artistry.',
    descriptionAR:
      'طبق احتفالي من الفضة الإسترلينية عيار ٩٢٥ مزخرف يدوياً بنقوش زهرة اللوتس.',
    images: [
      'https://images.unsplash.com/photo-1584488471744-f1f3fba24f40?w=1000&q=85',
      'https://images.unsplash.com/photo-1606293926249-ed22e446d476?w=1000&q=85',
      'https://images.unsplash.com/photo-1567591370504-82b1468b04e9?w=1000&q=85',
    ],
    isFeatured: true,
  },
  {
    id: 'pooja-2',
    slug: 'lotus-twin-diya-set',
    category: 'pooja',
    nameEN: 'Lotus Twin Diya Set',
    nameAR: 'طقم مصابيح اللوتس الفضية',
    priceAED: 980,
    weightGrams: 56,
    purity: '925',
    dimensions: '75mm × 40mm (each)',
    finish: 'Mirror Polish',
    sku: 'AH-PJ-002',
    descriptionEN:
      'Matched pair of solid sterling silver lotus oil lamps crafted for daily prayer and festive illumination.',
    descriptionAR:
      'طقم من مصباحين بتصميم زهرة اللوتس من الفضة الخالصة للإضاءة الاحتفالية.',
    images: [
      'https://images.unsplash.com/photo-1606293926249-ed22e446d476?w=1000&q=85',
      'https://images.unsplash.com/photo-1584488471744-f1f3fba24f40?w=1000&q=85',
      'https://images.unsplash.com/photo-1567591370504-82b1468b04e9?w=1000&q=85',
    ],
    isFeatured: false,
  },
  {
    id: 'pooja-3',
    slug: 'lakshmi-ganesh-silver-idol',
    category: 'pooja',
    nameEN: 'Lakshmi-Ganesh Silver Idol',
    nameAR: 'تمثال لاكشمي غانيش الفضي',
    priceAED: 2400,
    weightGrams: 165,
    purity: '999',
    dimensions: '110mm × 85mm',
    finish: 'Antique & Bright',
    sku: 'AH-PJ-003',
    descriptionEN:
      'Fine 999 silver sculpted devotional idol pair with intricate traditional iconography and velvet presentation box.',
    descriptionAR:
      'تحفة روحانية منحوتة من الفضة النقية عيار ٩٩٩ في صندوق عرض فاخر.',
    images: [
      'https://images.unsplash.com/photo-1567591370504-82b1468b04e9?w=1000&q=85',
      'https://images.unsplash.com/photo-1606293926249-ed22e446d476?w=1000&q=85',
      'https://images.unsplash.com/photo-1584488471744-f1f3fba24f40?w=1000&q=85',
    ],
    isFeatured: false,
  },

  // ── NOVELTIES (3) ────────────────────────────────────────────────────────────
  {
    id: 'novelty-1',
    slug: 'executive-silver-pen',
    category: 'novelties',
    nameEN: 'Executive Silver Pen',
    nameAR: 'قلم فضة تنفيذي فاخر',
    priceAED: 850,
    weightGrams: 48,
    purity: '925',
    dimensions: '138mm × 11mm',
    finish: 'Guilloché Barley',
    sku: 'AH-NV-001',
    descriptionEN:
      'Weighted 925 sterling silver rollerball pen with engine-turned guilloché barrel and precision twist mechanism.',
    descriptionAR:
      'قلم تنفيذي من الفضة الإسترلينية عيار ٩٢٥ بنقش هندسي متقن.',
    images: [
      'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?w=1000&q=85',
      'https://images.unsplash.com/photo-1584488471744-f1f3fba24f40?w=1000&q=85',
      'https://images.unsplash.com/photo-1567591370504-82b1468b04e9?w=1000&q=85',
    ],
    isFeatured: true,
  },
  {
    id: 'novelty-2',
    slug: 'engraved-silver-card-holder',
    category: 'novelties',
    nameEN: 'Engraved Silver Card Holder',
    nameAR: 'حافظة بطاقات فضية منقوشة',
    priceAED: 640,
    weightGrams: 54,
    purity: '925',
    dimensions: '94mm × 60mm × 8mm',
    finish: 'Brushed Satin',
    sku: 'AH-NV-002',
    descriptionEN:
      'Slim architectural business card case crafted in solid sterling silver with concealed magnetic closure.',
    descriptionAR:
      'حافظة بطاقات أعمال أنيقة من الفضة الإسترلينية بإغلاق مغناطيسي مخفي.',
    images: [
      'https://images.unsplash.com/photo-1584488471744-f1f3fba24f40?w=1000&q=85',
      'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?w=1000&q=85',
      'https://images.unsplash.com/photo-1567591370504-82b1468b04e9?w=1000&q=85',
    ],
    isFeatured: false,
  },
  {
    id: 'novelty-3',
    slug: 'miniature-burj-khalifa',
    category: 'novelties',
    nameEN: 'Miniature Burj Khalifa',
    nameAR: 'مجسم برج خليفة الفضي',
    priceAED: 2950,
    weightGrams: 220,
    purity: '925',
    dimensions: '185mm × 65mm Base',
    finish: 'Architectural Mirror',
    sku: 'AH-NV-003',
    descriptionEN:
      'Collector-grade scale sculpture of Dubai’s iconic spire cast in solid 925 sterling silver on a black marble plinth.',
    descriptionAR:
      'مجسم تذكاري لبرج خليفة مصبوب من الفضة الإسترلينية عيار ٩٢٥ على قاعدة رخامية سوداء.',
    images: [
      'https://images.unsplash.com/photo-1567591370504-82b1468b04e9?w=1000&q=85',
      'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?w=1000&q=85',
      'https://images.unsplash.com/photo-1584488471744-f1f3fba24f40?w=1000&q=85',
    ],
    isFeatured: false,
  },

  // ── CUSTOM (3) ───────────────────────────────────────────────────────────────
  {
    id: 'custom-1',
    slug: 'bespoke-arabic-name-pendant',
    category: 'custom',
    nameEN: 'Bespoke Arabic Name Pendant',
    nameAR: 'قلادة اسم بالخط العربي (تصميم خاص)',
    priceAED: null,
    weightGrams: 14,
    purity: '925',
    dimensions: 'Custom · 45cm Chain',
    finish: 'Mirror or Satin',
    sku: 'AH-CS-001',
    descriptionEN:
      'Hand-drawn Diwani or Thuluth calligraphy translated into solid 925 sterling silver by our Dubai master smiths.',
    descriptionAR:
      'قلادة مصممة خصيصاً بالخط العربي الديواني أو الثلث من الفضة الإسترلينية عيار ٩٢٥.',
    images: [
      'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=1000&q=85',
      'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=1000&q=85',
      'https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=1000&q=85',
    ],
    isFeatured: false,
  },
  {
    id: 'custom-2',
    slug: 'engraved-commemorative-bar',
    category: 'custom',
    nameEN: 'Engraved Commemorative Bar',
    nameAR: 'سبيكة تذكارية محفورة حسب الطلب',
    priceAED: null,
    weightGrams: 100,
    purity: '999',
    dimensions: 'Custom Weight & Crest',
    finish: 'Mirror Proof',
    sku: 'AH-CS-002',
    descriptionEN:
      'Private-minted 999 fine silver bullion bars custom-engraved with family crests, corporate emblems, or milestone dates.',
    descriptionAR:
      'سبائك فضة نقية عيار ٩٩٩ محفورة بشعارات خاصة أو تواريخ ومناسبات مميزة.',
    images: [
      'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=1000&q=85',
      'https://images.unsplash.com/photo-1589787168422-5765d4c3a9d1?w=1000&q=85',
      'https://images.unsplash.com/photo-1610375461246-83df859d849d?w=1000&q=85',
    ],
    isFeatured: false,
  },
  {
    id: 'custom-3',
    slug: 'bespoke-signet-silver-ring',
    category: 'custom',
    nameEN: 'Bespoke Signet Silver Ring',
    nameAR: 'خاتم ختم فضي مخصص',
    priceAED: null,
    weightGrams: 18,
    purity: '925',
    dimensions: 'Bespoke Sizing',
    finish: 'Hand-Brushed',
    sku: 'AH-CS-003',
    descriptionEN:
      'Custom-proportioned signet ring in solid 925 sterling silver with optional deep seal engraving or gemstone setting.',
    descriptionAR:
      'خاتم ختم من الفضة الإسترلينية عيار ٩٢٥ مصاغ حسب المقاس مع إمكانية النقش الخاص.',
    images: [
      'https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=1000&q=85',
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=1000&q=85',
      'https://images.unsplash.com/photo-1603561596112-0a132b757442?w=1000&q=85',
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
      p.nameAR.includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q)
  );
}
