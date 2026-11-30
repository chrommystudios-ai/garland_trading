import { useState, useEffect, useMemo } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Menu, X } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { useLanguage } from '../context/LanguageContext';
import { categories } from '../data/categories';
import { searchProducts } from '../data/products';
import type { Product } from '../types/product';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [instantClose, setInstantClose] = useState(false);

  const { lang, t } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();

  const searchResults = useMemo(() => searchProducts(searchQuery), [searchQuery]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeAll = () => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
  };

  useEffect(() => {
    if (!searchOpen && !mobileMenuOpen) return;

    document.body.classList.add('modal-open');
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setInstantClose(true);
      setMobileMenuOpen(false);
      setSearchOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.classList.remove('modal-open');
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [searchOpen, mobileMenuOpen]);

  const handleSearchSelect = (product: Product) => {
    setSearchOpen(false);
    setSearchQuery('');
    navigate(`/${product.category}`, { state: { selectedProductId: product.id } });
  };

  const smallNavCats = categories.filter((c) => c.slug !== 'coins' && c.slug !== 'bars');

  return (
    <>
      <div
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-500 ${
          scrolled ? 'bg-bg-primary/95 backdrop-blur-sm border-b hairline' : 'bg-bg-primary/90'
        }`}
      >
        <header className="px-[6vw] lg:px-[8vw]">
          <div className="h-16 flex items-center justify-between gap-5">
            <Link to="/" onClick={closeAll} className="flex items-center gap-3 shrink-0">
              <img
                src="/Logo.png"
                alt=""
                width={1254}
                height={1254}
                className="h-9 w-9 object-contain"
              />
              <span className="font-[var(--font-serif)] text-base sm:text-lg lg:text-2xl tracking-[0.14em] uppercase text-fg-primary whitespace-nowrap">
                {BRAND_CONFIG.nameEN}
              </span>
            </Link>

            <div className="flex items-center justify-end gap-5 text-[11px] uppercase tracking-[0.22em] text-fg-primary">
              <nav className="hidden lg:flex items-center gap-5">
                <Link
                  to="/coins"
                  onClick={closeAll}
                  className={`maison-underline whitespace-nowrap ${
                    location.pathname === '/coins' || location.pathname === '/bars'
                      ? 'underline underline-offset-4 text-accent-blue'
                      : ''
                  }`}
                >
                  {t('Coins & Bars', 'العملات والسبائك')}
                </Link>
                {smallNavCats.map((cat) => (
                  <Link
                    key={cat.slug}
                    to={`/${cat.slug}`}
                    onClick={closeAll}
                    className={`maison-underline whitespace-nowrap ${
                      location.pathname === `/${cat.slug}` ? 'underline underline-offset-4 text-accent-blue' : ''
                    }`}
                  >
                    {lang === 'ar' ? cat.nameAR : cat.nameEN}
                  </Link>
                ))}
              </nav>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setInstantClose(false);
                    setSearchOpen(true);
                  }}
                  aria-label={t('Search', 'بحث')}
                  className="p-1 text-fg-primary hover:text-accent-blue transition-colors cursor-pointer"
                >
                  <Search className="w-4 h-4" strokeWidth={1.3} />
                </button>

                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(true)}
                  aria-label={t('Open menu', 'فتح القائمة')}
                  className="lg:hidden p-1 text-fg-primary cursor-pointer"
                >
                  <Menu className="w-5 h-5" strokeWidth={1.2} />
                </button>
              </div>
            </div>
          </div>
        </header>
      </div>

      {/* Mobile Full-Screen Pearl Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-50 bg-bg-primary text-fg-primary flex flex-col overflow-y-auto"
          >
            <div className="px-[6vw] h-16 border-b hairline flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src="/Logo.png"
                  alt=""
                  width={1254}
                  height={1254}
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
              <div className="space-y-6">
                {categories.map((cat) => (
                  <Link
                    key={cat.slug}
                    to={`/${cat.slug}`}
                    onClick={closeAll}
                    className="flex items-baseline gap-5 group"
                  >
                    <span className="text-[11px] uppercase tracking-[0.22em] text-fg-muted">
                      {cat.index}
                    </span>
                    <span className="font-[var(--font-serif)] text-4xl uppercase text-fg-primary maison-underline">
                      {lang === 'ar' ? cat.nameAR : cat.nameEN}
                    </span>
                  </Link>
                ))}
              </div>

              <div className="pt-8 mt-8 border-t hairline flex items-center justify-end text-[11px] uppercase tracking-[0.22em]">
                <span className="text-fg-muted">{t('Dubai, UAE', 'دبي، الإمارات')}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: instantClose ? 0 : 0.14, ease: [0.23, 1, 0.32, 1] }}
            onClick={() => {
              setInstantClose(false);
              setSearchOpen(false);
            }}
            className="fixed inset-0 z-50 flex items-start justify-center bg-bg-deep/45 px-4 pt-24 backdrop-blur-[2px]"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: instantClose ? 0 : 0.14, ease: [0.23, 1, 0.32, 1] }}
              onClick={(event) => event.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={t('Search the collection', 'ابحث في المجموعة')}
              className="w-full max-w-xl border hairline bg-bg-card shadow-[0_24px_60px_rgba(20,33,61,0.18)]"
            >
              <div className="flex items-center justify-between px-6 pt-5">
                <p className="text-[10px] uppercase tracking-[0.28em] text-fg-muted">
                  {t('Search the collection', 'ابحث في المجموعة')}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setInstantClose(false);
                    setSearchOpen(false);
                  }}
                  aria-label={t('Close search', 'إغلاق البحث')}
                  className="p-1 text-fg-muted transition-colors duration-150 hover:text-accent-blue active:scale-[0.97] cursor-pointer"
                >
                  <X className="w-4 h-4" strokeWidth={1.2} />
                </button>
              </div>

              <div className="mx-6 mt-4 flex items-center gap-4 border-b hairline pb-5">
                <Search className="w-4 h-4 shrink-0 text-fg-muted" strokeWidth={1.3} />
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder={t('Search a piece or reference', 'ابحث عن قطعة أو رمز')}
                  aria-label={t('Search a piece or reference', 'ابحث عن قطعة أو رمز')}
                  className="w-full bg-transparent font-[var(--font-serif)] text-xl uppercase text-fg-primary outline-none placeholder:text-fg-muted md:text-2xl"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label={t('Clear search', 'مسح البحث')}
                    className="shrink-0 p-1 text-fg-muted transition-colors duration-150 hover:text-accent-blue active:scale-[0.97] cursor-pointer"
                  >
                    <X className="w-4 h-4" strokeWidth={1.2} />
                  </button>
                )}
              </div>

              <div className="max-h-[60vh] overflow-y-auto" aria-live="polite">
                {searchQuery.trim() === '' ? (
                  <p className="px-6 py-12 text-center text-[11px] uppercase tracking-[0.22em] text-fg-muted">
                    {t('Enter a piece name or reference', 'أدخل اسم القطعة أو الرمز')}
                  </p>
                ) : searchResults.length === 0 ? (
                  <p className="px-6 py-12 text-center text-[11px] uppercase tracking-[0.22em] text-fg-muted">
                    {t('No pieces found', 'لم يتم العثور على قطع')}
                  </p>
                ) : (
                  <div className="divide-y divide-fg-primary/10">
                    {searchResults.map((product) => (
                      <button
                        key={product.id}
                        type="button"
                        onClick={() => handleSearchSelect(product)}
                        className="group flex w-full items-center gap-4 px-6 py-4 text-start transition-colors duration-150 hover:bg-bg-soft active:scale-[0.995] cursor-pointer"
                      >
                        <img
                          src={product.images[0]}
                          alt={lang === 'ar' ? product.nameAR : product.nameEN}
                          className="h-14 w-12 shrink-0 bg-bg-primary object-cover transition-transform duration-200 ease-out group-hover:scale-[1.04]"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-[var(--font-serif)] text-lg uppercase text-fg-primary">
                            {lang === 'ar' ? product.nameAR : product.nameEN}
                          </p>
                          <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-fg-muted">
                            {product.sku} · {product.purity}
                          </p>
                        </div>
                        <span className="shrink-0 text-xs text-fg-primary">
                          {product.priceAED
                            ? `AED ${product.priceAED.toLocaleString()}`
                            : t('Upon Request', 'عند الطلب')}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
