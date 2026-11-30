import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import SilverImage from './SilverImage';
import type { CategoryInfo } from '../types/product';

const EASE = [0.23, 1, 0.32, 1] as const;

interface CategoryTileProps {
  category: CategoryInfo;
  count: number;
  className?: string;
}

export default function CategoryTile({ category, count, className = '' }: CategoryTileProps) {
  const { lang, t } = useLanguage();
  const title = lang === 'ar' ? category.nameAR : category.nameEN;

  return (
    <Link
      to={`/${category.slug}`}
      className={`group block py-6 md:py-8 px-4 md:px-6 ${className}`}
    >
      <motion.div
        initial={{ clipPath: 'inset(100% 0 0 0)' }}
        whileInView={{ clipPath: 'inset(0% 0 0 0)' }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: EASE }}
        className="aspect-[3/4] w-full overflow-hidden mb-5"
      >
        <SilverImage
          src={category.image}
          alt={title}
          className="saturate-75 group-hover:saturate-100 group-hover:scale-[1.04]"
        />
      </motion.div>

      <h3 className="font-[var(--font-serif)] text-2xl text-fg-primary">
        <span className="maison-underline">{title}</span>
      </h3>

      <div className="mt-2 flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-fg-muted">
        <span>{t(`${count} pieces`, `${count} قطع`)}</span>
        <ArrowRight className="w-3.5 h-3.5 text-fg-primary rtl:rotate-180" strokeWidth={1.2} />
      </div>
    </Link>
  );
}
