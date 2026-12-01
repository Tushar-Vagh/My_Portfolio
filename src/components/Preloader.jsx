import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { profile } from '../data/content';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useLenis } from '../hooks/useSmoothScroll';

const PRELOADER_STORAGE_KEY = 'portfolio_preloader_seen';
const FLAT_CURVE_PATH = 'M0,0 L1440,0 Q720,0 0,0 Z';
const DEEP_CURVE_PATH = 'M0,0 L1440,0 Q720,160 0,0 Z';

function hasSeenPreloader() {
  if (typeof window === 'undefined') return false;
  try {
    return window.sessionStorage.getItem(PRELOADER_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

function markPreloaderSeen() {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(PRELOADER_STORAGE_KEY, '1');
  } catch {
    // Ignore storage access errors (e.g. private mode or restricted storage)
  }
}

/**
 * First-load preloader with a 0-100 counter, typed name reveal,
 * scroll locking, and a curved-bottom curtain exit driven by a GSAP timeline.
 */
export function Preloader({ onComplete }) {
  const prefersReducedMotion = useReducedMotion();
  const lenis = useLenis();
  const [isDone, setIsDone] = useState(
    () => hasSeenPreloader() || prefersReducedMotion,
  );

  const curtainRef = useRef(null);
  const contentRef = useRef(null);
  const counterRef = useRef(null);
  const typedNameRef = useRef(null);
  const curvePathRef = useRef(null);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    if (isDone) {
      markPreloaderSeen();
      lenis?.unlock();
      onCompleteRef.current?.();
      return undefined;
    }

    const curtain = curtainRef.current;
    const content = contentRef.current;
    const counter = counterRef.current;
    const typedNameEl = typedNameRef.current;
    const curvePath = curvePathRef.current;
    if (!curtain || !content || !counter || !typedNameEl || !curvePath) {
      return undefined;
    }

    lenis?.lock();

    const ctx = gsap.context(() => {
      const progress = { value: 0 };
      const typing = { count: 0 };
      const fullName = profile.name;

      typedNameEl.textContent = '';
      gsap.set(curvePath, { attr: { d: FLAT_CURVE_PATH } });

      const tl = gsap.timeline({
        onComplete: () => {
          markPreloaderSeen();
          lenis?.unlock();
          onCompleteRef.current?.();
          setIsDone(true);
        },
      });

      tl.to(
        progress,
        {
          value: 100,
          duration: 1.85,
          ease: 'power2.inOut',
          onUpdate: () => {
            counter.textContent = String(Math.round(progress.value));
          },
        },
        0,
      )
        .to(
          typing,
          {
            count: fullName.length,
            duration: 1.55,
            ease: 'none',
            onUpdate: () => {
              typedNameEl.textContent = fullName.slice(
                0,
                Math.round(typing.count),
              );
            },
          },
          0.12,
        )
        .to(
          content,
          {
            opacity: 0,
            y: -20,
            duration: 0.25,
            ease: 'power2.in',
          },
          1.95,
        )
        .to(
          curtain,
          {
            yPercent: -108,
            duration: 0.65,
            ease: 'power4.inOut',
          },
          2.0,
        )
        .to(
          curvePath,
          {
            attr: { d: DEEP_CURVE_PATH },
            duration: 0.28,
            ease: 'power2.out',
          },
          2.0,
        )
        .to(
          curvePath,
          {
            attr: { d: FLAT_CURVE_PATH },
            duration: 0.34,
            ease: 'power2.in',
          },
          2.31,
        );
    }, curtainRef);

    return () => {
      ctx.revert();
      lenis?.unlock();
    };
  }, [isDone, lenis]);

  if (isDone) return null;

  return (
    <div
      ref={curtainRef}
      role="status"
      aria-live="polite"
      aria-label={`Loading ${profile.name}`}
      className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-bg px-6 text-text select-none"
    >
      <div
        ref={contentRef}
        className="flex max-w-full flex-col items-center text-center"
      >
        <div
          ref={counterRef}
          className="font-display font-bold tabular-nums tracking-[-0.05em] text-text"
          style={{
            fontSize: 'clamp(4rem, 2.2rem + 9vw, 9.5rem)',
            lineHeight: 0.9,
          }}
        >
          0
        </div>

        <p
          aria-label={profile.name}
          className="mt-5 flex min-h-[1.25em] max-w-full items-center justify-center font-display font-semibold tracking-[-0.03em] text-muted"
          style={{
            fontSize: 'clamp(1.375rem, 0.9rem + 2.4vw, 2.75rem)',
            lineHeight: 1.15,
          }}
        >
          <span ref={typedNameRef} />
          <span
            aria-hidden="true"
            className="typing-caret ml-1 inline-block h-[0.9em] w-[2px] bg-accent align-middle"
          />
        </p>
      </div>

      <svg
        aria-hidden="true"
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className="pointer-events-none absolute left-0 top-[calc(100%-1px)] h-[14vh] min-h-[72px] max-h-[160px] w-full fill-bg"
      >
        <path ref={curvePathRef} d={FLAT_CURVE_PATH} />
      </svg>
    </div>
  );
}
