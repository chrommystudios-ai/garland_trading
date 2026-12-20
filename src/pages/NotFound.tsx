import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageBackground from '../components/PageBackground';

export default function NotFound() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="relative min-h-[80vh] text-fg-primary flex flex-col items-center justify-center px-6 pt-20 text-center"
    >
      <PageBackground variant="gradient" mode="fixed" opacityClassName="opacity-70" />

      <div className="relative z-10 flex flex-col items-center">
        <p className="text-[11px] uppercase tracking-[0.22em] text-fg-muted mb-4">404</p>
        <h1 className="font-[var(--font-serif)] text-5xl md:text-7xl text-fg-primary">
          Page Not Found
        </h1>
        <p className="text-sm text-fg-secondary mt-4 max-w-md">
          The collection or page you are looking for is not available.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-8 text-[11px] uppercase tracking-[0.22em]">
          <Link to="/kids" className="text-fg-primary maison-underline">
            Explore Kids Collection
          </Link>
          <Link
            to="/"
            className="text-fg-muted hover:text-fg-primary transition-colors maison-underline"
          >
            Return to Garland Trading
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
