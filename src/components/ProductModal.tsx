import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import Gallery from './Gallery';
import { useLanguage } from '../context/LanguageContext';
import { getWhatsAppLink } from '../utils/whatsapp';
import type { Product } from '../types/product';

interface ProductModalProps {
  product: Product | null;
  categoryProducts?: Product[];
  onSelectProduct?: (product: Product) => void;
  onClose: () => void;
}

export default function ProductModal({
  product,
  categoryProducts = [],
  onSelectProduct,
  onClose,
}: ProductModalProps) {
  const { lang, t } = useLanguage();
  const [quantity, setQuantity] = useState(1);
  const [wishlisted, setWishlisted] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.classList.add('modal-open');
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.classList.remove('modal-open');
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  const currentIdx = product
    ? categoryProducts.findIndex((p) => p.id === product.id)
    : -1;
  const canBrowse = categoryProducts.length > 1 && currentIdx >= 0 && !!onSelectProduct;

  const handlePrevProduct = () => {
    if (!canBrowse || !onSelectProduct) return;
    const prevIdx = currentIdx === 0 ? categoryProducts.length - 1 : currentIdx - 1;
    setQuantity(1);
    onSelectProduct(categoryProducts[prevIdx]);
  };

  const handleNextProduct = () => {
    if (!canBrowse || !onSelectProduct) return;
    const nextIdx = currentIdx === categoryProducts.length - 1 ? 0 : currentIdx + 1;
    setQuantity(1);
    onSelectProduct(categoryProducts[nextIdx]);
  };

  const isWishlisted = product ? !!wishlisted[product.id] : false;

  const toggleWishlist = () => {
    if (!product) return;
    setWishlisted((prev) => ({ ...prev, [product.id]: !prev[product.id] }));
  };

  return createPortal(
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-bg-deep/65 backdrop-blur-sm flex items-center justify-center p-0 md:p-6 lg:p-10"
          role="dialog"
          aria-modal="true"
          aria-labelledby="maison-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full h-full md:max-w-[92vw] md:max-h-[90vh] bg-bg-card text-fg-primary border hairline overflow-y-auto flex flex-col lg:flex-row"
          >
            {/* Close X */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-4 end-4 z-30 w-10 h-10 bg-bg-card border hairline text-fg-primary flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" strokeWidth={1.2} />
            </button>

            {/* Prev / Next Product Arrows */}
            {canBrowse && (
              <div className="absolute top-4 start-4 z-30 flex items-center gap-1">
                <button
                  type="button"
                  onClick={handlePrevProduct}
                  aria-label="Previous product"
                  className="w-9 h-9 bg-bg-card border hairline text-fg-primary flex items-center justify-center cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4 rtl:rotate-180" strokeWidth={1.2} />
                </button>
                <button
                  type="button"
                  onClick={handleNextProduct}
                  aria-label="Next product"
                  className="w-9 h-9 bg-bg-card border hairline text-fg-primary flex items-center justify-center cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4 rtl:rotate-180" strokeWidth={1.2} />
                </button>
              </div>
            )}

            {/* Left 60%: Gallery */}
            <div className="w-full lg:w-[60%] shrink-0 border-b lg:border-b-0 lg:border-e hairline">
              <Gallery
                key={product.id}
                images={product.images}
                alt={lang === 'ar' ? product.nameAR : product.nameEN}
              />
            </div>

            {/* Right 40%: Details */}
            <div className="w-full lg:w-[40%] p-6 md:p-10 lg:p-12 flex flex-col justify-between bg-bg-card">
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-fg-muted mb-3 pt-4 lg:pt-2">
                  {product.category}
                </p>

                <h2
                  id="maison-modal-title"
                  className="font-[var(--font-serif)] text-3xl md:text-4xl text-fg-primary leading-tight"
                >
                  {lang === 'ar' ? product.nameAR : product.nameEN}
                </h2>

                <div className="mt-5 pb-6 border-b hairline flex items-baseline justify-between gap-4">
                  <div>
                    <span className="text-xl text-fg-primary">
                      {product.priceAED !== null
                        ? `AED ${(product.priceAED * quantity).toLocaleString()}`
                        : t('Upon Request', 'عند الطلب')}
                    </span>
                    {product.priceAED !== null && (
                      <p className="text-[11px] text-fg-muted mt-1">
                        {t('Inclusive of 5% VAT', 'شامل ضريبة القيمة المضافة ٥٪')}
                      </p>
                    )}
                  </div>

                  {product.priceAED !== null && (
                    <div className="flex items-center border hairline bg-bg-card">
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        aria-label="Decrease quantity"
                        className="px-3 py-1.5 text-sm text-fg-primary cursor-pointer"
                      >
                        -
                      </button>
                      <span className="px-3 text-xs text-fg-primary">{quantity}</span>
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => q + 1)}
                        aria-label="Increase quantity"
                        className="px-3 py-1.5 text-sm text-fg-primary cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  )}
                </div>

                {/* Hairline-separated Spec List */}
                <dl className="divide-y divide-fg-primary/12 border-b hairline text-xs my-6">
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="uppercase tracking-[0.2em] text-fg-muted">{t('Weight', 'الوزن')}</dt>
                    <dd className="text-fg-primary">{product.weightGrams ? `${product.weightGrams} g` : t('Bespoke', 'حسب الطلب')}</dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="uppercase tracking-[0.2em] text-fg-muted">{t('Purity', 'النقاء')}</dt>
                    <dd className="text-fg-primary">{product.purity}</dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="uppercase tracking-[0.2em] text-fg-muted">{t('Dimensions', 'الأبعاد')}</dt>
                    <dd className="text-fg-primary">{product.dimensions}</dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="uppercase tracking-[0.2em] text-fg-muted">{t('Finish', 'التشطيب')}</dt>
                    <dd className="text-fg-primary">{product.finish}</dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="uppercase tracking-[0.2em] text-fg-muted">SKU</dt>
                    <dd className="text-fg-primary">{product.sku}</dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="uppercase tracking-[0.2em] text-fg-muted">{t('Certificate', 'الشهادة')}</dt>
                    <dd className="text-fg-primary">{t('Hallmark Certified', 'مختوم ومعتمد')}</dd>
                  </div>
                </dl>

                <p className="text-sm text-fg-muted leading-relaxed mb-8">
                  {lang === 'ar' ? product.descriptionAR : product.descriptionEN}
                </p>
              </div>

              <div className="space-y-4">
                <a
                  href={getWhatsAppLink(product.nameEN, product.sku)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-fg-primary hover:bg-accent-blue text-fg-on-dark py-4 text-center text-[11px] uppercase tracking-[0.22em] transition-colors"
                >
                  {t('Enquire on WhatsApp', 'استفسر عبر واتساب')}
                </a>

                <div className="flex items-center justify-between pt-2 text-[11px] uppercase tracking-[0.2em]">
                  <button
                    type="button"
                    onClick={toggleWishlist}
                    className="text-fg-primary maison-underline cursor-pointer"
                  >
                    {isWishlisted
                      ? t('Saved to Wishlist', 'تم الحفظ في المفضلة')
                      : t('Add to Wishlist', 'أضف إلى المفضلة')}
                  </button>

                  <a
                    href={getWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-fg-muted hover:text-accent-blue maison-underline"
                  >
                    {t('Book a private viewing', 'احجز معاينة خاصة')}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
