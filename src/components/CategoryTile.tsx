import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import SilverImage from './SilverImage';

const EASE = [0.23, 1, 0.32, 1] as const;

export interface CategoryTileItem {
  readonly slug: string;
  readonly index: string;
  readonly nameEN: string;
  readonly image: string;
}

interface CategoryTileProps {
  category: CategoryTileItem;
  count: number;
  to?: string;
  className?: string;
}

export default function CategoryTile({
  category,
  count,
  to,
  className = '',
}: CategoryTileProps) {
  const title = category.nameEN;
  const target = to ?? `/${category.slug}`;

  return (
    <Link
      to={target}
      className={`group block py-6 md:py-8 px-3 sm:px-4 md:px-5 ${className}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.6, ease: EASE }}
        className="aspect-[3/4] w-full overflow-hidden mb-5 bg-bg-card"
      >
        <SilverImage
          src={category.image}
          alt={title}
          className="group-hover:scale-[1.04]"
        />
      </motion.div>

      <p className="text-[10px] uppercase tracking-[0.22em] text-fg-muted mb-1.5">
        {category.index}
      </p>

      <h3 className="font-[var(--font-serif)] text-xl md:text-2xl text-fg-primary">
        <span className="maison-underline">{title}</span>
      </h3>

      <div className="mt-2.5 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-fg-muted">
        <span>
          {count} {count === 1 ? 'piece' : 'pieces'}
        </span>
        <ArrowRight
          className="w-3.5 h-3.5 text-fg-primary transition-transform duration-300 group-hover:translate-x-1"
          strokeWidth={1.2}
        />
      </div>
    </Link>
  );
}
