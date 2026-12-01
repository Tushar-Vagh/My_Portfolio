import gsap from 'gsap';

export const VALID_THEMES = ['default', 'neon', 'amber', 'light'];

const THEME_PREVIEW_BG = {
  default: '#0E0F13',
  neon: '#06080F',
  amber: '#110E0A',
  light: '#F4F1EA',
};

function applyThemeAttribute(theme) {
  const root = document.documentElement;
  if (theme === 'default') {
    root.removeAttribute('data-theme');
  } else {
    root.setAttribute('data-theme', theme);
  }
}

/**
 * Applies a portfolio color theme (`default`, `neon`, `amber`, `light`)
 * using a circular clip-path reveal from the origin coordinates.
 */
export function applyThemeWithCircularReveal(
  nextTheme,
  { originX, originY, prefersReducedMotion = false } = {},
) {
  const normalized = VALID_THEMES.includes(nextTheme) ? nextTheme : 'default';
  const cx = originX ?? Math.round(window.innerWidth / 2);
  const cy = originY ?? Math.round(window.innerHeight / 2);
  const maxRadius = Math.hypot(
    Math.max(cx, window.innerWidth - cx),
    Math.max(cy, window.innerHeight - cy),
  );

  if (prefersReducedMotion) {
    applyThemeAttribute(normalized);
    return;
  }

  if (typeof document.startViewTransition === 'function') {
    const transition = document.startViewTransition(() => {
      applyThemeAttribute(normalized);
    });

    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${cx}px ${cy}px)`,
              `circle(${maxRadius}px at ${cx}px ${cy}px)`,
            ],
          },
          {
            duration: 620,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)',
          },
        );
      })
      .catch(() => {});
    return;
  }

  // Fallback circular overlay reveal for browsers without View Transitions.
  const overlay = document.createElement('div');
  overlay.setAttribute('aria-hidden', 'true');
  overlay.style.position = 'fixed';
  overlay.style.inset = '0';
  overlay.style.zIndex = '95';
  overlay.style.pointerEvents = 'none';
  overlay.style.backgroundColor = THEME_PREVIEW_BG[normalized] ?? '#0E0F13';
  overlay.style.clipPath = `circle(0px at ${cx}px ${cy}px)`;
  document.body.appendChild(overlay);

  gsap.to(overlay, {
    clipPath: `circle(${maxRadius}px at ${cx}px ${cy}px)`,
    duration: 0.45,
    ease: 'power3.out',
    onComplete: () => {
      applyThemeAttribute(normalized);
      gsap.to(overlay, {
        opacity: 0,
        duration: 0.25,
        onComplete: () => overlay.remove(),
      });
    },
  });
}

export function getActiveTheme() {
  if (typeof document === 'undefined') return 'default';
  return document.documentElement.getAttribute('data-theme') || 'default';
}
