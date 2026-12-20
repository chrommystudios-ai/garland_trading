import { motion } from 'framer-motion';
import SilverImage from './SilverImage';
import type { Product } from '../types/product';

const EASE = [0.23, 1, 0.32, 1] as const;

export type ProductView = 'medium' | 'large';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
  view?: ProductView;
}

export default function ProductCard({ product, onSelect, view = 'medium' }: ProductCardProps) {
  const title = product.nameEN;
  const isMedium = view === 'medium';

  return (
    <article
      onClick={() => onSelect(product)}
      className="group cursor-pointer flex flex-col"
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE }}
        className="overflow-hidden bg-bg-card aspect-[3/4] w-full"
      >
        <SilverImage
          src={product.images[0]}
          alt={title}
          className="group-hover:scale-[1.04]"
        />
      </motion.div>

      <div className="flex flex-col gap-2.5 pt-4">
        <h3
          className={`font-[var(--font-serif)] text-fg-primary leading-snug ${
            isMedium ? 'text-lg sm:text-xl' : 'text-2xl'
          }`}
        >
          {title}
        </h3>

        <div>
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
