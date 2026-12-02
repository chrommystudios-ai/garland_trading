import { motion } from 'framer-motion';
import SilverImage from './SilverImage';
import type { Product } from '../types/product';

const EASE = [0.23, 1, 0.32, 1] as const;

export type ProductView = 'list' | 'medium' | 'large';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
  view?: ProductView;
}

export default function ProductCard({ product, onSelect, view = 'large' }: ProductCardProps) {
  const title = product.nameEN;

  const isList = view === 'list';
  const isMedium = view === 'medium';

  return (
    <article
      onClick={() => onSelect(product)}
      className={`group cursor-pointer ${isList ? 'flex flex-row items-center gap-6' : 'flex flex-col'}`}
    >
      <motion.div
        initial={{ clipPath: 'inset(100% 0 0 0)' }}
        whileInView={{ clipPath: 'inset(0% 0 0 0)' }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.9, ease: EASE }}
        className={`overflow-hidden bg-bg-card ${
          isList ? 'aspect-[4/3] w-2/5 shrink-0 sm:w-1/3' : 'aspect-[3/4] w-full'
        }`}
      >
        <SilverImage
          src={product.images[0]}
          alt={title}
          className="group-hover:scale-[1.04]"
        />
      </motion.div>

      <div className={`flex flex-col gap-1.5 ${isList ? 'flex-1' : 'pt-5'}`}>
        <h3
          className={`font-[var(--font-serif)] text-fg-primary ${
            isMedium ? 'text-xl' : 'text-2xl'
          }`}
        >
          {title}
        </h3>
        <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-fg-muted">
          <span>
            {product.weightGrams ? `${product.weightGrams} g · ` : ''}
            {product.purity}
          </span>
          <span className="text-fg-primary">
            {product.priceAED !== null
              ? `AED ${product.priceAED.toLocaleString()}`
              : 'Upon Request'}
          </span>
        </div>
        <div className="pt-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(product);
            }}
            className="text-[11px] uppercase tracking-[0.22em] text-fg-primary maison-underline cursor-pointer"
          >
            View
          </button>
        </div>
      </div>
    </article>
  );
}
