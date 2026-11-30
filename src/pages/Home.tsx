import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheck, Award, Truck } from 'lucide-react';
import Hero from '../components/Hero';
import FeatureTile from '../components/FeatureTile';
import CategoryTile from '../components/CategoryTile';
import ProductModal from '../components/ProductModal';
import SilverImage from '../components/SilverImage';
import { BRAND_CONFIG } from '../config/brand';
import { useLanguage } from '../context/LanguageContext';
import { categories } from '../data/categories';
import { getFeaturedProducts, getProductsByCategory } from '../data/products';
import { getWhatsAppLink } from '../utils/whatsapp';
import type { Product } from '../types/product';

const EASE = [0.23, 1, 0.32, 1] as const;

export default function Home() {
  const { lang, t } = useLanguage();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const coinsCat = categories.find((c) => c.slug === 'coins')!;
  const barsCat = categories.find((c) => c.slug === 'bars')!;
  const smallCategories = categories.filter((c) => c.slug !== 'coins' && c.slug !== 'bars');
  const featuredProducts = getFeaturedProducts();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
      className="bg-bg-primary text-fg-primary"
    >
      {/* 1 & 2 & 3: Hero */}
      <Hero />

      {/* 4. ROW 2: Two Large Portrait Panels on Deep Navy with 2px gap */}
      <section id="coins-bars" aria-labelledby="coins-bars-title" className="bg-bg-deep p-[2px]">
        <h2 id="coins-bars-title" className="sr-only">
          {t('Coins and bars', 'العملات والسبائك')}
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[2px]">
          <FeatureTile category={coinsCat} />
          <FeatureTile category={barsCat} />
        </div>
      </section>

      {/* 5. ROW 3: Five Equal Tall Boxes on Beige Separated Only by Hairlines */}
      <section className="py-[120px] md:py-[160px] px-[6vw] lg:px-[8vw]">
        <div className="flex items-end justify-between pb-6 border-b hairline mb-4">
          <h2 className="font-[var(--font-serif)] text-4xl md:text-5xl text-fg-primary">
            {t('The Collections', 'المجموعات')}
          </h2>
          <span className="text-[11px] uppercase tracking-[0.22em] text-fg-muted">
            01 — 05
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-5 border-b hairline lg:divide-x lg:divide-fg-primary/12">
          {smallCategories.map((cat) => (
            <CategoryTile
              key={cat.slug}
              category={cat}
              count={getProductsByCategory(cat.slug).length}
            />
          ))}
        </div>
      </section>

      {/* 6. Heritage Strip */}
      <section className="py-[100px] md:py-[140px] px-[6vw] lg:px-[8vw] border-y hairline bg-bg-soft">
        <div className="max-w-4xl mx-auto text-center">
          <p className="mb-8 text-[10px] uppercase tracking-[0.28em] text-fg-muted">
            {t('THE HOUSE STANDARD', 'معيار الدار')}
          </p>
          <motion.blockquote
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE }}
            className="font-[var(--font-serif)] text-4xl sm:text-5xl md:text-6xl uppercase text-fg-primary leading-[1.12]"
          >
            {t('“Every piece begins as pure silver.”', '«كل قطعة تبدأ كفضة نقية.»')}
          </motion.blockquote>

          <div className="mt-16 pt-12 border-t hairline grid grid-cols-1 sm:grid-cols-3 gap-10">
            <div className="flex flex-col items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-silver" strokeWidth={1.2} />
              <span className="text-[11px] uppercase tracking-[0.22em] text-fg-primary">
                {t('999 Fine Silver', 'فضة نقية ٩٩٩')}
              </span>
            </div>
            <div className="flex flex-col items-center gap-3">
              <Award className="w-5 h-5 text-silver" strokeWidth={1.2} />
              <span className="text-[11px] uppercase tracking-[0.22em] text-fg-primary">
                {t('Hallmark Certified', 'مختومة ومعتمدة')}
              </span>
            </div>
            <div className="flex flex-col items-center gap-3">
              <Truck className="w-5 h-5 text-silver" strokeWidth={1.2} />
              <span className="text-[11px] uppercase tracking-[0.22em] text-fg-primary">
                {t('Insured Delivery', 'توصيل مؤمّن')}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Featured Pieces Horizontal Scroll Row */}
      <section className="py-[120px] md:py-[160px] px-[6vw] lg:px-[8vw]">
        <div className="flex items-end justify-between pb-6 border-b hairline mb-12">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-fg-muted mb-2">
              {t('CURATED SELECTION', 'اختيارات الدار')}
            </p>
            <h2 className="font-[var(--font-serif)] text-4xl md:text-5xl text-fg-primary">
              {t('Featured Pieces', 'قطع مختارة')}
            </h2>
          </div>
          <span className="text-[11px] uppercase tracking-[0.22em] text-fg-muted">
            {t('Scroll', 'مرر')} &rarr;
          </span>
        </div>

        <div className="flex gap-8 overflow-x-auto snap-x snap-mandatory pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {featuredProducts.map((product, index) => (
            <article
              key={product.id}
              onClick={() => setSelectedProduct(product)}
              className="group w-[78vw] sm:w-[320px] md:w-[360px] shrink-0 snap-start cursor-pointer"
            >
              <div className="aspect-[3/4] w-full overflow-hidden border hairline bg-bg-card">
                <SilverImage
                  src={product.images[0]}
                  alt={lang === 'ar' ? product.nameAR : product.nameEN}
                  className="group-hover:scale-[1.04]"
                />
              </div>
              <div className="pt-5 flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-fg-muted">
                    {String(index + 1).padStart(2, '0')} · {product.category}
                  </p>
                  <h3 className="mt-2 truncate font-[var(--font-serif)] text-lg uppercase text-fg-primary maison-underline">
                    {lang === 'ar' ? product.nameAR : product.nameEN}
                  </h3>
                </div>
                <span className="pt-6 text-[11px] uppercase tracking-[0.22em] text-fg-primary shrink-0">
                  {product.priceAED ? `AED ${product.priceAED.toLocaleString()}` : t('Upon Request', 'عند الطلب')}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 8. Custom Commission Split Section */}
      <section className="border-t hairline-dark bg-bg-deep">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="relative lg:col-span-6 h-[55vh] lg:h-[75vh] overflow-hidden">
            <motion.div
              initial={{ clipPath: 'inset(100% 0 0 0)' }}
              whileInView={{ clipPath: 'inset(0% 0 0 0)' }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: EASE }}
              className="w-full h-full"
            >
              <img
                src="https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=1400&q=85"
                alt="Craftsman engraving silver"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </motion.div>
            <div
              className="pointer-events-none absolute inset-0 bg-bg-deep/20"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-4 border border-fg-on-dark/20 md:inset-6"
              aria-hidden="true"
            />
          </div>

          <div className="lg:col-span-6 px-[6vw] lg:px-[8vw] py-16 lg:py-24 flex flex-col justify-center">
            <p className="text-[11px] uppercase tracking-[0.22em] text-fg-on-dark/75 mb-5">
              {t('BESPOKE ATELIER', 'تصميم خاص')}
            </p>
            <h2 className="font-[var(--font-serif)] text-5xl md:text-6xl lg:text-7xl text-fg-on-dark leading-[0.98]">
              {t('Made for you alone', 'صُنع لك وحدك')}
            </h2>
            <p className="text-sm text-fg-on-dark/80 mt-6 max-w-md leading-relaxed">
              {t(
                'From hand-lettered Arabic calligraphy pendants to privately minted commemorative bars, our Dubai silversmiths shape your commission from raw 999 bullion.',
                'من قلائد الخط العربي إلى السبائك التذكارية المحفورة، يصيغ حرفيونا في دبي طلبك من الفضة النقية.'
              )}
            </p>
            <div className="mt-10">
              <Link
                to="/custom"
                className="text-[11px] uppercase tracking-[0.22em] text-fg-on-dark maison-underline"
              >
                {t('Begin a Commission', 'ابدأ تصميماً خاصاً')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Visit the Showroom */}
      <section className="py-[120px] md:py-[160px] px-[6vw] lg:px-[8vw] border-t hairline">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-fg-muted mb-4">
                {t('SHOWROOM · DUBAI', 'صالة العرض · دبي')}
              </p>
              <h2 className="font-[var(--font-serif)] text-4xl md:text-5xl text-fg-primary mb-8">
                {t('Visit the Showroom', 'زيارة صالة العرض')}
              </h2>

              <dl className="divide-y divide-fg-primary/12 border-y hairline text-sm">
                <div className="py-4">
                  <dt className="text-[10px] uppercase tracking-[0.22em] text-fg-muted mb-1">
                    {t('Address', 'العنوان')}
                  </dt>
                  <dd className="text-fg-primary">{t(BRAND_CONFIG.locationEN, BRAND_CONFIG.locationAR)}</dd>
                </div>
                <div className="py-4">
                  <dt className="text-[10px] uppercase tracking-[0.22em] text-fg-muted mb-1">
                    {t('Hours', 'ساعات العمل')}
                  </dt>
                  <dd className="text-fg-primary">{t(BRAND_CONFIG.hoursEN, BRAND_CONFIG.hoursAR)}</dd>
                </div>
                <div className="py-4">
                  <dt className="text-[10px] uppercase tracking-[0.22em] text-fg-muted mb-1">
                    {t('Telephone', 'الهاتف')}
                  </dt>
                  <dd className="text-fg-primary">{BRAND_CONFIG.phoneDisplay}</dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 flex items-center gap-6 text-[11px] uppercase tracking-[0.22em]">
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 border border-fg-primary text-fg-primary hover:bg-accent-blue hover:text-fg-on-dark transition-colors"
              >
                {t('WhatsApp Concierge', 'تواصل عبر واتساب')}
              </a>
              <a
                href={BRAND_CONFIG.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-fg-primary maison-underline"
              >
                {t('Directions', 'الاتجاهات')}
              </a>
            </div>
          </div>

          {/* Minimal Beige Map Block */}
          <div className="relative lg:col-span-7 min-h-[340px] bg-bg-card border hairline flex flex-col items-center justify-center p-10 text-center overflow-hidden">
            <div
              className="pointer-events-none absolute inset-10 border hairline"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute left-1/2 top-0 h-full w-px bg-fg-primary/10"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-fg-primary/10"
              aria-hidden="true"
            />
            <div className="relative z-10 bg-bg-card px-8 py-6">
              <p className="text-[10px] uppercase tracking-[0.25em] text-fg-muted mb-2">
                25.1565° N, 55.2073° E
              </p>
              <p className="font-[var(--font-serif)] text-3xl uppercase text-fg-primary">
                {t('Dubai, United Arab Emirates', 'دبي، الإمارات العربية المتحدة')}
              </p>
            </div>
          </div>
        </div>
      </section>

      <ProductModal
        product={selectedProduct}
        categoryProducts={featuredProducts}
        onSelectProduct={setSelectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </motion.div>
  );
}
