import { useState, useEffect, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Menu, X } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { formatWeightGrams, searchProducts } from '../data/products';
import ProductModal from './ProductModal';
import type { Product } from '../types/product';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const location = useLocation();
  const isKidsActive =
    location.pathname === '/kids' || location.pathname.startsWith('/kids/');

  const searchResults = useMemo(() => searchProducts(searchQuery), [searchQuery]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeAll = () => {
    setMobileMenuOpen(false);
    setSearchFocused(false);
    setMobileSearchOpen(false);
    setSelectedProduct(null);
  };

  useEffect(() => {
    document.body.classList.toggle('modal-open', mobileMenuOpen);
    return () => document.body.classList.remove('modal-open');
  }, [mobileMenuOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setMobileMenuOpen(false);
      setSearchFocused(false);
      setMobileSearchOpen(false);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (selectedProduct) return;
      if (event.target instanceof Element && event.target.closest('[data-search]')) return;
      if (event.target instanceof Element && event.target.closest('[data-search-toggle]')) return;
      setSearchFocused(false);
      setMobileSearchOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, [selectedProduct]);

  const handleSearchSelect = (product: Product) => {
    setSearchFocused(false);
    setMobileSearchOpen(false);
    setSelectedProduct(product);
  };

  const searchField = (
    <div data-search className="relative w-full">
      <div className="flex h-10 items-center gap-3">
        <Search className="w-4 h-4 shrink-0 text-fg-muted" strokeWidth={1.3} aria-hidden="true" />
        <input
          type="text"
          autoFocus={mobileSearchOpen}
          value={searchQuery}
          onChange={(event) => {
            setSearchQuery(event.target.value);
            setSearchFocused(true);
          }}
          onFocus={() => setSearchFocused(true)}
          placeholder={mobileSearchOpen ? 'Search' : 'Search piece, weight or SKU'}
          aria-label="Search pieces by name, subcategory, weight, or SKU"
          className="w-full bg-transparent text-[11px] uppercase tracking-[0.2em] text-fg-primary outline-none placeholder:text-fg-muted"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            aria-label="Clear search"
            className="shrink-0 p-1 text-fg-muted transition-colors duration-150 hover:text-accent-blue active:scale-[0.97] cursor-pointer"
          >
            <X className="w-4 h-4" strokeWidth={1.2} />
          </button>
        )}
      </div>

      {searchFocused && searchQuery.trim() !== '' && (
        <div
          onWheel={(event) => event.stopPropagation()}
          className="absolute top-full start-0 end-0 z-50 mt-2 max-h-[60vh] overflow-y-auto overscroll-contain border hairline bg-bg-card shadow-[0_24px_60px_rgba(4,12,31,0.65)]"
          aria-live="polite"
        >
          {searchResults.length === 0 ? (
            <p className="px-4 py-8 text-center text-[10px] uppercase tracking-[0.22em] text-fg-muted">
              No pieces found
            </p>
          ) : (
            <div className="divide-y divide-fg-primary/10">
              {searchResults.map((product) => {
                const weightLabel = formatWeightGrams(product.weightGrams);
                return (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => handleSearchSelect(product)}
                    className="group flex w-full items-center gap-3 px-4 py-3 text-start transition-colors duration-150 hover:bg-bg-soft active:scale-[0.995] cursor-pointer"
                  >
                    <img
                      src={product.images[0]}
                      alt={product.nameEN}
                      loading="lazy"
                      decoding="async"
                      className="h-10 w-8 shrink-0 bg-bg-primary object-cover transition-transform duration-200 ease-out group-hover:scale-[1.04]"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-[var(--font-serif)] text-sm uppercase text-fg-primary">
                        {product.nameEN}
                      </p>
                      <p className="mt-1 truncate text-[9px] uppercase tracking-[0.2em] text-fg-muted">
                        {product.subcategoryLabel} · {product.sku}
                      </p>
                    </div>
                    <span className="shrink-0 text-[10px] uppercase tracking-[0.16em] text-fg-primary">
                      {weightLabel ?? `${product.purity} Silver`}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );

  return (
    <>
      <div
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-500 ${
          scrolled ? 'bg-bg-primary/90 backdrop-blur-md border-b hairline-dark' : 'bg-transparent'
        }`}
      >
        <header className="px-[6vw] lg:px-[8vw]">
          <div className="relative h-16 flex items-center justify-between gap-5">
            <Link to="/" onClick={closeAll} className="flex items-center gap-3 shrink-0">
              <img
                src="/logo.webp"
                alt=""
                width={512}
                height={512}
                decoding="async"
                className="h-9 w-9 object-contain"
              />
              <span
                className={`font-[var(--font-serif)] text-base sm:text-lg lg:text-2xl tracking-[0.14em] uppercase text-fg-primary whitespace-nowrap transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                  mobileSearchOpen
                    ? '-translate-x-1 opacity-0 md:translate-x-0 md:opacity-100'
                    : 'translate-x-0 opacity-100'
                }`}
              >
                {BRAND_CONFIG.nameEN}
              </span>
            </Link>

            <div
              className={`absolute left-1/2 top-1/2 w-[calc(100%-8rem)] max-w-[420px] -translate-x-1/2 -translate-y-1/2 origin-center transition-[opacity,transform,visibility] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] sm:w-[28vw] lg:w-[30vw] 2xl:w-[24vw] ${
                mobileSearchOpen
                  ? 'visible scale-100 opacity-100 pointer-events-auto'
                  : 'invisible scale-95 opacity-0 pointer-events-none md:visible md:scale-100 md:opacity-100 md:pointer-events-auto'
              }`}
            >
              {searchField}
            </div>

            <div className="flex items-center justify-end gap-5 text-[11px] uppercase tracking-[0.22em] text-fg-primary shrink-0">
              <nav aria-label="Main navigation" className="hidden md:flex items-center gap-4 text-[11px]">
                <Link
                  to="/kids"
                  onClick={closeAll}
                  aria-current={isKidsActive ? 'page' : undefined}
                  className={`maison-underline whitespace-nowrap ${
                    isKidsActive ? 'underline underline-offset-4 text-accent-blue' : ''
                  }`}
                >
                  Kids
                </Link>
              </nav>

              <div className="flex items-center gap-3 md:hidden">
                <button
                  type="button"
                  data-search-toggle
                  onClick={() => setMobileSearchOpen((open) => !open)}
                  aria-label={mobileSearchOpen ? 'Close search' : 'Search'}
                  aria-expanded={mobileSearchOpen}
                  className="p-1 text-current cursor-pointer"
                >
                  {mobileSearchOpen ? (
                    <X className="w-4 h-4" strokeWidth={1.3} />
                  ) : (
                    <Search className="w-5 h-5" strokeWidth={1.3} />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setMobileSearchOpen(false);
                    setMobileMenuOpen(true);
                  }}
                  aria-label="Open menu"
                  aria-expanded={mobileMenuOpen}
                  className="p-1 text-current cursor-pointer"
                >
                  <Menu className="w-5 h-5" strokeWidth={1.2} />
                </button>
              </div>
            </div>
          </div>
        </header>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            className="fixed inset-0 z-50 bg-bg-primary text-fg-primary flex flex-col overflow-y-auto"
          >
            <div className="px-[6vw] h-16 border-b hairline flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src="/logo.webp"
                  alt=""
                  width={512}
                  height={512}
                  decoding="async"
                  className="h-8 w-8 object-contain"
                />
                <span className="font-[var(--font-serif)] text-lg sm:text-xl tracking-[0.14em] uppercase">
                  {BRAND_CONFIG.nameEN}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className="p-1 cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={1.2} />
              </button>
            </div>

            <div className="flex-1 px-[6vw] py-12 flex flex-col justify-between">
              <nav aria-label="Kids collection navigation" className="space-y-6">
                <Link
                  to="/kids"
                  onClick={closeAll}
                  aria-current={isKidsActive ? 'page' : undefined}
                  className="flex items-baseline gap-5 group"
                >
                  <span className="text-[11px] uppercase tracking-[0.22em] text-fg-muted">
                    01
                  </span>
                  <span
                    className={`font-[var(--font-serif)] text-4xl uppercase maison-underline ${
                      isKidsActive ? 'text-accent-blue' : 'text-fg-primary'
                    }`}
                  >
                    Kids
                  </span>
                </Link>
              </nav>

              <div className="pt-8 mt-8 border-t hairline flex items-center justify-between text-[11px] uppercase tracking-[0.22em]">
                <span className="text-fg-muted">925 Sterling Silver</span>
                <span className="text-fg-muted">Sharjah, UAE</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </>
  );
}
