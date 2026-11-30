import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

const EASE = [0.23, 1, 0.32, 1] as const;

export default function Hero() {
  const { t } = useLanguage();

  const scrollToCollection = () => {
    document.getElementById('coins-bars')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen bg-bg-primary pt-16 flex items-stretch overflow-hidden">
      <div className="w-full px-[6vw] lg:px-[8vw] py-10 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left 5 Columns */}
        <div className="lg:col-span-5 flex flex-col justify-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="text-[11px] uppercase tracking-[0.22em] text-fg-muted mb-8"
          >
            {t('SILVER 999 · DUBAI', 'فضة ٩٩٩ · دبي')}
          </motion.p>

          <h1 className="font-[var(--font-serif)] text-[13vw] sm:text-[9vw] lg:text-[6.8vw] leading-[0.94] tracking-[-0.02em] text-fg-primary">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.12, ease: EASE }}
              className="block"
            >
              {t('Silver,', 'الفضة،')}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.24, ease: EASE }}
              className="block italic"
            >
              {t('considered.', 'بتأمل.')}
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.36, ease: EASE }}
            className="text-sm text-fg-muted mt-8 max-w-sm leading-relaxed"
          >
            {t(
              'Assay-certified bullion and quiet sterling objects crafted for our Dubai house.',
              'سبائك معتمدة وقطع فضة إسترلينية مصاغة بهدوء وأناقة لدارنا في دبي.'
            )}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.48, ease: EASE }}
            className="mt-10"
          >
            <button
              type="button"
              onClick={scrollToCollection}
              className="text-[11px] uppercase tracking-[0.22em] text-fg-primary maison-underline cursor-pointer"
            >
              {t('Discover the Collection', 'اكتشف المجموعة')}
            </button>
          </motion.div>
        </div>

        {/* Right 7 Columns: Tall Editorial Photo with Clip-Path Wipe */}
        <div className="lg:col-span-7 relative ms-auto h-[36vh] min-h-[260px] w-full max-w-[480px] lg:h-[46vh] lg:max-h-[540px]">
          <motion.div
            initial={{ clipPath: 'inset(100% 0 0 0)' }}
            animate={{ clipPath: 'inset(0% 0 0 0)' }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
            className="relative w-full h-full overflow-hidden bg-bg-card"
          >
            <img
              src="/hero-silver-bars.webp"
              alt="Fine silver bars in a vault"
              className="w-full h-full object-cover"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-bg-deep/10"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-4 border border-fg-on-dark/20"
              aria-hidden="true"
            />
          </motion.div>
        </div>
      </div>

      {/* Slim Vertical Text "Scroll" at the Edge */}
      <button
        type="button"
        onClick={scrollToCollection}
        aria-label="Scroll to collection"
        className="hidden lg:block absolute bottom-10 end-6 text-[10px] uppercase tracking-[0.25em] text-fg-muted hover:text-accent-blue transition-colors cursor-pointer"
        style={{ writingMode: 'vertical-rl' }}
      >
        {t('Scroll', 'تمرير')}
      </button>
    </section>
  );
}
