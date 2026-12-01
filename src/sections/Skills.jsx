import { useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { skills } from '../data/content';
import { useFinePointer } from '../hooks/useMediaQuery';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const MARQUEE_ROW_ONE = [
  'React.js',
  'ASP.NET Core',
  'Node.js',
  'SQL Server',
  'Llama',
  'UPI AutoPay',
  'TypeScript / JS',
];

const MARQUEE_ROW_TWO = [
  'TensorFlow',
  'Flask',
  'JWT',
  'Python',
  'Tailwind CSS',
  'Express.js',
  'PostgreSQL',
  'MongoDB',
];

function SkillChip({ label, enableTilt }) {
  const chipRef = useRef(null);

  useEffect(() => {
    const el = chipRef.current;
    return () => {
      if (el) gsap.killTweensOf(el);
    };
  }, []);

  const handlePointerMove = (event) => {
    if (!enableTilt || event.pointerType === 'touch') return;
    const el = chipRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;

    gsap.to(el, {
      rotateY: nx * 24,
      rotateX: -ny * 24,
      scale: 1.06,
      transformPerspective: 600,
      duration: 0.25,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  };

  const handlePointerLeave = () => {
    if (!enableTilt) return;
    const el = chipRef.current;
    if (!el) return;

    gsap.to(el, {
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      duration: 0.55,
      ease: 'elastic.out(1, 0.48)',
      overwrite: 'auto',
    });
  };

  return (
    <span
      ref={chipRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      data-cursor="text"
      className="inline-flex cursor-default items-center gap-2 rounded-lg border border-border/85 bg-bg/75 px-3 py-1.5 font-mono text-xs text-text transition-colors hover:border-accent/65 hover:text-text will-change-transform"
    >
      <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent/80" />
      <span>{label}</span>
    </span>
  );
}

function MarqueeTrack({ items, trackRef, staticMode }) {
  const renderList = staticMode ? items : [...items, ...items];

  return (
    <div
      ref={trackRef}
      className={`flex items-center gap-6 sm:gap-10 ${
        staticMode ? 'flex-wrap justify-center px-4' : 'w-max will-change-transform'
      }`}
    >
      {renderList.map((item, idx) => (
        <span
          key={`${item}-${idx}`}
          className="inline-flex items-center gap-6 sm:gap-10"
        >
          <span
            className="text-outline-skill font-display font-bold uppercase tracking-[-0.04em] select-none whitespace-nowrap"
            style={{
              fontSize: 'clamp(2.25rem, 1.3rem + 4.8vw, 5.5rem)',
              lineHeight: 1,
            }}
          >
            {item}
          </span>
          <span
            aria-hidden="true"
            className="h-2 w-2 shrink-0 rounded-full bg-accent/70 sm:h-2.5 sm:w-2.5"
          />
        </span>
      ))}
    </div>
  );
}

/**
 * Skills section with dual opposing giant outlined marquee rows driven by
 * scroll velocity (pausing when the tab is hidden), plus grouped 3D-tilt skill chips.
 */
export function Skills() {
  const sectionRef = useRef(null);
  const marqueeWrapRef = useRef(null);
  const rowOneRef = useRef(null);
  const rowTwoRef = useRef(null);
  const gridRef = useRef(null);

  const prefersReducedMotion = useReducedMotion();
  const isFinePointer = useFinePointer();
  const enableTilt = isFinePointer && !prefersReducedMotion;

  const skillEntries = useMemo(() => Object.entries(skills), []);

  useEffect(() => {
    const section = sectionRef.current;
    const marqueeWrap = marqueeWrapRef.current;
    const rowOne = rowOneRef.current;
    const rowTwo = rowTwoRef.current;
    const grid = gridRef.current;

    if (!section || !marqueeWrap || !rowOne || !rowTwo || !grid) {
      return undefined;
    }

    const groupCards = grid.querySelectorAll('.skill-group-card');

    if (prefersReducedMotion) {
      gsap.set([rowOne, rowTwo], { clearProps: 'transform' });
      gsap.set(groupCards, { clearProps: 'all', opacity: 1 });
      return undefined;
    }

    const state = {
      offsetOne: 0,
      offsetTwo: 0,
      velocityBoost: 0,
      isTabHidden: document.hidden,
      inView: true,
      loopWidthOne: rowOne.scrollWidth / 2,
      loopWidthTwo: rowTwo.scrollWidth / 2,
    };

    const setXOne = gsap.quickSetter(rowOne, 'x', 'px');
    const setXTwo = gsap.quickSetter(rowTwo, 'x', 'px');

    const measure = () => {
      state.loopWidthOne = Math.max(rowOne.scrollWidth / 2, 1);
      state.loopWidthTwo = Math.max(rowTwo.scrollWidth / 2, 1);
    };

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(rowOne);
    resizeObserver.observe(rowTwo);

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        state.inView = Boolean(entry?.isIntersecting);
      },
      { threshold: 0.01 },
    );
    intersectionObserver.observe(marqueeWrap);

    const handleVisibilityChange = () => {
      state.isTabHidden = document.hidden;
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const boost = Math.min(Math.abs(self.getVelocity()) / 320, 5);
          if (boost > state.velocityBoost) {
            state.velocityBoost = boost;
          }
        },
      });

      gsap.fromTo(
        groupCards,
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.07,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: grid,
            start: 'top 84%',
            once: true,
          },
        },
      );
    }, sectionRef);

    const tick = () => {
      if (state.isTabHidden || !state.inView) return;

      const dt = gsap.ticker.deltaRatio();
      const speedMultiplier = 1 + state.velocityBoost;
      const baseStep = 1.05 * dt * speedMultiplier;

      // Row 1 moves left, Row 2 moves right.
      state.offsetOne = (state.offsetOne + baseStep) % state.loopWidthOne;
      state.offsetTwo = (state.offsetTwo + baseStep * 0.9) % state.loopWidthTwo;

      setXOne(-state.offsetOne);
      setXTwo(state.offsetTwo - state.loopWidthTwo);

      state.velocityBoost *= Math.pow(0.92, dt);
      if (state.velocityBoost < 0.01) state.velocityBoost = 0;
    };

    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      ctx.revert();
    };
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="skills"
      aria-labelledby="skills-heading"
      className="section-space relative overflow-hidden border-b border-border/60"
    >
      <div className="container-shell mb-[clamp(2.25rem,5vw,3.5rem)] flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="label-mono flex items-center gap-2.5">
            <span aria-hidden="true" className="text-accent-text">
              04
            </span>
            <span>Capabilities</span>
          </span>
          <h2 id="skills-heading" className="mt-2.5">
            Technical Stack
          </h2>
        </div>

        <p className="label-mono text-muted">
          Full-Stack, AI/ML &amp; FinTech Infrastructure
        </p>
      </div>

      {/* Dual opposing velocity-reactive outlined marquees */}
      <div
        ref={marqueeWrapRef}
        aria-hidden="true"
        className="space-y-4 overflow-hidden border-y border-border/60 bg-surface/25 py-7 sm:space-y-6 sm:py-10"
      >
        <MarqueeTrack
          items={MARQUEE_ROW_ONE}
          trackRef={rowOneRef}
          staticMode={prefersReducedMotion}
        />
        <MarqueeTrack
          items={MARQUEE_ROW_TWO}
          trackRef={rowTwoRef}
          staticMode={prefersReducedMotion}
        />
      </div>

      {/* Grouped skill chips with 3D hover tilt */}
      <div className="container-shell mt-[clamp(3rem,6vw,5rem)]">
        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3"
        >
          {skillEntries.map(([category, items], index) => {
            const isLastRowSpan =
              index === skillEntries.length - 1 && skillEntries.length % 3 === 1;

            return (
              <div
                key={category}
                className={`skill-group-card rounded-2xl border border-border bg-surface/65 p-5 sm:p-6 ${
                  isLastRowSpan ? 'md:col-span-2 xl:col-span-3' : ''
                }`}
              >
                <div className="mb-4 flex items-center justify-between gap-3 border-b border-border/70 pb-3">
                  <h3 className="font-mono text-xs font-medium tracking-[0.1em] uppercase text-text">
                    {category}
                  </h3>
                  <span className="font-mono text-[11px] text-muted">
                    {items.length}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <SkillChip
                      key={skill}
                      label={skill}
                      enableTilt={enableTilt}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
