import { useState } from 'react';

interface SilverImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}

const FALLBACK_SVG =
  'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="800" height="1000" viewBox="0 0 800 1000"%3E%3Crect width="800" height="1000" fill="%23102552"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" fill="%2396AACB" font-family="Jost%2C sans-serif" font-size="18" letter-spacing="6"%3EGARLAND TRADING%3C/text%3E%3C/svg%3E';

export default function SilverImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
}: SilverImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  return (
    <div className="relative w-full h-full overflow-hidden bg-bg-card">
      {!loaded && !error && <div className="absolute inset-0 pearl-skeleton" />}
      <img
        src={error ? FALLBACK_SVG : src}
        alt={alt}
        loading={loading}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => {
          setError(true);
          setLoaded(true);
        }}
        className={`block w-full h-full object-cover transition-all duration-[1400ms] ease-out ${
          loaded ? 'opacity-100 blur-0' : 'opacity-0 blur-sm'
        } ${className}`}
      />
    </div>
  );
}
