import { useState, useMemo, useEffect, useRef } from 'react';
import { useLocation, useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronDown, Check, LayoutGrid, Grid3x3 } from 'lucide-react';
import Breadcrumb from '../components/Breadcrumb';
import type { BreadcrumbItem } from '../components/Breadcrumb';
import CategoryTile from '../components/CategoryTile';
import PageBackground from '../components/PageBackground';
import type { BackgroundVariant } from '../components/PageBackground';
import ProductCard from '../components/ProductCard';
import type { ProductView } from '../components/ProductCard';
import ProductModal from '../components/ProductModal';
import NotFound from './NotFound';
import { scrollToInstant } from '../hooks/useLenisScroll';
import {
  getSubcategoryBySlug,
  isKidsSubcategorySlug,
  kidsSubcategories,
} from '../data/categories';
import {
  getProductById,
  getProductsByCategory,
  getProductsBySubcategory,
} from '../data/products';
import type { KidsSubcategorySlug, Product, SortOption } from '../types/product';

interface LocationState {
  selectedProductId?: string;
}

const SUBCATEGORY_BACKGROUNDS: Record<KidsSubcategorySlug, BackgroundVariant> = {
  'baby-bangles': 'ribbons',
  'baby-bracelets': 'gradient',
  'baby-kaappu': 'luminous',
  'baby-kada': 'ribbons',
  'baby-payal': 'gradient',
};

const SORT_OPTIONS: readonly { value: SortOption; label: string }[] = [
  { value: 'featured', label: 'Curated' },
  { value: 'weight-asc', label: 'Weight: Light to Heavy' },
  { value: 'weight-desc', label: 'Weight: Heavy to Light' },
  { value: 'name-asc', label: 'Name: A–Z' },
];

const VIEW_OPTIONS: readonly { value: ProductView; Icon: typeof Grid3x3; label: string }[] = [
  { value: 'medium', Icon: Grid3x3, label: 'Medium view' },
  { value: 'large', Icon: LayoutGrid, label: 'Large view' },
];

