import { useState, useMemo, lazy, Suspense } from 'react';
import Hero from '../components/Hero';
import CategoryTile from '../components/CategoryTile';
import PageBackground from '../components/PageBackground';
import ProductModal from '../components/ProductModal';
import FlexCarousel from '../components/FlexCarousel';
import type { FlexCarouselItem } from '../components/FlexCarousel';
import Stack from '../components/Stack';
import { BRAND_CONFIG } from '../config/brand';
import { useScrollRestoration } from '../hooks/useScrollRestoration';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { categories } from '../data/categories';
import {
  formatWeightGrams,
  getFeaturedProducts,
  getProductsByCategory,
} from '../data/products';
import { getWhatsAppLink } from '../utils/whatsapp';
import type { Product } from '../types/product';

const ShowroomMap = lazy(() => import('../components/ShowroomMap'));

export default function Home() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [depthActive, setDepthActive] = useState(0);
  const isMobile = useMediaQuery('(max-width: 767px)');
  useScrollRestoration();

  const featuredProducts = useMemo(() => getFeaturedProducts(), []);

  const featuredItems: FlexCarouselItem[] = useMemo(
    () =>
      featuredProducts.map((product) => {
        const weightLabel = formatWeightGrams(product.weightGrams);
        return {
          src: product.images[0],
          alt: product.nameEN,
          title: product.nameEN,
          subtitle: weightLabel
            ? `${weightLabel} · ${product.purity} Silver`
            : `${product.subcategoryLabel} · ${product.purity} Silver`,
        };
      }),
    [featuredProducts]
  );

  const depthItems = useMemo(
    () =>
      featuredItems.map((item) => ({
        image: item.src,
        alt: item.alt,
        title: item.title,
        subtitle: item.subtitle,
      })),
    [featuredItems]
  );

  return (
    <div className="bg-bg-primary text-fg-primary">
      {/* 1. Hero (clean /hero.webp with no overlay) */}
      <Hero />

      {/* 2. Collections (Kids only) */}
      <section
        id="kids-collection"
        aria-labelledby="kids-collection-title"
        className="relative overflow-hidden pt-28 pb-[120px] md:pt-40 md:pb-[160px] px-[6vw] lg:px-[8vw] bg-bg-primary border-t hairline"
      >
        <PageBackground variant="luminous" surface="primary" opacityClassName="opacity-75" />

        <div className="relative z-10">
          <div className="pb-8 border-b hairline mb-4">
            <p className="text-[11px] uppercase tracking-[0.22em] text-fg-muted mb-3">
              925 STERLING SILVER
            </p>
            <h2
              id="kids-collection-title"
              className="font-[var(--font-serif)] text-4xl sm:text-5xl md:text-6xl uppercase tracking-[0.02em] text-fg-primary"
            >
              The Collections
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-b hairline">
            {categories.map((cat) => (
              <CategoryTile
                key={cat.slug}
                category={cat}
                count={getProductsByCategory(cat.slug).length}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Featured Pieces Interactive Carousel */}
      <section
        aria-labelledby="featured-pieces-title"
        className="relative overflow-hidden py-[120px] md:py-[160px] px-[6vw] lg:px-[8vw] border-t hairline bg-bg-primary"
      >
        <PageBackground variant="gradient" surface="primary" opacityClassName="opacity-75" />

        <div className="relative z-10">
          <div className="pb-6 border-b hairline mb-8">
            <p className="text-[11px] uppercase tracking-[0.22em] text-fg-muted mb-2">
              CURATED SELECTION
            </p>
            <h2
              id="featured-pieces-title"
              className="font-[var(--font-serif)] text-4xl md:text-5xl text-fg-primary"
            >
              Featured Pieces
            </h2>
          </div>

          <div className="relative h-[520px] w-full md:h-[600px]">
            {isMobile ? (
              <div className="mx-auto h-full w-full max-w-[420px] overflow-hidden">
                <Stack
                  cards={depthItems.map((item) => (
                    <img
                      key={item.image}
                      src={item.image}
                      alt={item.alt ?? ''}
                      decoding="async"
                      draggable={false}
                    />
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

          {isMobile && depthItems[depthActive] && (
            <div className="mt-8 px-4 text-center">
              <div className="mb-6 flex items-center justify-center gap-3 text-[10px] uppercase tracking-[0.24em] text-fg-muted">
                <span aria-hidden="true" className="inline-block h-px w-6 bg-current opacity-40" />
                Swipe to explore
                <span aria-hidden="true" className="inline-block h-px w-6 bg-current opacity-40" />
              </div>
              <p className="font-[var(--font-serif)] text-2xl leading-tight text-fg-primary">
                {depthItems[depthActive].title}
              </p>
              {depthItems[depthActive].subtitle && (
                <p className="mt-3 text-[11px] uppercase tracking-[0.24em] text-fg-muted">
                  {depthItems[depthActive].subtitle}
                </p>
              )}
            </div>
          )}
        </div>
      </section>

      {/* 4. Visit the Showroom */}
      <section
        aria-labelledby="showroom-title"
        className="relative overflow-hidden py-[120px] md:py-[160px] px-[6vw] lg:px-[8vw] border-t hairline bg-bg-primary"
      >
        <PageBackground variant="ribbons" surface="primary" opacityClassName="opacity-65" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-fg-muted mb-4">
                SHOWROOM · SHARJAH
              </p>
              <h2
                id="showroom-title"
                className="font-[var(--font-serif)] text-4xl md:text-5xl text-fg-primary mb-8"
              >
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
