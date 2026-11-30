import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { CategoryInfo } from '../types/product';

interface FeatureTileProps {
  category: CategoryInfo;
}

export default function FeatureTile({ category }: FeatureTileProps) {
  const { lang, t } = useLanguage();
  const reduceMotion = useReducedMotion();
  const title = lang === 'ar' ? category.nameAR : category.nameEN;
  const subtitle = lang === 'ar' ? category.subtitleAR : category.subtitleEN;
  const description = lang === 'ar' ? category.descriptionAR : category.descriptionEN;

  return (
    <Link
      to={`/${category.slug}`}
      className="group relative block h-[65vh] min-h-[520px] overflow-hidden bg-bg-deep transition-transform duration-150 ease-out active:scale-[0.995] lg:h-[85vh]"
    >
      <motion.div
        initial={reduceMotion ? { opacity: 0 } : { opacity: 1, clipPath: 'inset(100% 0 0 0)' }}
        whileInView={
          reduceMotion ? { opacity: 1 } : { opacity: 1, clipPath: 'inset(0% 0 0 0)' }
        }
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: reduceMotion ? 0.2 : 0.75, ease: [0.23, 1, 0.32, 1] }}
        className="h-full w-full"
      >
        <img
          src={category.image}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.035]"
        />
      </motion.div>

      <div className="absolute inset-0 bg-bg-deep/30" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-4 border border-fg-on-dark/20 transition-colors duration-500 group-hover:border-fg-on-dark/40 md:inset-6"
        aria-hidden="true"
      />

      <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-4 p-8 md:p-12">
        <span className="max-w-[60%] text-[10px] uppercase leading-relaxed tracking-[0.28em] text-fg-on-dark/65">
          {subtitle}
        </span>
        <span className="font-[var(--font-serif)] text-2xl text-fg-on-dark/55">
          {category.index}
        </span>
      </div>

      <div className="absolute inset-x-0 bottom-0 p-8 md:p-12">
        <div className="mb-5 h-px w-10 bg-fg-on-dark/55" aria-hidden="true" />
        <h2 className="font-[var(--font-serif)] text-4xl uppercase text-fg-on-dark md:text-5xl">
          {title}
        </h2>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-fg-on-dark/80">
          {description}
        </p>
        <div className="mt-6 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-fg-on-dark">
          <span className="maison-underline">
            {t(`Explore ${category.nameEN}`, `استكشف ${category.nameAR}`)}
          </span>
          <ArrowRight
            className="w-4 h-4 transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-1.5 rtl:rotate-180 rtl:group-hover:-translate-x-1.5"
            strokeWidth={1.2}
          />
        </div>
      </div>
    </Link>
  );
}