export default function CategoryPage() {
  const { subcategory: subcategoryParam } = useParams<{ subcategory?: string }>();
  const location = useLocation();
  const state = location.state as LocationState | null;

  const activeSubcategory = useMemo(() => {
    if (subcategoryParam === undefined) return null;
    if (!isKidsSubcategorySlug(subcategoryParam)) return undefined;
    return getSubcategoryBySlug(subcategoryParam);
  }, [subcategoryParam]);

  const allKidsProducts = useMemo(() => getProductsByCategory('kids'), []);

  const subcategoryCounts = useMemo(() => {
    const counts: Record<KidsSubcategorySlug, number> = {
      'baby-bangles': 0,
      'baby-bracelets': 0,
      'baby-kaappu': 0,
      'baby-kada': 0,
      'baby-payal': 0,
    };
    for (const product of allKidsProducts) {
      counts[product.subcategory] += 1;
    }
    return counts;
  }, [allKidsProducts]);

  const rawProducts = useMemo(() => {
    if (!activeSubcategory) return [];
    return getProductsBySubcategory(activeSubcategory.slug);
  }, [activeSubcategory]);

  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [view, setView] = useState<ProductView>('medium');
  const [sortOpen, setSortOpen] = useState(false);
  const sortRef = useRef<HTMLDivElement>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(() => {
    if (!state?.selectedProductId) return null;
    return getProductById(state.selectedProductId) ?? null;
  });

  useEffect(() => {
    scrollToInstant(0);
  }, [subcategoryParam]);

  useEffect(() => {
    if (!sortOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (sortRef.current && !sortRef.current.contains(event.target as Node)) {
        setSortOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSortOpen(false);
    };
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [sortOpen]);

  const sortedProducts = useMemo(() => {
    const list = [...rawProducts];
    switch (sortBy) {
      case 'weight-asc':
        return list.sort((a, b) => {
          const diff = (a.weightGrams ?? Infinity) - (b.weightGrams ?? Infinity);
          return diff !== 0 ? diff : a.nameEN.localeCompare(b.nameEN);
        });
      case 'weight-desc':
        return list.sort((a, b) => {
          const diff = (b.weightGrams ?? -1) - (a.weightGrams ?? -1);
          return diff !== 0 ? diff : a.nameEN.localeCompare(b.nameEN);
        });
      case 'name-asc':
        return list.sort((a, b) => a.nameEN.localeCompare(b.nameEN));
      default:
        return list;
    }
  }, [rawProducts, sortBy]);

  if (subcategoryParam !== undefined && !activeSubcategory) {
    return <NotFound />;
  }

  // Kids categories overview (/kids)
  if (!activeSubcategory) {
    return (
      <div className="relative text-fg-primary min-h-screen pt-24 pb-24 px-[6vw] lg:px-[8vw]">
        <PageBackground variant="luminous" mode="fixed" opacityClassName="opacity-70" />

        <div className="relative z-10">
          <Breadcrumb
            items={[
              { label: 'Home', href: '/' },
              { label: 'Kids' },
            ]}
          />

          <div className="pt-12 pb-12 md:pb-16 border-b hairline">
            <h1 className="font-[var(--font-serif)] text-4xl sm:text-6xl md:text-7xl text-fg-primary leading-none">
              Kids
            </h1>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 border-b hairline lg:divide-x lg:divide-fg-primary/12">
            {kidsSubcategories.map((sub) => (
              <CategoryTile
                key={sub.slug}
                category={sub}
                to={`/kids/${sub.slug}`}
                count={subcategoryCounts[sub.slug]}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Kids subcategory product listing (/kids/:subcategory)
  const backgroundVariant: BackgroundVariant = SUBCATEGORY_BACKGROUNDS[activeSubcategory.slug];
  const activeSortLabel = SORT_OPTIONS.find((option) => option.value === sortBy)?.label ?? 'Curated';

  const breadcrumbItems: BreadcrumbItem[] = [
    { label: 'Home', href: '/' },
    { label: 'Kids', href: '/kids' },
    { label: activeSubcategory.nameEN },
  ];

  const otherSubcategories = kidsSubcategories.filter((sub) => sub.slug !== activeSubcategory.slug);

  return (
    <div className="relative text-fg-primary min-h-screen pt-24 pb-24 px-[6vw] lg:px-[8vw]">
      <PageBackground variant={backgroundVariant} mode="fixed" opacityClassName="opacity-70" />

      <div className="relative z-10">
        {/* Breadcrumb */}
        <Breadcrumb items={breadcrumbItems} />

        {/* Header */}
        <div className="pt-12 pb-12 md:pb-16 border-b hairline">
          <h1 className="font-[var(--font-serif)] text-4xl sm:text-6xl md:text-7xl text-fg-primary leading-none">
            {activeSubcategory.nameEN}
          </h1>
        </div>

        {/* Hairline Sort & View Control */}
        <div className="py-5 border-b hairline flex flex-wrap items-center justify-between gap-4 text-[11px] uppercase tracking-[0.22em] text-fg-muted">
          <span>
            {sortedProducts.length} {sortedProducts.length === 1 ? 'piece' : 'pieces'}
          </span>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1" role="group" aria-label="Grid view">
              {VIEW_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={view === option.value}
                  aria-label={option.label}
                  title={option.label}
                  onClick={() => setView(option.value)}
                  className={`flex h-8 w-8 items-center justify-center border transition-colors cursor-pointer ${
                    view === option.value
                      ? 'border-fg-primary text-fg-primary'
                      : 'border-transparent text-fg-muted hover:text-fg-primary'
                  }`}
                >
                  <option.Icon className="h-4 w-4" strokeWidth={1.3} aria-hidden="true" />
                </button>
              ))}
            </div>

            <div className="relative flex items-center gap-3" ref={sortRef}>
              <span id="maison-sort-label">Sort:</span>
              <button
                type="button"
                aria-labelledby="maison-sort-label"
                aria-haspopup="listbox"
                aria-expanded={sortOpen}
                onClick={() => setSortOpen((open) => !open)}
                className="inline-flex items-center gap-2 py-1 text-[11px] uppercase tracking-[0.18em] text-fg-primary transition-colors hover:text-accent-blue cursor-pointer"
              >
                <span>{activeSortLabel}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-fg-muted transition-transform duration-200 ${
                    sortOpen ? 'rotate-180' : ''
                  }`}
                  strokeWidth={1.4}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence>
                {sortOpen && (
                  <motion.ul
                    role="listbox"
                    aria-labelledby="maison-sort-label"
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.16 }}
                    className="absolute end-0 top-full z-30 mt-2 min-w-[240px] border hairline bg-bg-card py-1 shadow-[0_24px_60px_rgba(4,12,31,0.65)]"
                  >
                    {SORT_OPTIONS.map((option) => {
                      const selected = option.value === sortBy;
                      return (
                        <li key={option.value} role="option" aria-selected={selected}>
                          <button
                            type="button"
                            onClick={() => {
                              setSortBy(option.value);
                              setSortOpen(false);
                            }}
                            className={`flex w-full items-center justify-between gap-4 px-4 py-2.5 text-start text-[11px] uppercase tracking-[0.18em] transition-colors duration-150 cursor-pointer hover:bg-bg-soft ${
                              selected ? 'text-fg-primary' : 'text-fg-muted hover:text-fg-primary'
                            }`}
                          >
                            <span>{option.label}</span>
                            {selected && (
                              <Check
                                className="w-3.5 h-3.5 text-accent-blue shrink-0"
                                strokeWidth={1.5}
                                aria-hidden="true"
                              />
                            )}
                          </button>
                        </li>
                      );
                    })}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div
          className={`pt-14 pb-10 grid items-start ${
            view === 'medium'
              ? 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8'
              : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-14'
          }`}
        >
          {sortedProducts.map((product) => (
            <div key={product.id}>
              <ProductCard product={product} onSelect={setSelectedProduct} view={view} />
            </div>
          ))}
        </div>

        {/* Explore Other Kids Subcategories */}
        <section className="mt-24 pt-12 border-t hairline">
          <p className="text-[11px] uppercase tracking-[0.22em] text-fg-muted mb-8">
            Explore other Kids categories
          </p>
          <div className="flex flex-wrap gap-x-10 gap-y-5">
            {otherSubcategories.map((sub) => (
              <Link
                key={sub.slug}
                to={`/kids/${sub.slug}`}
                className="group inline-flex items-center gap-2 font-[var(--font-serif)] text-2xl uppercase text-fg-primary"
              >
                <span className="maison-underline">{sub.nameEN}</span>
                <ArrowRight
                  className="w-4 h-4 text-fg-muted group-hover:translate-x-1 transition-transform"
                  strokeWidth={1.2}
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </section>
      </div>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
