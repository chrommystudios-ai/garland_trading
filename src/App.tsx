import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { LanguageProvider } from './context/LanguageContext';
import { useLenisScroll } from './hooks/useLenisScroll';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import Home from './pages/Home';
import CategoryPage from './pages/CategoryPage';
import NotFound from './pages/NotFound';

function AppRoutes() {
  const location = useLocation();
  useLenisScroll();

  return (
    <div className="min-h-screen flex flex-col bg-bg-primary text-fg-primary">
      <Navbar />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/coins" element={<CategoryPage slug="coins" />} />
            <Route path="/bars" element={<CategoryPage slug="bars" />} />
            <Route path="/men" element={<CategoryPage slug="men" />} />
            <Route path="/women" element={<CategoryPage slug="women" />} />
            <Route path="/pooja" element={<CategoryPage slug="pooja" />} />
            <Route path="/novelties" element={<CategoryPage slug="novelties" />} />
            <Route path="/custom" element={<CategoryPage slug="custom" />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <AppRoutes />
      </LanguageProvider>
    </MotionConfig>
  );
}
