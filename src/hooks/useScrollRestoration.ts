import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import { scrollToInstant } from './useLenisScroll';

export function useScrollRestoration() {
  const location = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    const storageKey = `scroll:${location.key}`;
    const onScroll = () => {
      sessionStorage.setItem(storageKey, String(window.scrollY));
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    let rafId = 0;
    if (navigationType === 'POP') {
      const saved = sessionStorage.getItem(storageKey);
      if (saved !== null) {
        const target = Number(saved);
        rafId = requestAnimationFrame(() => scrollToInstant(target));
      }
    } else {
      scrollToInstant(0);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, [location.key, navigationType]);
}
