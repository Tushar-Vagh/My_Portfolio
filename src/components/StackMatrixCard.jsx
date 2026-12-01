import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { profile, projects, skills } from '../data/content';
import { useDesktopInteractive } from '../hooks/useMediaQuery';
import { useReducedMotion } from '../hooks/useReducedMotion';

const STACK_STORAGE_KEY = 'portfolio_stack_layer';

function getStoredLayerIndex(maxLen) {
  if (typeof window === 'undefined') return 0;
  try {
    const raw = window.sessionStorage.getItem(STACK_STORAGE_KEY);
    const parsed = raw !== null ? parseInt(raw, 10) : 0;
    return Number.isInteger(parsed) && parsed >= 0 && parsed < maxLen ? parsed : 0;
  } catch {
    return 0;
  }
}

function saveLayerIndex(index) {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(STACK_STORAGE_KEY, String(index));
  } catch {
    // Ignore storage errors
  }
}

/**
 * Interactive end-to-end stack matrix card tailored to Tushar Vagh's full-stack
 * and AI/ML capabilities from `content.js`. Features desktop cursor-reactive 3D tilt
 * and spotlight glow, with a lightweight CSS-only version on mobile and touch devices.
 */
export function StackMatrixCard() {
  const isDesktopInteractive = useDesktopInteractive();
  const prefersReducedMotion = useReducedMotion();
  const isFullInteractive = isDesktopInteractive && !prefersReducedMotion;

  const layers = useMemo(
    () => [
      {
        key: 'frontend',
        step: '01',
        label: 'Frontend',
        headline: 'Interfaces & Motion',
        summary: 'Responsive React architectures, dashboards & fluid UI systems.',
        items: [...skills.Frontend.slice(0, 4), skills.Languages[0]],
      },
      {
        key: 'backend',
        step: '02',
        label: 'Backend',
        headline: 'APIs & Proxy Services',
        summary: 'Secure REST controllers, middleware & server-side workflows.',
        items: skills.Backend,
      },
      {
        key: 'ai',
        step: '03',
        label: 'AI / ML',
        headline: 'LLMs & Deep Learning',
        summary: 'Llama prompt pipelines, structured validation & CNN vision models.',
        items: skills['AI / ML'].slice(0, 5),
      },
      {
        key: 'data',
        step: '04',
        label: 'Data & Auth',
        headline: 'Databases & Security',
        summary: 'SQL caching layers, JWT multi-tenancy & payment mandates.',
        items: [
          ...skills.Databases.slice(0, 3),
          ...skills['Payments & Security'].slice(0, 3),
        ],
      },
    ],
    [],
  );

  const [activeIndex, setActiveIndex] = useState(() =>
    getStoredLayerIndex(layers.length),
  );
  const [isPaused, setIsPaused] = useState(false);

  const cardRef = useRef(null);
  const spotlightRef = useRef(null);

  useEffect(() => {
    saveLayerIndex(activeIndex);
  }, [activeIndex]);

  useEffect(() => {
    if (prefersReducedMotion || isPaused) return undefined;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % layers.length);
    }, 3200);

    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isPaused, layers.length]);

  useEffect(() => {
    const card = cardRef.current;
    const spotlight = spotlightRef.current;
    if (!card || !isFullInteractive) return undefined;

    const rotateXTo = gsap.quickTo(card, 'rotateX', {
      duration: 0.4,
      ease: 'power3.out',
    });
    const rotateYTo = gsap.quickTo(card, 'rotateY', {
      duration: 0.4,
      ease: 'power3.out',
    });

    gsap.set(card, { transformPerspective: 900 });

    const handlePointerMove = (event) => {
      if (event.pointerType === 'touch') return;
      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const nx = x / rect.width - 0.5;
      const ny = y / rect.height - 0.5;

      rotateYTo(nx * 9);
      rotateXTo(-ny * 9);

      if (spotlight) {
        spotlight.style.opacity = '1';
        spotlight.style.background = `radial-gradient(300px circle at ${x}px ${y}px, color-mix(in srgb, var(--color-accent) 24%, transparent), transparent 72%)`;
      }
    };

    const handlePointerLeave = () => {
      rotateXTo(0);
      rotateYTo(0);
      if (spotlight) {
        spotlight.style.opacity = '0';
      }
    };

    card.addEventListener('pointermove', handlePointerMove, { passive: true });
    card.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      card.removeEventListener('pointermove', handlePointerMove);
      card.removeEventListener('pointerleave', handlePointerLeave);
      gsap.killTweensOf(card);
      gsap.set(card, { clearProps: 'transform' });
    };
  }, [isFullInteractive]);

  const activeLayer = layers[activeIndex];

  return (
    <aside
      ref={cardRef}
      aria-label="End-to-end engineering stack matrix"
      onPointerEnter={() => {
        if (isFullInteractive) setIsPaused(true);
      }}
      onPointerLeave={() => {
        if (isFullInteractive) setIsPaused(false);
      }}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      className="relative z-10 w-full max-w-[440px] overflow-hidden rounded-2xl border border-accent/40 bg-surface p-4 transition-colors duration-300 hover:border-accent/65 hover:bg-[color-mix(in_srgb,var(--color-accent)_9%,var(--color-surface))] will-change-transform sm:p-6"
      style={{
        boxShadow:
          '0 24px 60px -24px rgba(0, 0, 0, 0.75), inset 0 1px 0 0 rgba(236, 232, 225, 0.05)',
      }}
    >
      {/* Desktop spotlight overlay */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
      />

      {/* Ambient corner accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full blur-3xl"
        style={{
          backgroundColor:
            'color-mix(in srgb, var(--color-accent) 18%, transparent)',
        }}
      />

      {/* Top header */}
      <div className="relative flex flex-wrap items-center justify-between gap-2 border-b border-border/80 pb-3.5">
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-accent"
          />
          <span className="font-mono text-[11px] tracking-[0.12em] uppercase text-text">
            TUSHAR.V // STACK MATRIX
          </span>
        </div>

        <span className="rounded border border-border bg-bg/80 px-2 py-0.5 font-mono text-[10px] tracking-[0.12em] uppercase text-muted">
          {projects.length} Shipped Builds
        </span>
      </div>

      {/* 4-Layer Architecture Selector */}
      <div
        role="tablist"
        aria-label="Engineering layers"
        className="relative mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4"
      >
        {layers.map((layer, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={layer.key}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`stack-panel-${layer.key}`}
              id={`stack-tab-${layer.key}`}
              onClick={() => setActiveIndex(idx)}
              data-cursor="pointer"
              data-magnetic="false"
              className={`flex flex-col items-start rounded-xl border px-3 py-2.5 text-left transition-colors ${
                isActive
                  ? 'border-accent/70 bg-accent/15 text-text'
                  : 'border-border/80 bg-bg/60 text-muted hover:border-accent/45 hover:bg-accent/10 hover:text-text'
              }`}
            >
              <span
                className={`font-mono text-[10px] tracking-[0.1em] ${
                  isActive ? 'text-accent-text' : 'text-muted'
                }`}
              >
                {layer.step}
              </span>
              <span className="mt-1 font-mono text-[11px] font-medium tracking-[0.04em]">
                {layer.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Layer Detail Panel */}
      <div
        role="tabpanel"
        id={`stack-panel-${activeLayer.key}`}
        aria-labelledby={`stack-tab-${activeLayer.key}`}
        className="relative mt-4 rounded-xl border border-border/80 bg-bg/75 p-4"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-accent-text">
            Layer {activeLayer.step} // {activeLayer.label}
          </span>
          <span className="font-mono text-[10px] uppercase text-muted">
            {activeLayer.items.length} Core Tools
          </span>
        </div>

        <p className="mt-1.5 font-display text-xl font-bold tracking-[-0.02em] text-text">
          {activeLayer.headline}
        </p>
        <p className="mt-1 text-xs leading-relaxed text-muted">
          {activeLayer.summary}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {activeLayer.items.map((tool) => (
            <span
              key={tool}
              className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-[11px] text-text transition-colors hover:border-accent/50 hover:bg-accent/12"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom Profile Footer */}
      <div className="relative mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-3.5 font-mono text-[10px] tracking-[0.1em] uppercase text-muted">
        <span>{profile.role}</span>
        <span className="text-accent-text">End-to-End Delivery</span>
      </div>
    </aside>
  );
}
