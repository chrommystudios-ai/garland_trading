import { useState, lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Award } from 'lucide-react';
import Hero from '../components/Hero';
import FeatureTile from '../components/FeatureTile';
import CategoryTile from '../components/CategoryTile';
import ProductModal from '../components/ProductModal';
import FlexCarousel from '../components/FlexCarousel';
import type { FlexCarouselItem } from '../components/FlexCarousel';
import Stack from '../components/Stack';
import { BRAND_CONFIG } from '../config/brand';
import { useScrollRestoration } from '../hooks/useScrollRestoration';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { categories } from '../data/categories';
import { getFeaturedProducts, getProductsByCategory } from '../data/products';
import { getWhatsAppLink } from '../utils/whatsapp';
import type { Product } from '../types/product';

const EASE = [0.23, 1, 0.32, 1] as const;

const ShowroomMap = lazy(() => import('../components/ShowroomMap'));

export default function Home() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [depthActive, setDepthActive] = useState(0);
  const isMobile = useMediaQuery('(max-width: 767px)');
  useScrollRestoration();

  const coinsCat = categories.find((c) => c.slug === 'coins')!;
  const barsCat = categories.find((c) => c.slug === 'bars')!;
  const smallCategories = categories.filter((c) => c.slug !== 'coins' && c.slug !== 'bars');
  const coinImage = 'https://ik.imagekit.io/chrommystudios/coin.jpeg';
  const barImage = 'https://ik.imagekit.io/chrommystudios/bar.jpeg';
  const categoryOrder = ['men', 'women', 'pooja', 'novelties', 'coins', 'bars'] as const;
  const featuredProducts = [...getFeaturedProducts()].sort(
    (a, b) => categoryOrder.indexOf(a.category) - categoryOrder.indexOf(b.category),
  );
  const featuredItems: FlexCarouselItem[] = featuredProducts.map((product) => ({
    src:
      product.category === 'coins'
        ? coinImage
        : product.category === 'bars'
          ? barImage
          : product.images[0],
    alt: product.nameEN,
    title: product.nameEN,
    subtitle: product.priceAED
      ? `AED ${product.priceAED.toLocaleString()} · ${product.purity}`
      : `Upon Request · ${product.purity}`,
  }));
  const depthItems: { image: string; alt?: string; title?: string; subtitle?: string }[] = featuredItems.map(
    (item) => ({
      image: item.src,
      alt: item.alt,
      title: item.title,
      subtitle: item.subtitle,
    }),
  );

  return (
    <div className="bg-bg-primary text-fg-primary">
      {/* 1 & 2 & 3: Hero */}
      <Hero />

      {/* 4. ROW 2: Coins & Bars Framed Cards */}
      <section id="coins-bars" aria-labelledby="coins-bars-title" className="pt-28 pb-8 md:pt-40 md:pb-12 px-[6vw] lg:px-[8vw] bg-bg-primary border-t hairline">
        <div className="mb-12 md:mb-16 text-center">
          <h2
            id="coins-bars-title"
            className="mb-5 font-[var(--font-serif)] text-3xl uppercase tracking-[0.02em] text-fg-primary sm:text-4xl md:text-5xl lg:text-6xl"
          >
            The Art of Pure Silver
          </h2>
          <p className="mx-auto max-w-xl text-sm leading-relaxed text-fg-secondary md:text-base">
            Explore our selection of silver coins and bars, crafted for those who appreciate the value of timeless silver.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-10 lg:gap-16">
          <FeatureTile category={coinsCat} />
          <FeatureTile category={barsCat} />
        </div>
      </section>

      {/* 5. ROW 3: Five Equal Tall Boxes on Beige Separated Only by Hairlines */}
      <section className="pt-[64px] pb-[120px] md:pt-[80px] md:pb-[160px] px-[6vw] lg:px-[8vw]">
        <div className="flex items-end justify-between pb-6 border-b hairline mb-4">
          <h2 className="font-[var(--font-serif)] text-4xl md:text-5xl text-fg-primary">
            The Collections
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 border-b hairline lg:divide-x lg:divide-fg-primary/12">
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
            THE HOUSE STANDARD
          </p>
          <motion.blockquote
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE }}
            className="font-[var(--font-serif)] text-4xl sm:text-5xl md:text-6xl uppercase text-fg-primary leading-[1.12]"
          >
            “Every piece begins as pure silver.”
          </motion.blockquote>

          <div className="mt-16 pt-12 border-t hairline grid grid-cols-1 sm:grid-cols-2 gap-10">
            <div className="flex flex-col items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-silver" strokeWidth={1.2} />
              <span className="text-[11px] uppercase tracking-[0.22em] text-fg-primary">
                999 Fine Silver
              </span>
            </div>
            <div className="flex flex-col items-center gap-3">
              <Award className="w-5 h-5 text-silver" strokeWidth={1.2} />
              <span className="text-[11px] uppercase tracking-[0.22em] text-fg-primary">
                Hallmark Certified
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Featured Pieces Interactive Carousel */}
      <section className="py-[120px] md:py-[160px] px-[6vw] lg:px-[8vw]">
        <div className="pb-6 border-b hairline mb-8">
          <p className="text-[11px] uppercase tracking-[0.22em] text-fg-muted mb-2">
            CURATED SELECTION
          </p>
          <h2 className="font-[var(--font-serif)] text-4xl md:text-5xl text-fg-primary">
            Featured Pieces
          </h2>
        </div>

        <div className="relative h-[520px] w-full md:h-[600px]">
          {isMobile ? (
            <div className="mx-auto h-full w-full max-w-[420px] overflow-hidden">
              <Stack
                cards={depthItems.map((item, i) => (
                  <img key={i} src={item.image} alt={item.alt ?? ''} draggable={false} />
                ))}
                layout="fan"
                visible={3}
                spread={0.34}
                depth={0.62}
                radius={2}
                tilt={26}
                threshold={80}
                speed={0.9}
                onChange={(index) => setDepthActive(index)}
                onCardClick={(index) => {
                  const product = featuredProducts[index];
                  if (product) setSelectedProduct(product);
                }}
              />
            </div>
          ) : (
            <FlexCarousel
              items={featuredItems}
              preset="liquid"
              intro="rise"
              fit="portrait"
              cardHeight={0.56}
              gap={18}
              radius={0}
              squeeze={0.18}
              dispersion={0}
              focusOnClick={false}
              captions
              onSelect={(index) => {
                const product = featuredProducts[index];
                if (product) setSelectedProduct(product);
              }}
            />
          )}
        </div>

        {isMobile && (
          <div className="mt-8 px-4 text-center">
            <div className="mb-6 flex items-center justify-center gap-3 text-[10px] uppercase tracking-[0.24em] text-fg-muted">
              <span aria-hidden className="inline-block h-px w-6 bg-current opacity-40" />
              Swipe to explore
              <span aria-hidden className="inline-block h-px w-6 bg-current opacity-40" />
            </div>
            <p className="font-[var(--font-serif)] text-2xl leading-tight text-fg-primary">
              {depthItems[depthActive]?.title}
            </p>
            {depthItems[depthActive]?.subtitle && (
              <p className="mt-3 text-[11px] uppercase tracking-[0.24em] text-fg-muted">
                {depthItems[depthActive]?.subtitle}
              </p>
            )}
          </div>
        )}
      </section>

      {/* 9. Visit the Showroom */}
      <section className="py-[120px] md:py-[160px] px-[6vw] lg:px-[8vw] border-t hairline">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-fg-muted mb-4">
                SHOWROOM · SHARJAH
              </p>
              <h2 className="font-[var(--font-serif)] text-4xl md:text-5xl text-fg-primary mb-8">
                Visit the Showroom
              </h2>

              <dl className="divide-y divide-fg-primary/12 border-y hairline text-sm">
                <div className="py-4">
                  <dt className="text-[10px] uppercase tracking-[0.22em] text-fg-muted mb-1">
                    Address
                  </dt>
                  <dd className="text-fg-primary">{BRAND_CONFIG.locationEN}</dd>
                </div>
                <div className="py-4">
                  <dt className="text-[10px] uppercase tracking-[0.22em] text-fg-muted mb-1">
                    Hours
                  </dt>
                  <dd className="text-fg-primary">{BRAND_CONFIG.hoursEN}</dd>
                </div>
                <div className="py-4">
                  <dt className="text-[10px] uppercase tracking-[0.22em] text-fg-muted mb-1">
                    Telephone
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
                className="px-6 py-3.5 border border-fg-primary text-fg-primary hover:bg-fg-primary hover:text-bg-primary transition-colors"
              >
                WhatsApp
              </a>
              <a
                href={BRAND_CONFIG.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-fg-primary maison-underline"
              >
                Directions
              </a>
            </div>
          </div>

          {/* Interactive Dark Showroom Map */}
          <div className="relative isolate lg:col-span-7 min-h-[340px] overflow-hidden border hairline bg-bg-card">
            <Suspense fallback={<div className="absolute inset-0 bg-bg-card" aria-hidden="true" />}>
              <ShowroomMap />
            </Suspense>
          </div>
        </div>
      </section>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
