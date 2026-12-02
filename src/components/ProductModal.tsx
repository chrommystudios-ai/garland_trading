import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { X } from 'lucide-react';
import Gallery from './Gallery';
import { getWhatsAppLink } from '../utils/whatsapp';
import type { Product } from '../types/product';

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];
const EASE_IN: [number, number, number, number] = [0.4, 0, 1, 1];

const panelVariants: Variants = {
  hidden: { opacity: 0, y: 48, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.45, ease: EASE_OUT },
  },
  exit: {
    opacity: 0,
    y: 28,
    scale: 0.985,
    transition: { duration: 0.28, ease: EASE_IN },
  },
};

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export default function ProductModal({ product, onClose }: ProductModalProps) {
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



  return createPortal(
    <AnimatePresence>
      {product && (
        <motion.div
          key={product.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: EASE_OUT }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-bg-deep/65 backdrop-blur-sm flex items-center justify-center p-0 md:p-6 lg:p-10"
          role="dialog"
          aria-modal="true"
          aria-labelledby="maison-modal-title"
        >
          <motion.div
            variants={panelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
            className="relative w-full h-full md:max-w-[92vw] md:max-h-[90vh] bg-bg-card text-fg-primary border hairline overflow-y-auto flex flex-col lg:flex-row"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute end-4 top-4 z-30 hidden h-10 w-10 items-center justify-center border hairline bg-bg-card text-fg-primary cursor-pointer lg:flex"
            >
              <X className="w-4 h-4" strokeWidth={1.2} />
            </button>

            {/* Left 60%: Gallery */}
            <div className="w-full lg:w-[60%] shrink-0 border-b lg:border-b-0 lg:border-e hairline">
              <Gallery
                key={product.id}
                images={product.images}
                alt={product.nameEN}
                onClose={onClose}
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
                  {product.nameEN}
                </h2>

                <div className="mt-5 pb-6 border-b hairline">
                  <div>
                    <span className="text-xl text-fg-primary">
                      {product.priceAED !== null
                        ? `AED ${product.priceAED.toLocaleString()}`
                        : 'Upon Request'}
                    </span>
                    {product.priceAED !== null && (
                      <p className="text-[11px] text-fg-muted mt-1">
                        Inclusive of 5% VAT
                      </p>
                    )}
                  </div>
                </div>

                {/* Hairline-separated Spec List */}
                <dl className="divide-y divide-fg-primary/12 border-b hairline text-xs my-6">
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="uppercase tracking-[0.2em] text-fg-muted">Weight</dt>
                    <dd className="text-fg-primary">{product.weightGrams ? `${product.weightGrams} g` : 'Bespoke'}</dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="uppercase tracking-[0.2em] text-fg-muted">Purity</dt>
                    <dd className="text-fg-primary">{product.purity}</dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="uppercase tracking-[0.2em] text-fg-muted">Dimensions</dt>
                    <dd className="text-fg-primary">{product.dimensions}</dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="uppercase tracking-[0.2em] text-fg-muted">Finish</dt>
                    <dd className="text-fg-primary">{product.finish}</dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="uppercase tracking-[0.2em] text-fg-muted">SKU</dt>
                    <dd className="text-fg-primary">{product.sku}</dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="uppercase tracking-[0.2em] text-fg-muted">Certificate</dt>
                    <dd className="text-fg-primary">Hallmark Certified</dd>
                  </div>
                </dl>

                <p className="text-sm text-fg-muted leading-relaxed mb-8">
                  {product.descriptionEN}
                </p>
              </div>

              <div className="space-y-4">
                <a
                  href={getWhatsAppLink(product.nameEN, product.sku)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-fg-primary hover:bg-accent-blue text-fg-on-primary py-4 text-center text-[11px] uppercase tracking-[0.22em] transition-colors"
                >
                  Enquire on WhatsApp
                </a>


              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
