import { MotionConfig } from 'framer-motion';
import { LenisContext, useSmoothScroll } from '../hooks/useSmoothScroll';

/**
 * Root motion wrapper that enforces Framer Motion's `reducedMotion="user"`
 * and provides Lenis + GSAP ScrollTrigger sync across the application.
 */
export function MotionProvider({ children }) {
  const lenisController = useSmoothScroll();

  return (
    <LenisContext.Provider value={lenisController}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LenisContext.Provider>
  );
}
