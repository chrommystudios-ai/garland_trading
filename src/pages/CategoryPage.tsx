import { useState, useMemo, useEffect, useRef } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronDown, Check, List, LayoutGrid, Grid3x3 } from 'lucide-react';
import Breadcrumb from '../components/Breadcrumb';
import ProductCard from '../components/ProductCard';
import type { ProductView } from '../components/ProductCard';
import ProductModal from '../components/ProductModal';
import { scrollToInstant } from '../hooks/useLenisScroll';
import { categories } from '../data/categories';
import { getProductsByCategory } from '../data/products';
import type { CategorySlug, Product, SortOption } from '../types/product';

interface CategoryPageProps {
  slug: CategorySlug;
}

interface LocationState {
  selectedProductId?: string;
}

export default function CategoryPage({ slug }: CategoryPageProps) {
  const location = useLocation();
  const state = location.state as LocationState | null;

  const category = categories.find((c) => c.slug === slug)!;
  const rawProducts = useMemo(() => getProductsByCategory(slug), [slug]);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [view, setView] = useState<ProductView>('large');
  const [sortOpen, setSortOpen] = useState(false);
  const sortRef = useRef<HTMLDivElement>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(() => {
    if (!state?.selectedProductId) return null;
    return rawProducts.find((p) => p.id === state.selectedProductId) ?? null;
  });

  useEffect(() => {
    scrollToInstant(0);
  }, [slug]);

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

  const sortOptions: { value: SortOption; label: string }[] = [
    { value: 'featured', label: 'Curated' },
    { value: 'price-asc', label: 'Price: Low to High' },
    { value: 'price-desc', label: 'Price: High to Low' },
  ];
  const activeSortLabel = sortOptions.find((option) => option.value === sortBy)?.label ?? '';

  const viewOptions: { value: ProductView; Icon: typeof List; label: string }[] = [
    { value: 'list', Icon: List, label: 'List view' },
    { value: 'medium', Icon: Grid3x3, label: 'Medium view' },
    { value: 'large', Icon: LayoutGrid, label: 'Large view' },
  ];

  const sortedProducts = useMemo(() => {
    const list = [...rawProducts];
    switch (sortBy) {
      case 'price-asc':
        return list.sort((a, b) => (a.priceAED ?? Infinity) - (b.priceAED ?? Infinity));
      case 'price-desc':
        return list.sort((a, b) => (b.priceAED ?? -1) - (a.priceAED ?? -1));
      default:
        return list;
    }
  }, [rawProducts, sortBy]);

  const otherCategories = categories.filter((c) => c.slug !== slug);

  return (
    <motion.div
      key={slug}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
      className="bg-bg-primary text-fg-primary min-h-screen pt-24 pb-24 px-[6vw] lg:px-[8vw]"
    >
      {/* Header */}
      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: category.nameEN },
        ]}
      />

      <div className="pt-12 pb-16 border-b hairline">
        <h1 className="font-[var(--font-serif)] text-5xl sm:text-6xl md:text-7xl text-fg-primary leading-none">
          {category.nameEN}
        </h1>
      </div>

      {/* Hairline Sort Control */}
      <div className="py-5 border-b hairline flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-fg-muted">
        <span>{sortedProducts.length} pieces</span>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-1" role="group" aria-label="View">
            {viewOptions.map((option) => (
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
                <option.Icon className="h-4 w-4" strokeWidth={1.3} />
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
            className="inline-flex items-center gap-2 py-1 text-[11px] uppercase tracking-[0.18em] text-fg-primary transition-colors hover:text-accent-blue cursor-pointer focus-visible:outline-none"
          >
            <span>{activeSortLabel}</span>
            <ChevronDown
              className={`w-3.5 h-3.5 text-fg-muted transition-transform duration-200 ${
                sortOpen ? 'rotate-180' : ''
              }`}
              strokeWidth={1.4}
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
                className="absolute end-0 top-full z-30 mt-2 min-w-[220px] border hairline bg-bg-card py-1 shadow-[0_24px_60px_rgba(0,0,0,0.6)]"
              >
                {sortOptions.map((option) => {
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
                        {selected && <Check className="w-3.5 h-3.5 text-accent-blue shrink-0" strokeWidth={1.5} />}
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

      {/* Product Arrangement */}
      <div
        className={`pt-14 pb-10 grid items-start ${
          view === 'list'
            ? 'grid-cols-1 gap-6 lg:gap-8'
            : view === 'medium'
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

      {/* Explore Other Collections */}
      <section className="mt-24 pt-12 border-t hairline">
        <p className="text-[11px] uppercase tracking-[0.22em] text-fg-muted mb-8">
          Explore other collections
        </p>
        <div className="flex flex-wrap gap-x-10 gap-y-5">
          {otherCategories.map((cat) => (
            <Link
              key={cat.slug}
              to={`/${cat.slug}`}
              className="group inline-flex items-center gap-2 font-[var(--font-serif)] text-2xl uppercase text-fg-primary"
            >
              <span className="maison-underline">{cat.nameEN}</span>
              <ArrowRight
                className="w-4 h-4 text-fg-muted group-hover:translate-x-1 transition-transform"
                strokeWidth={1.2}
              />
            </Link>
          ))}
        </div>
      </section>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </motion.div>
  );
}
