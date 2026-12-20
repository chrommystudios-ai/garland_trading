import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { X } from 'lucide-react';
import Gallery from './Gallery';
import { formatWeightGrams } from '../data/products';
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

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export default function ProductModal({ product, onClose }: ProductModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!product) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const frameId = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey) {
          if (
            document.activeElement === first ||
            !dialogRef.current.contains(document.activeElement)
          ) {
            event.preventDefault();
            last.focus();
          }
        } else if (
          document.activeElement === last ||
          !dialogRef.current.contains(document.activeElement)
        ) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.body.classList.add('modal-open');
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.cancelAnimationFrame(frameId);
      document.body.classList.remove('modal-open');
      window.removeEventListener('keydown', handleKeyDown);

      if (previousFocusRef.current?.isConnected) {
        previousFocusRef.current.focus();
      }
      previousFocusRef.current = null;
    };
  }, [product, onClose]);

  const weightLabel = product ? formatWeightGrams(product.weightGrams) : null;
  const purityLabel = product
    ? product.purity === '925'
      ? '925 Sterling Silver'
      : `${product.purity} Fine Silver`
    : '';
  const eyebrowLabel = product
    ? product.subcategoryLabel.toLowerCase() === product.nameEN.toLowerCase()
      ? 'Kids'
      : product.subcategoryLabel
    : '';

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
          className="fixed inset-0 z-50 bg-bg-deep/75 backdrop-blur-sm flex items-center justify-center p-0 md:p-6 lg:p-10"
          role="dialog"
          aria-modal="true"
          aria-labelledby="maison-modal-title"
        >
          <motion.div
            ref={dialogRef}
            variants={panelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
            className="relative w-full h-full md:h-auto md:max-w-5xl md:max-h-[88vh] bg-bg-primary text-fg-primary border hairline overflow-y-auto flex flex-col lg:flex-row shadow-[0_32px_90px_rgba(4,12,31,0.75)]"
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute end-4 top-4 z-30 flex h-9 w-9 items-center justify-center border hairline bg-bg-primary/90 text-fg-primary transition-colors hover:border-fg-primary cursor-pointer"
            >
              <X className="w-4 h-4" strokeWidth={1.2} />
            </button>

            {/* Left: Gallery */}
            <div className="w-full lg:w-[56%] shrink-0 border-b lg:border-b-0 lg:border-e hairline">
              <Gallery key={product.id} images={product.images} alt={product.nameEN} />
            </div>

            {/* Right: Clean Details */}
            <div className="w-full lg:w-[44%] p-7 md:p-10 lg:p-12 flex flex-col justify-between gap-10 bg-bg-primary">
              <div className="pt-2 lg:pt-6">
                <p className="text-[11px] uppercase tracking-[0.24em] text-fg-muted mb-3">
                  {eyebrowLabel}
                </p>

                <h2
                  id="maison-modal-title"
                  className="font-[var(--font-serif)] text-3xl md:text-4xl text-fg-primary leading-tight pr-10"
                >
                  {product.nameEN}
                </h2>

                {product.descriptionEN.trim() !== '' && (
                  <p className="mt-5 text-sm text-fg-secondary leading-relaxed">
                    {product.descriptionEN}
                  </p>
                )}

                <dl className="mt-8 divide-y divide-fg-primary/12 border-y hairline text-xs">
                  {weightLabel && (
                    <div className="py-3.5 flex items-center justify-between gap-4">
                      <dt className="uppercase tracking-[0.22em] text-fg-muted">Weight</dt>
                      <dd className="text-fg-primary text-end">{weightLabel}</dd>
                    </div>
                  )}
                  <div className="py-3.5 flex items-center justify-between gap-4">
                    <dt className="uppercase tracking-[0.22em] text-fg-muted">Purity</dt>
                    <dd className="text-fg-primary text-end">{purityLabel}</dd>
                  </div>
                </dl>
              </div>

              <div>
                <a
                  href={getWhatsAppLink({
                    productName: product.nameEN,
                    weightGrams: product.weightGrams,
                    sku: product.sku,
                  })}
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
