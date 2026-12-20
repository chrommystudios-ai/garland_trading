import { useRef } from 'react';
import type { PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import type { CategoryInfo } from '../types/product';

interface FeatureTileProps {
  category: CategoryInfo;
}

export default function FeatureTile({ category }: FeatureTileProps) {
  const reduceMotion = useReducedMotion();
  const cardRef = useRef<HTMLAnchorElement>(null);

  const title = category.nameEN;

  const handlePointerMove = (event: PointerEvent<HTMLAnchorElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    el.style.setProperty('--my', `${event.clientY - rect.top}px`);
  };

  return (
    <Link
      ref={cardRef}
      to={`/${category.slug}`}
      onPointerMove={handlePointerMove}
      className="group relative flex aspect-[4/5] w-full flex-col items-center overflow-hidden border hairline bg-[linear-gradient(180deg,var(--bg-card)_0%,var(--bg-soft)_65%,var(--bg-deep)_100%)] px-8 pt-8 pb-0 transition-colors duration-500 hover:border-silver/40 active:scale-[0.995] sm:aspect-[3/2] sm:pt-6 md:px-10 md:pt-7"
    >
      {/* Cursor-tracked silver spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(460px circle at var(--mx, 50%) var(--my, 50%), rgba(207, 220, 235, 0.12), transparent 65%)',
        }}
      />

      {/* Centered title & framed CTA */}
      <div className="relative z-10 flex flex-col items-center text-center">
        <h2 className="font-[var(--font-serif)] text-3xl uppercase tracking-[0.06em] text-fg-primary transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-0.5 md:text-4xl">
          {title}
        </h2>
      </div>

      {/* Full-bleed silver image */}
      <motion.div
        initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 1.06 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: reduceMotion ? 0.2 : 0.9, ease: [0.23, 1, 0.32, 1] }}
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <img
          src={category.image}
          alt={title}
          loading="lazy"
          className="h-full w-full scale-[1.18] object-cover [transform:translate(-6%,6%)] transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.24] sm:[transform:translate(0,6%)] md:[transform:translate(0,0)] md:object-[center_12%]"
        />
      </motion.div>

      {/* Lift dark studio shadows into theme blue while preserving silver highlights */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[#06132E] mix-blend-lighten"
      />

      {/* Legibility gradient over the image */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(180deg,rgba(6,19,46,0.78)_0%,rgba(6,19,46,0.22)_45%,rgba(6,19,46,0.68)_100%)]"
      />
    </Link>
  );
}
