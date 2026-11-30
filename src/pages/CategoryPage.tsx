import { useState, useMemo, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Breadcrumb from '../components/Breadcrumb';
import ProductCard from '../components/ProductCard';
import ProductModal from '../components/ProductModal';
import CommissionForm from '../components/CommissionForm';
import { useLanguage } from '../context/LanguageContext';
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
  const { lang, t } = useLanguage();
  const location = useLocation();
  const state = location.state as LocationState | null;

  const category = categories.find((c) => c.slug === slug)!;
  const rawProducts = useMemo(() => getProductsByCategory(slug), [slug]);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(() => {
    if (!state?.selectedProductId) return null;
    return rawProducts.find((p) => p.id === state.selectedProductId) ?? null;
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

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
          { label: t('Home', 'الرئيسية'), href: '/' },
          { label: lang === 'ar' ? category.nameAR : category.nameEN },
        ]}
      />

      <div className="pt-12 pb-16 border-b hairline grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        <div className="lg:col-span-7">
          <span className="block text-[11px] uppercase tracking-[0.22em] text-fg-muted mb-4">
            {category.index}
          </span>
          <h1 className="font-[var(--font-serif)] text-5xl sm:text-6xl md:text-7xl text-fg-primary leading-none">
            {lang === 'ar' ? category.nameAR : category.nameEN}
          </h1>
        </div>
        <div className="lg:col-span-5">
          <p className="text-sm text-fg-muted leading-relaxed">
            {lang === 'ar' ? category.descriptionAR : category.descriptionEN}
          </p>
        </div>
      </div>

      {/* Hairline Sort Control */}
      <div className="py-5 border-b hairline flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-fg-muted">
        <span>{t(`${sortedProducts.length} pieces`, `${sortedProducts.length} قطع`)}</span>

        <div className="flex items-center gap-3">
          <label htmlFor="maison-sort">{t('Sort', 'ترتيب')}:</label>
          <select
            id="maison-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="bg-transparent text-fg-primary outline-none cursor-pointer uppercase tracking-[0.18em]"
          >
            <option value="featured">{t('Curated', 'المختار')}</option>
            <option value="price-asc">{t('Price: Low to High', 'السعر: الأقل أولاً')}</option>
            <option value="price-desc">{t('Price: High to Low', 'السعر: الأعلى أولاً')}</option>
          </select>
        </div>
      </div>

      {/* Staggered / Offset Editorial Arrangement (3 Products) */}
      <div className="pt-14 pb-10 grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14 items-start">
        {sortedProducts.map((product, idx) => (
          <div key={product.id} className={idx === 1 ? 'md:mt-16' : idx === 2 ? 'md:mt-6' : ''}>
            <ProductCard product={product} onSelect={setSelectedProduct} />
          </div>
        ))}
      </div>

      {/* Custom Commission Form */}
      {slug === 'custom' && <CommissionForm />}

      {/* Explore Other Collections */}
      <section className="mt-24 pt-12 border-t hairline">
        <p className="text-[11px] uppercase tracking-[0.22em] text-fg-muted mb-8">
          {t('Explore other collections', 'استكشف مجموعات أخرى')}
        </p>
        <div className="flex flex-wrap gap-x-10 gap-y-5">
          {otherCategories.map((cat) => (
            <Link
              key={cat.slug}
              to={`/${cat.slug}`}
              className="group inline-flex items-center gap-2 font-[var(--font-serif)] text-2xl uppercase text-fg-primary"
            >
              <span className="maison-underline">{lang === 'ar' ? cat.nameAR : cat.nameEN}</span>
              <ArrowRight
                className="w-4 h-4 text-fg-muted group-hover:translate-x-1 rtl:rotate-180 transition-transform"
                strokeWidth={1.2}
              />
            </Link>
          ))}
        </div>
      </section>

      <ProductModal
        product={selectedProduct}
        categoryProducts={sortedProducts}
        onSelectProduct={setSelectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </motion.div>
  );
}
