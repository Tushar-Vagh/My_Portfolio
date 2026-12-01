import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { StackMatrixBackdrop } from '../components/StackMatrixBackdrop';
import { StackMatrixCard } from '../components/StackMatrixCard';
import { TypedTextBlock } from '../components/TypedTextBlock';
import { profile } from '../data/content';
import { useLocalTime } from '../hooks/useLocalTime';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useLenis } from '../hooks/useSmoothScroll';

function getTypedLineState(lines, charLimit) {
  let offset = 0;
  let activeLineIndex = 0;

  const slicedLines = lines.map((line, index) => {
    const take = Math.max(0, Math.min(line.length, charLimit - offset));
    offset += line.length;
    if (take > 0) {
      activeLineIndex = index;
    }
    return line.slice(0, take);
  });

  return { slicedLines, activeLineIndex };
}

/**
 * Content-sized hero section featuring sequential typing reveals for name, role,
 * and tagline after the preloader, plus live clock, CTAs, and StackMatrixCard.
 */
export function Hero({ isReady = true }) {
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const lenis = useLenis();
  const hasAnimatedRef = useRef(false);

  const localTime = useLocalTime();

  const nameLines = useMemo(() => {
    const trimmed = profile.name.trim();
    return trimmed.includes('\n') ? trimmed.split(/\n+/) : trimmed.split(/\s+/);
  }, []);

  const totalNameChars = useMemo(
    () => nameLines.reduce((sum, line) => sum + line.length, 0),
    [nameLines],
  );
  const roleChars = profile.role.length;
  const taglineChars = profile.tagline.length;
  const totalHeroChars = totalNameChars + roleChars + taglineChars;

  const [typedCount, setTypedCount] = useState(() =>
    prefersReducedMotion ? totalHeroChars : 0,
  );
  const [showCaret, setShowCaret] = useState(() => !prefersReducedMotion);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const items = section.querySelectorAll('.hero-reveal');

    if (prefersReducedMotion) {
      gsap.set(items, { clearProps: 'all' });
      hasAnimatedRef.current = true;
      return undefined;
    }

    if (!isReady) {
      gsap.set(items, { y: 14, opacity: 0 });
      return undefined;
    }

    if (hasAnimatedRef.current) return undefined;

    let caretTimer = 0;
    const ctx = gsap.context(() => {
      const typing = { count: 0 };
      const tl = gsap.timeline({
        onComplete: () => {
          hasAnimatedRef.current = true;
          caretTimer = window.setTimeout(() => setShowCaret(false), 900);
        },
      });

      tl.to(typing, {
        count: totalNameChars,
        duration: Math.max(1.5, totalNameChars * 0.145),
        ease: 'none',
        onUpdate: () => setTypedCount(Math.round(typing.count)),
      })
        .to(
          items,
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.06,
            ease: 'power3.out',
          },
          '-=0.15',
        )
        .to(typing, {
          count: totalNameChars + roleChars,
          duration: Math.min(0.55, Math.max(0.35, roleChars * 0.024)),
          ease: 'none',
          onUpdate: () => setTypedCount(Math.round(typing.count)),
        })
        .to(typing, {
          count: totalHeroChars,
          duration: Math.min(0.95, Math.max(0.65, taglineChars * 0.018)),
          ease: 'none',
          onUpdate: () => setTypedCount(Math.round(typing.count)),
        });
    }, sectionRef);

    return () => {
      window.clearTimeout(caretTimer);
      ctx.revert();
    };
  }, [isReady, prefersReducedMotion, totalNameChars, roleChars, taglineChars, totalHeroChars]);

  const handleViewProjects = () => {
    const projectsEl = document.getElementById('projects');
    if (projectsEl) {
      lenis?.scrollTo(projectsEl);
      return;
    }
    const section = sectionRef.current;
    if (section) {
      lenis?.scrollTo(section.offsetTop + section.offsetHeight);
    }
  };

  const handleScrollToMore = () => {
    const aboutEl = document.getElementById('about');
    if (aboutEl) {
      lenis?.scrollTo(aboutEl);
      return;
    }
    const section = sectionRef.current;
    if (section) {
      lenis?.scrollTo(section.offsetTop + section.offsetHeight);
    }
  };

  const effectiveCount = prefersReducedMotion ? totalHeroChars : typedCount;
  const nameTypedCount = Math.min(totalNameChars, effectiveCount);
  const roleTypedCount = Math.max(
    0,
    Math.min(roleChars, effectiveCount - totalNameChars),
  );
  const taglineTypedCount = Math.max(
    0,
    Math.min(taglineChars, effectiveCount - totalNameChars - roleChars),
  );

  const caretActive = showCaret && !prefersReducedMotion;
  const caretOnName = caretActive && effectiveCount <= totalNameChars;
  const caretOnRole =
    caretActive &&
    effectiveCount > totalNameChars &&
    effectiveCount <= totalNameChars + roleChars;
  const caretOnTagline = caretActive && effectiveCount > totalNameChars + roleChars;

  const { slicedLines, activeLineIndex } = getTypedLineState(
    nameLines,
    nameTypedCount,
  );

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-label="Introduction"
      className="relative overflow-hidden border-b border-border/60 pt-[clamp(3.75rem,7vw,6rem)] pb-[clamp(2.5rem,5vw,4.25rem)]"
    >
      <div className="container-shell relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.9fr)] lg:items-center lg:gap-12">
        <div className="min-w-0">
          <h1
            className="relative font-display font-bold tracking-[-0.04em] text-text break-words"
            style={{
              fontSize: 'clamp(2.85rem, 1.4rem + 6.4vw, 7.25rem)',
              lineHeight: 0.94,
            }}
          >
            <span className="sr-only">{profile.name}</span>

            {/* Invisible sizer prevents layout shift while typing */}
            <span aria-hidden="true" className="invisible block select-none">
              {nameLines.map((line, index) => (
                <span key={`sizer-${line}-${index}`} className="block pb-[0.06em]">
                  {line}
                </span>
              ))}
            </span>

            {/* Visible typed overlay */}
            <span aria-hidden="true" className="absolute inset-0 block">
              {slicedLines.map((typedLine, index) => (
                <span key={`typed-${index}`} className="block pb-[0.06em]">
                  <span>{typedLine}</span>
                  {caretOnName && index === activeLineIndex && (
                    <span className="typing-caret ml-1 inline-block h-[0.78em] w-[3px] bg-accent align-baseline sm:w-[4px]" />
                  )}
                </span>
              ))}
            </span>
          </h1>

          <div className="hero-reveal mt-[clamp(1.5rem,3.5vw,2.5rem)] space-y-3 border-t border-border/70 pt-5">
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
              <p className="font-mono text-xs tracking-[0.12em] uppercase text-text sm:text-sm">
                <TypedTextBlock
                  text={profile.role}
                  charCount={roleTypedCount}
                  showCaret={caretOnRole}
                />
              </p>

              <p className="label-mono flex items-center gap-2 tabular-nums text-muted">
                <span
                  aria-hidden="true"
                  className="inline-block h-1.5 w-1.5 rounded-full bg-accent"
                />
                <span>LOCAL TIME</span>
                <span className="text-text">{localTime}</span>
              </p>
            </div>

            <p className="max-w-xl text-base text-muted sm:text-lg">
              <TypedTextBlock
                text={profile.tagline}
                charCount={taglineTypedCount}
                showCaret={caretOnTagline}
              />
            </p>
          </div>

          <div className="hero-reveal mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={handleViewProjects}
              data-cursor="pointer"
              className="inline-flex items-center gap-2.5 rounded-full bg-accent px-6 py-3.5 font-mono text-xs font-medium tracking-[0.08em] uppercase text-on-accent transition-colors hover:bg-accent/90"
            >
              <span>View projects</span>
              <svg
                aria-hidden="true"
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
              >
                <path
                  d="M2.5 7H11.5M11.5 7L7.5 3M11.5 7L7.5 11"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <a
              href={profile.resume}
              download="Tushar_Vagh_Resume.pdf"
              data-cursor="pointer"
              data-magnetic="true"
              className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface/60 px-6 py-3.5 font-mono text-xs font-medium tracking-[0.08em] uppercase text-text transition-colors hover:border-accent hover:bg-surface"
            >
              <span>Download resume</span>
              <svg
                aria-hidden="true"
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
              >
                <path
                  d="M7 2.25V9.25M7 9.25L4 6.25M7 9.25L10 6.25M2.5 11.75H11.5"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>

        <div className="flex w-full justify-start lg:justify-end">
          <div className="relative w-full max-w-[440px]">
            <StackMatrixBackdrop />
            <StackMatrixCard />
          </div>
        </div>
      </div>

      <div className="container-shell hero-reveal relative z-10 mt-[clamp(2rem,4vw,3rem)] flex items-center justify-between border-t border-border/50 pt-5">
        <button
          type="button"
          onClick={handleScrollToMore}
          data-cursor="pointer"
          className="group inline-flex items-center gap-3 py-1 font-mono text-xs tracking-[0.12em] uppercase text-muted transition-colors hover:text-text"
        >
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-accent"
          />
          <span>Scroll to know more</span>
          <span
            aria-hidden="true"
            className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-border transition-colors group-hover:border-accent"
          >
            <svg
              width="10"
              height="10"
              viewBox="0 0 10 10"
              fill="none"
              className="transition-transform duration-300 group-hover:translate-y-0.5"
            >
              <path
                d="M5 1.5V8.5M5 8.5L2 5.5M5 8.5L8 5.5"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </button>
      </div>
    </section>
  );
}
