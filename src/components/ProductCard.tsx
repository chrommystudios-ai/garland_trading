import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import SilverImage from './SilverImage';
import type { Product } from '../types/product';

const EASE = [0.23, 1, 0.32, 1] as const;

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
}

export default function ProductCard({ product, onSelect }: ProductCardProps) {
  const { lang, t } = useLanguage();
  const title = lang === 'ar' ? product.nameAR : product.nameEN;

  return (
    <article
      onClick={() => onSelect(product)}
      className="group cursor-pointer flex flex-col"
    >
      <motion.div
        initial={{ clipPath: 'inset(100% 0 0 0)' }}
        whileInView={{ clipPath: 'inset(0% 0 0 0)' }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.9, ease: EASE }}
        className="aspect-[3/4] w-full overflow-hidden bg-bg-card"
      >
        <SilverImage
          src={product.images[0]}
          alt={title}
          className="group-hover:scale-[1.04]"
        />
      </motion.div>

      <div className="pt-5 flex flex-col gap-1.5">
        <h3 className="font-[var(--font-serif)] text-2xl text-fg-primary">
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
              : t('Upon Request', 'عند الطلب')}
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
            {t('View', 'عرض')}
          </button>
        </div>
      </div>
    </article>
  );
}
