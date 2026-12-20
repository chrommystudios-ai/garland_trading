import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface GalleryProps {
  images: readonly string[];
  alt: string;
  onClose?: () => void;
}

export default function Gallery({ images, alt, onClose }: GalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomOrigin, setZoomOrigin] = useState('center center');
  const [isZoomed, setIsZoomed] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const hasMultiple = images.length > 1;
  const safeIndex = activeIndex < images.length ? activeIndex : 0;
  const currentImage = images[safeIndex] ?? images[0] ?? '';

  const handlePrev = () => {
    if (!hasMultiple) return;
    setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    if (!hasMultiple) return;
    setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin(`${x}% ${y}%`);
    setIsZoomed(true);
  };

  const handleMouseLeave = () => {
    setIsZoomed(false);
    setZoomOrigin('center center');
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!hasMultiple) return;
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!hasMultiple || touchStartX === null) return;
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) handleNext();
      else handlePrev();
    }
    setTouchStartX(null);
  };

  return (
    <div className="flex flex-col h-full bg-bg-card p-6 md:p-10 justify-between">
      {/* Main Image */}
      <div
        className="relative aspect-[4/5] sm:aspect-[4/3] lg:aspect-auto lg:flex-1 lg:min-h-[420px] w-full overflow-hidden bg-bg-soft cursor-zoom-in"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={currentImage}
            src={currentImage}
            alt={hasMultiple ? `${alt} — ${safeIndex + 1}` : alt}
            decoding="async"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            style={{
              transformOrigin: zoomOrigin,
              transform: isZoomed ? 'scale(1.5)' : 'scale(1)',
            }}
            className="w-full h-full object-cover transition-transform duration-200 ease-out select-none"
          />
        </AnimatePresence>

        {onClose && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            aria-label="Close modal"
            className="absolute end-3 top-3 z-20 flex h-9 w-9 items-center justify-center border hairline bg-bg-card/90 text-fg-primary cursor-pointer lg:hidden"
          >
            <X className="w-4 h-4" strokeWidth={1.2} />
          </button>
        )}
      </div>

      {/* Thumbnails (only when multiple images exist) */}
      {hasMultiple && (
        <div className="flex items-center justify-center gap-3 mt-5">
          {images.map((img, idx) => (
            <button
              key={img}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Select image ${idx + 1}`}
              aria-pressed={safeIndex === idx}
              className={`w-16 h-20 overflow-hidden border transition-opacity cursor-pointer ${
                safeIndex === idx ? 'border-fg-primary opacity-100' : 'hairline opacity-50 hover:opacity-85'
              }`}
            >
              <img
                src={img}
                alt={`${alt} thumbnail ${idx + 1}`}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
