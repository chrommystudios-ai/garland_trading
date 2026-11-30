import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface GalleryProps {
  images: [string, string, string];
  alt: string;
}

export default function Gallery({ images, alt }: GalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomOrigin, setZoomOrigin] = useState('center center');
  const [isZoomed, setIsZoomed] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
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
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX === null) return;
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
        className="relative flex-1 min-h-[300px] md:min-h-[420px] w-full overflow-hidden bg-bg-soft cursor-zoom-in"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={activeIndex}
            src={images[activeIndex]}
            alt={`${alt} — ${activeIndex + 1}`}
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

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handlePrev();
          }}
          aria-label="Previous image"
          className="absolute start-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-bg-card/90 border hairline text-fg-primary flex items-center justify-center cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4 rtl:rotate-180" strokeWidth={1.2} />
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleNext();
          }}
          aria-label="Next image"
          className="absolute end-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-bg-card/90 border hairline text-fg-primary flex items-center justify-center cursor-pointer"
        >
          <ChevronRight className="w-4 h-4 rtl:rotate-180" strokeWidth={1.2} />
        </button>
      </div>

      {/* 3 Small Thumbnails Beneath */}
      <div className="flex items-center justify-center gap-3 mt-5">
        {images.map((img, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setActiveIndex(idx)}
            aria-label={`Select image ${idx + 1}`}
            className={`w-16 h-20 overflow-hidden border transition-opacity cursor-pointer ${
              activeIndex === idx ? 'border-fg-primary opacity-100' : 'hairline opacity-50 hover:opacity-85'
            }`}
          >
            <img src={img} alt={`${alt} thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
