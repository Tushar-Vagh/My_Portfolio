import { createContext, useContext, useEffect, useMemo, useRef } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from './useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export const LenisContext = createContext(null);

/**
 * Returns a stable Lenis controller (`scrollTo`, `lock`, `unlock`, `getInstance`)
 * synced with GSAP ScrollTrigger.
 */
export function useLenis() {
  return useContext(LenisContext);
}

/**
 * Initializes Lenis smooth scrolling synchronized with GSAP ScrollTrigger
 * via `gsap.ticker`, and refreshes ScrollTrigger after fonts and images load.
 * Disables smooth scroll when `prefers-reduced-motion` is active.
 */
export function useSmoothScroll() {
  const lenisRef = useRef(null);
  const lockedRef = useRef(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    let cancelled = false;
    const refreshTriggers = () => {
      if (!cancelled) ScrollTrigger.refresh();
    };

    const pendingImages = Array.from(document.querySelectorAll('img')).filter(
      (img) => !img.complete,
    );
    pendingImages.forEach((img) => {
      img.addEventListener('load', refreshTriggers, { once: true });
      img.addEventListener('error', refreshTriggers, { once: true });
    });

    window.addEventListener('load', refreshTriggers, { once: true });
    document.fonts?.ready?.then(refreshTriggers);

    if (prefersReducedMotion) {
      lenisRef.current = null;
      ScrollTrigger.refresh();
      return () => {
        cancelled = true;
        window.removeEventListener('load', refreshTriggers);
        pendingImages.forEach((img) => {
          img.removeEventListener('load', refreshTriggers);
          img.removeEventListener('error', refreshTriggers);
        });
      };
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;
    if (lockedRef.current) {
      lenis.stop();
    }

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      cancelled = true;
      window.removeEventListener('load', refreshTriggers);
      pendingImages.forEach((img) => {
        img.removeEventListener('load', refreshTriggers);
        img.removeEventListener('error', refreshTriggers);
      });
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, [prefersReducedMotion]);

  return useMemo(
    () => ({
      getInstance: () => lenisRef.current,
      lock: () => {
        lockedRef.current = true;
        document.documentElement.style.overflow = 'hidden';
        document.body.style.overflow = 'hidden';
        lenisRef.current?.stop();
      },
      unlock: () => {
        lockedRef.current = false;
        document.documentElement.style.overflow = '';
        document.body.style.overflow = '';
        lenisRef.current?.start();
        ScrollTrigger.refresh();
      },
      scrollTo: (target, options) => {
        if (lockedRef.current) return;
        if (lenisRef.current) {
          lenisRef.current.scrollTo(target, options);
        } else if (typeof target === 'string') {
          document.querySelector(target)?.scrollIntoView({ behavior: 'auto' });
        } else if (typeof target === 'number') {
          window.scrollTo({ top: target, behavior: 'auto' });
        }
      },
    }),
    [],
  );
}
