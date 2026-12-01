import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useFinePointer } from '../hooks/useMediaQuery';
import { useReducedMotion } from '../hooks/useReducedMotion';

const INTERACTIVE_SELECTOR = '[data-cursor], a, button, [role="button"]';
const MAGNETIC_SELECTOR =
  'button:not([disabled]):not([data-magnetic="false"]), [data-magnetic]:not([data-magnetic="false"])';

function getThemeCssVar(name, fallback) {
  if (typeof document === 'undefined') return fallback;
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
}

function hexToRgba(hex, alpha) {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return `rgba(236, 232, 225, ${alpha})`;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function getCursorVariantStyle(variantKey) {
  const textHex = getThemeCssVar('--color-text', '#ECE8E1');
  const accentHex = getThemeCssVar('--color-accent', '#3D5AFE');

  const variants = {
    default: {
      ringScale: 1,
      ringBg: hexToRgba(accentHex, 0),
      ringBorder: hexToRgba(textHex, 0.45),
      ringOpacity: 1,
      dotScale: 1,
      dotOpacity: 1,
      labelOpacity: 0,
    },
    pointer: {
      ringScale: 1.65,
      ringBg: hexToRgba(accentHex, 0.14),
      ringBorder: accentHex,
      ringOpacity: 1,
      dotScale: 0.45,
      dotOpacity: 0.9,
      labelOpacity: 0,
    },
    view: {
      ringScale: 2.35,
      ringBg: accentHex,
      ringBorder: accentHex,
      ringOpacity: 1,
      dotScale: 0,
      dotOpacity: 0,
      labelOpacity: 1,
    },
    text: {
      ringScale: 0.75,
      ringBg: hexToRgba(accentHex, 0),
      ringBorder: hexToRgba(textHex, 0.35),
      ringOpacity: 0.75,
      dotScale: 0.65,
      dotOpacity: 1,
      labelOpacity: 0,
    },
    hidden: {
      ringScale: 0.5,
      ringBg: hexToRgba(accentHex, 0),
      ringBorder: hexToRgba(textHex, 0),
      ringOpacity: 0,
      dotScale: 0,
      dotOpacity: 0,
      labelOpacity: 0,
    },
  };

  return variants[variantKey] ?? variants.default;
}

const VALID_VARIANTS = new Set(['default', 'pointer', 'view', 'text', 'hidden']);

const VARIANT_ALIASES = {
  project: 'view',
  magnetic: 'pointer',
  none: 'hidden',
};

function resolveCursorState(target) {
  if (!(target instanceof Element)) {
    return { variant: 'default', label: 'VIEW' };
  }

  const matched = target.closest(INTERACTIVE_SELECTOR);
  if (!matched) {
    return { variant: 'default', label: 'VIEW' };
  }

  const explicit = matched.getAttribute('data-cursor')?.trim().toLowerCase();
  const normalized = explicit ? VARIANT_ALIASES[explicit] ?? explicit : 'pointer';
  const variant = VALID_VARIANTS.has(normalized) ? normalized : 'pointer';
  const label = matched.getAttribute('data-cursor-text')?.trim() || 'VIEW';

  return { variant, label };
}

/**
 * Custom desktop cursor with an instant dot, smooth-lagged outer ring,
 * `data-cursor` style resolution, and magnetic proximity pull on buttons.
 * Automatically hidden on touch / coarse-pointer devices.
 */
export function CustomCursor() {
  const isFinePointer = useFinePointer();
  const prefersReducedMotion = useReducedMotion();

  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const labelRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    if (!isFinePointer) return undefined;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const labelEl = labelRef.current;
    const glow = glowRef.current;
    if (!dot || !ring || !labelEl || !glow) return undefined;

    const root = document.documentElement;
    root.classList.add('has-custom-cursor');

    gsap.set([dot, ring, labelEl, glow], {
      xPercent: -50,
      yPercent: -50,
      opacity: 0,
    });

    const setDotX = gsap.quickSetter(dot, 'x', 'px');
    const setDotY = gsap.quickSetter(dot, 'y', 'px');
    const setRingX = gsap.quickSetter(ring, 'x', 'px');
    const setRingY = gsap.quickSetter(ring, 'y', 'px');
    const setLabelX = gsap.quickSetter(labelEl, 'x', 'px');
    const setLabelY = gsap.quickSetter(labelEl, 'y', 'px');
    const setGlowX = gsap.quickSetter(glow, 'x', 'px');
    const setGlowY = gsap.quickSetter(glow, 'y', 'px');

    const pointer = { x: 0, y: 0, ringX: 0, ringY: 0, visible: false, pressed: false };
    let currentVariant = 'default';
    let currentLabel = 'VIEW';

    const magneticStates = new WeakMap();
    const activeMagneticEls = new Set();

    const applyVariantStyles = (variantKey, text, pressed) => {
      const style = getCursorVariantStyle(variantKey);
      const pressFactor = pressed ? 0.88 : 1;
      const duration = prefersReducedMotion ? 0.01 : 0.25;

      if (text !== currentLabel) {
        currentLabel = text;
        labelEl.textContent = text;
      }

      gsap.to(ring, {
        scale: style.ringScale * pressFactor,
        backgroundColor: style.ringBg,
        borderColor: style.ringBorder,
        opacity: pointer.visible ? style.ringOpacity : 0,
        duration,
        ease: 'power3.out',
        overwrite: 'auto',
      });

      gsap.to(dot, {
        scale: style.dotScale * pressFactor,
        opacity: pointer.visible ? style.dotOpacity : 0,
        duration: prefersReducedMotion ? 0.01 : 0.18,
        ease: 'power2.out',
        overwrite: 'auto',
      });

      gsap.to(labelEl, {
        scale: pressFactor,
        opacity: pointer.visible ? style.labelOpacity : 0,
        duration: prefersReducedMotion ? 0.01 : 0.2,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    };

    const resetMagneticElement = (el, immediate = false) => {
      const state = magneticStates.get(el);
      if (!state || !state.active) return;
      state.active = false;
      activeMagneticEls.delete(el);

      if (immediate || prefersReducedMotion) {
        gsap.killTweensOf(state);
        state.x = 0;
        state.y = 0;
        el.style.translate = '';
        return;
      }

      gsap.to(state, {
        x: 0,
        y: 0,
        duration: 0.65,
        ease: 'elastic.out(1, 0.45)',
        overwrite: 'auto',
        onUpdate: () => {
          el.style.translate = `${state.x}px ${state.y}px`;
        },
        onComplete: () => {
          if (!state.active) el.style.translate = '';
        },
      });
    };

    const resetAllMagnetic = (immediate = false) => {
      for (const el of Array.from(activeMagneticEls)) {
        resetMagneticElement(el, immediate);
      }
    };

    const updateMagneticElements = (clientX, clientY) => {
      if (prefersReducedMotion) return;

      const candidates = document.querySelectorAll(MAGNETIC_SELECTOR);
      for (const el of candidates) {
        if (el.parentElement?.closest('[data-magnetic]:not([data-magnetic="false"])')) {
          continue;
        }

        let state = magneticStates.get(el);
        if (!state) {
          state = { x: 0, y: 0, active: false };
          magneticStates.set(el, state);
        }

        const rect = el.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) continue;

        // Subtract current translation so proximity checks stay anchored to rest bounds.
        const restLeft = rect.left - state.x;
        const restTop = rect.top - state.y;
        const centerX = restLeft + rect.width / 2;
        const centerY = restTop + rect.height / 2;

        const padding = Number(el.getAttribute('data-magnetic-radius')) || 28;
        const dx = clientX - centerX;
        const dy = clientY - centerY;
        const isNear =
          Math.abs(dx) <= rect.width / 2 + padding &&
          Math.abs(dy) <= rect.height / 2 + padding;

        if (isNear) {
          const strength = Number(el.getAttribute('data-magnetic-strength')) || 0.28;
          const maxPull = 12;
          const targetX = Math.max(-maxPull, Math.min(maxPull, dx * strength));
          const targetY = Math.max(-maxPull, Math.min(maxPull, dy * strength));

          state.active = true;
          activeMagneticEls.add(el);

          gsap.to(state, {
            x: targetX,
            y: targetY,
            duration: 0.35,
            ease: 'power3.out',
            overwrite: 'auto',
            onUpdate: () => {
              el.style.translate = `${state.x}px ${state.y}px`;
            },
          });
        } else if (state.active) {
          resetMagneticElement(el);
        }
      }
    };

    const hideCursor = () => {
      if (!pointer.visible) return;
      pointer.visible = false;
      pointer.pressed = false;
      resetAllMagnetic();
      gsap.to([dot, ring, labelEl, glow], {
        opacity: 0,
        duration: 0.25,
        overwrite: 'auto',
      });
    };

    const handlePointerMove = (event) => {
      if (event.pointerType === 'touch') {
        hideCursor();
        return;
      }

      const { clientX, clientY, target } = event;
      pointer.x = clientX;
      pointer.y = clientY;

      if (!pointer.visible) {
        pointer.visible = true;
        pointer.ringX = clientX;
        pointer.ringY = clientY;
        setRingX(clientX);
        setRingY(clientY);
        setLabelX(clientX);
        setLabelY(clientY);
        setGlowX(clientX);
        setGlowY(clientY);
        gsap.to(glow, {
          opacity: 1,
          duration: prefersReducedMotion ? 0.01 : 0.35,
          overwrite: 'auto',
        });
        applyVariantStyles(currentVariant, currentLabel, pointer.pressed);
      }

      setDotX(clientX);
      setDotY(clientY);

      const { variant, label } = resolveCursorState(target);
      if (variant !== currentVariant || label !== currentLabel) {
        currentVariant = variant;
        applyVariantStyles(currentVariant, label, pointer.pressed);
      }

      updateMagneticElements(clientX, clientY);
    };

    const handlePointerDown = (event) => {
      if (event.pointerType === 'touch') return;
      pointer.pressed = true;
      applyVariantStyles(currentVariant, currentLabel, true);
    };

    const handlePointerUp = () => {
      if (!pointer.pressed) return;
      pointer.pressed = false;
      applyVariantStyles(currentVariant, currentLabel, false);
    };

    const tick = () => {
      if (!pointer.visible) return;
      if (prefersReducedMotion) {
        pointer.ringX = pointer.x;
        pointer.ringY = pointer.y;
      } else {
        const lerpFactor = 1 - Math.pow(1 - 0.16, gsap.ticker.deltaRatio());
        pointer.ringX += (pointer.x - pointer.ringX) * lerpFactor;
        pointer.ringY += (pointer.y - pointer.ringY) * lerpFactor;
      }
      setRingX(pointer.ringX);
      setRingY(pointer.ringY);
      setLabelX(pointer.ringX);
      setLabelY(pointer.ringY);
      setGlowX(pointer.ringX);
      setGlowY(pointer.ringY);
    };

    gsap.ticker.add(tick);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    document.documentElement.addEventListener('mouseleave', hideCursor);
    window.addEventListener('blur', hideCursor);

    return () => {
      root.classList.remove('has-custom-cursor');
      gsap.ticker.remove(tick);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      document.documentElement.removeEventListener('mouseleave', hideCursor);
      window.removeEventListener('blur', hideCursor);
      resetAllMagnetic(true);
      gsap.killTweensOf([dot, ring, labelEl, glow]);
    };
  }, [isFinePointer, prefersReducedMotion]);

  if (!isFinePointer) return null;

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div
          ref={glowRef}
          className="fixed left-0 top-0 h-[560px] w-[560px] rounded-full will-change-transform sm:h-[680px] sm:w-[680px]"
          style={{
            background:
              'radial-gradient(circle, color-mix(in srgb, var(--color-accent) 18%, transparent) 0%, color-mix(in srgb, var(--color-accent) 7%, transparent) 42%, transparent 72%)',
          }}
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[100] overflow-hidden"
      >
        <div
          ref={ringRef}
          className="fixed left-0 top-0 h-9 w-9 rounded-full border border-text/45 will-change-transform"
        />
        <span
          ref={labelRef}
          className="fixed left-0 top-0 select-none font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-on-accent will-change-transform"
        >
          VIEW
        </span>
        <div
          ref={dotRef}
          className="fixed left-0 top-0 h-2 w-2 rounded-full bg-text will-change-transform"
        />
      </div>
    </>
  );
}
