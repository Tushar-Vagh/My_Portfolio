import { useSyncExternalStore } from 'react';

const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine)';
const DESKTOP_INTERACTIVE_QUERY =
  '(min-width: 768px) and (hover: hover) and (pointer: fine)';

/**
 * Reactively evaluates a CSS media query via `useSyncExternalStore`.
 */
export function useMediaQuery(query, serverFallback = false) {
  return useSyncExternalStore(
    (callback) => {
      if (typeof window === 'undefined' || !window.matchMedia) return () => {};
      const mq = window.matchMedia(query);
      mq.addEventListener('change', callback);
      return () => mq.removeEventListener('change', callback);
    },
    () => {
      if (typeof window === 'undefined' || !window.matchMedia) return serverFallback;
      return window.matchMedia(query).matches;
    },
    () => serverFallback,
  );
}

export function useFinePointer() {
  return useMediaQuery(FINE_POINTER_QUERY, false);
}

export function useDesktopInteractive() {
  return useMediaQuery(DESKTOP_INTERACTIVE_QUERY, false);
}
