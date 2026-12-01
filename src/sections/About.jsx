import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { StackMatrixBackdrop } from '../components/StackMatrixBackdrop';
import { TypedTextBlock } from '../components/TypedTextBlock';
import { profile, stats } from '../data/content';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

function getDecimalPlaces(value) {
  if (Number.isInteger(value)) return 0;
  return String(value).split('.')[1]?.length ?? 1;
}

function formatStatValue(value, decimals) {
  return decimals > 0 ? value.toFixed(decimals) : String(Math.round(value));
}

/**
 * About section featuring a typing-style summary reveal on scroll,
 * a clip-path revealed portrait with subtle scroll parallax,
 * and animated count-up stats.
 */
export function About() {
  const sectionRef = useRef(null);
  const summaryRef = useRef(null);
  const photoMaskRef = useRef(null);
  const photoInnerRef = useRef(null);
  const statsGridRef = useRef(null);
  const statValueRefs = useRef([]);

  const prefersReducedMotion = useReducedMotion();
  const totalSummaryChars = profile.summary.length;

  const [typedChars, setTypedChars] = useState(() =>
    prefersReducedMotion ? totalSummaryChars : 0,
  );
  const [showCaret, setShowCaret] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const summaryEl = summaryRef.current;
    const photoMask = photoMaskRef.current;
    const photoInner = photoInnerRef.current;
    const statsGrid = statsGridRef.current;

    if (!section || !summaryEl || !photoMask || !photoInner || !statsGrid) {
      return undefined;
    }

    if (prefersReducedMotion) {
      gsap.set(photoMask, { clipPath: 'inset(0% 0% 0% 0%)' });
      gsap.set(photoInner, { clearProps: 'transform' });
      stats.forEach((stat, index) => {
        const el = statValueRefs.current[index];
        if (el) {
          el.textContent = formatStatValue(stat.value, getDecimalPlaces(stat.value));
        }
      });
      return undefined;
    }

    let caretTimer = 0;
    const ctx = gsap.context(() => {
      const typing = { count: 0 };

      gsap.to(typing, {
        count: totalSummaryChars,
        duration: Math.min(1.6, Math.max(1.1, totalSummaryChars * 0.0055)),
        ease: 'none',
        scrollTrigger: {
          trigger: summaryEl,
          start: 'top 82%',
          once: true,
          onEnter: () => setShowCaret(true),
        },
        onUpdate: () => {
          setTypedChars(Math.round(typing.count));
        },
        onComplete: () => {
          caretTimer = window.setTimeout(() => setShowCaret(false), 900);
        },
      });

      // Clip-path wipe reveal for portrait placeholder.
      gsap.fromTo(
        photoMask,
        { clipPath: 'inset(100% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.05,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: photoMask,
            start: 'top 82%',
            once: true,
          },
        },
      );

      // Light vertical parallax on the inner portrait frame.
      gsap.fromTo(
        photoInner,
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: 'none',
          scrollTrigger: {
            trigger: photoMask,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      );

      // Count-up animation for the four stat items.
      stats.forEach((stat, index) => {
        const el = statValueRefs.current[index];
        if (!el) return;

        const decimals = getDecimalPlaces(stat.value);
        const counter = { val: 0 };
        el.textContent = formatStatValue(0, decimals);

        gsap.to(counter, {
          val: stat.value,
          duration: 1.4,
          delay: index * 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: statsGrid,
            start: 'top 86%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = formatStatValue(counter.val, decimals);
          },
        });
      });
    }, sectionRef);

    return () => {
      window.clearTimeout(caretTimer);
      ctx.revert();
    };
  }, [prefersReducedMotion, totalSummaryChars]);

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-heading"
      className="section-space relative overflow-hidden border-b border-border/60"
    >
      <div className="container-shell relative z-10">
        <div className="mb-10 flex items-center justify-between gap-4">
          <h2 id="about-heading" className="label-mono flex items-center gap-2.5">
            <span aria-hidden="true" className="text-accent-text">
              01
            </span>
            <span>About</span>
          </h2>
          <span className="label-mono hidden sm:inline">Profile // Overview</span>
        </div>

        <div className="grid grid-cols-[minmax(112px,0.72fr)_minmax(0,1.28fr)] items-center gap-3.5 sm:grid-cols-[minmax(0,0.75fr)_minmax(0,1.3fr)] sm:items-start sm:gap-8 lg:gap-14">
          <div className="flex w-full justify-start">
            <div className="relative w-full max-w-[360px]">
              <StackMatrixBackdrop variant="portrait" />
              <div
                ref={photoMaskRef}
                className="relative z-10 aspect-[4/5] w-full overflow-hidden rounded-xl border border-accent/40 bg-surface sm:rounded-2xl"
              >
              <div
                ref={photoInnerRef}
                className={`relative flex h-full w-full scale-110 flex-col justify-between bg-surface will-change-transform ${
                  profile.photo ? '' : 'p-6'
                }`}
                style={
                  profile.photo
                    ? undefined
                    : {
                        backgroundImage:
                          'radial-gradient(circle at 75% 22%, rgba(61, 90, 254, 0.16), transparent 55%), linear-gradient(to right, rgba(236, 232, 225, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(236, 232, 225, 0.03) 1px, transparent 1px)',
                        backgroundSize: '100% 100%, 28px 28px, 28px 28px',
                      }
                }
              >
                {profile.photo ? (
                  <img
                    src={profile.photo}
                    alt={`${profile.name} portrait`}
                    width={720}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    onLoad={() => ScrollTrigger.refresh()}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <>
                    <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.14em] uppercase text-muted">
                      <span>PORTRAIT // 4:5</span>
                      <span className="text-accent-text">TV</span>
                    </div>

                    <div className="my-auto flex flex-col items-center justify-center text-center">
                      <div className="flex h-20 w-20 items-center justify-center rounded-full border border-border bg-bg/80 font-display text-2xl font-bold tracking-[-0.03em] text-text">
                        TV
                      </div>
                      <span className="mt-4 font-mono text-[11px] tracking-[0.12em] uppercase text-muted">
                        [ADD PHOTO]
                      </span>
                    </div>

                    <div className="flex items-center justify-between border-t border-border/70 pt-3 font-mono text-[10px] tracking-[0.12em] uppercase text-muted">
                      <span>{profile.name}</span>
                      <span>{profile.role}</span>
                    </div>
                  </>
                )}
              </div>
            </div>
            </div>
          </div>

          <p
            ref={summaryRef}
            className="relative z-10 font-display text-[clamp(0.78rem,0.6rem_+_0.6vw,0.875rem)] font-medium leading-[1.36] tracking-[-0.02em] text-text sm:text-[clamp(1.15rem,0.68rem_+_1.25vw,2.15rem)] sm:leading-[1.38]"
          >
            <TypedTextBlock
              text={profile.summary}
              charCount={prefersReducedMotion ? totalSummaryChars : typedChars}
              showCaret={showCaret && !prefersReducedMotion}
              caretClassName="typing-caret ml-1 inline-block h-[0.82em] w-[2px] bg-accent align-baseline sm:w-[3px]"
            />
          </p>
        </div>

        <div
          ref={statsGridRef}
          className="mt-[clamp(3rem,7vw,6rem)] grid grid-cols-2 gap-3 border-t border-border/70 pt-8 sm:gap-6 sm:pt-10 lg:grid-cols-4 lg:gap-8"
        >
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="flex flex-col justify-between rounded-xl border border-border/60 bg-surface/40 p-4 sm:p-6"
            >
              <div
                className="font-display font-bold tabular-nums tracking-[-0.04em] text-text"
                style={{
                  fontSize: 'clamp(1.75rem, 1.3rem + 2.2vw, 3.5rem)',
                  lineHeight: 1,
                }}
              >
                <span
                  ref={(el) => {
                    statValueRefs.current[index] = el;
                  }}
                >
                  {formatStatValue(stat.value, getDecimalPlaces(stat.value))}
                </span>
                <span className="text-accent-text">{stat.suffix}</span>
              </div>

              <p className="mt-2.5 text-xs leading-snug text-muted sm:mt-3 sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
