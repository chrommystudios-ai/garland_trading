import { Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { useLenisScroll } from './hooks/useLenisScroll';
import ErrorBoundary from './components/ErrorBoundary';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import CategoryPage from './pages/CategoryPage';
import NotFound from './pages/NotFound';

function AppRoutes() {
  useLenisScroll();

  return (
    <div className="min-h-screen flex flex-col bg-bg-primary text-fg-primary">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:border focus:border-fg-primary focus:bg-bg-primary focus:px-4 focus:py-2.5 focus:text-[11px] focus:uppercase focus:tracking-[0.22em] focus:text-fg-primary"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/kids" element={<CategoryPage />} />
          <Route path="/kids/:subcategory" element={<CategoryPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <AppRoutes />
      </MotionConfig>
    </ErrorBoundary>
  );
}
