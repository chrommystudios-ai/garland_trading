import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-[80vh] bg-bg-primary text-fg-primary flex flex-col items-center justify-center px-6 pt-20 text-center"
    >
      <p className="text-[11px] uppercase tracking-[0.22em] text-fg-muted mb-4">404</p>
      <h1 className="font-[var(--font-serif)] text-5xl md:text-7xl text-fg-primary">
        {t('Page Not Found', 'الصفحة غير موجودة')}
      </h1>
      <p className="text-sm text-fg-muted mt-4 max-w-md">
        {t(
          'The collection or page you are looking for is not available.',
          'المجموعة أو الصفحة المطلوبة غير متوفرة حالياً.'
        )}
      </p>
      <Link
        to="/"
        className="mt-8 text-[11px] uppercase tracking-[0.22em] text-fg-primary maison-underline"
      >
        {t('Return to Garland Trading', 'العودة إلى الرئيسية')}
      </Link>
    </motion.div>
  );
}
