import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { achievements, certifications, education, experience } from '../data/content';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const METRIC_HIGHLIGHT_REGEX = /(?<!\d)(12\+|30\+|15\+|5\+?)(?!\d)/g;

function highlightNumbers(text) {
  const parts = text.split(METRIC_HIGHLIGHT_REGEX);
  return parts.map((part, idx) =>
    idx % 2 === 1 ? (
      <span
        key={`${part}-${idx}`}
        className="font-mono font-semibold text-accent-text"
      >
        {part}
      </span>
    ) : (
      part
    ),
  );
}

/**
 * Experience vertical timeline with a scroll-drawn spine, side-revealed entries,
 * accent-highlighted impact metrics, a distinct field deployment entry,
 * and a compact two-column Education & Certifications footer.
 */
export function Experience() {
  const sectionRef = useRef(null);
  const timelineRef = useRef(null);
  const lineFillRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    const timeline = timelineRef.current;
    const lineFill = lineFillRef.current;
    if (!section || !timeline || !lineFill) return undefined;

    const entryEls = timeline.querySelectorAll('.exp-entry');
    const dotEls = timeline.querySelectorAll('.exp-dot');

    if (prefersReducedMotion) {
      gsap.set(lineFill, { scaleY: 1 });
      gsap.set([...entryEls, ...dotEls], { clearProps: 'all', opacity: 1 });
      return undefined;
    }

    const mm = gsap.matchMedia();

    const setupAnimations = (isDesktop) => {
      gsap.fromTo(
        lineFill,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: timeline,
            start: 'top 74%',
            end: 'bottom 68%',
            scrub: 0.5,
          },
        },
      );

      entryEls.forEach((entryEl, index) => {
        const isEven = index % 2 === 0;
        const fromX = isDesktop ? (isEven ? -24 : 24) : 14;

        gsap.fromTo(
          entryEl,
          { x: fromX, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: entryEl,
              start: 'top 84%',
              once: true,
            },
          },
        );
      });

      dotEls.forEach((dotEl) => {
        gsap.fromTo(
          dotEl,
          { scale: 0.4, opacity: 0.3 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.4,
            ease: 'back.out(2)',
            scrollTrigger: {
              trigger: dotEl,
              start: 'top 80%',
              once: true,
            },
          },
        );
      });
    };

    mm.add('(min-width: 768px)', () => {
      setupAnimations(true);
    });

    mm.add('(max-width: 767px)', () => {
      setupAnimations(false);
    });

    return () => mm.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="experience"
      aria-labelledby="experience-heading"
      className="section-space relative overflow-x-clip border-b border-border/60"
    >
      <div className="container-shell">
        <div className="mb-[clamp(2.5rem,5vw,4rem)] flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="label-mono flex items-center gap-2.5">
              <span aria-hidden="true" className="text-accent-text">
                03
              </span>
              <span>Career &amp; Background</span>
            </span>
            <h2 id="experience-heading" className="mt-2.5">
              Experience
            </h2>
          </div>

          <p className="label-mono text-muted">
            Production Systems &amp; Field Operations
          </p>
        </div>

        {/* Vertical Timeline */}
        <div ref={timelineRef} className="relative">
          {/* Base rail + scroll-drawn accent spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2 top-2 w-[2px] bg-border md:left-1/2 md:-translate-x-1/2"
          >
            <div
              ref={lineFillRef}
              className="h-full w-full origin-top bg-accent will-change-transform"
              style={{ transform: 'scaleY(0)' }}
            />
          </div>

          <div className="space-y-8 md:space-y-14">
            {experience.map((entry, index) => {
              const isLeft = index % 2 === 0;
              const isFieldDeployment = /on-site|deployment|police/i.test(
                entry.role,
              );

              return (
                <div
                  key={`${entry.company}-${entry.role}-${index}`}
                  className="relative grid grid-cols-1 md:grid-cols-2 md:gap-10 lg:gap-12"
                >
                  {/* Timeline node marker */}
                  <span
                    aria-hidden="true"
                    className={`exp-dot absolute left-2 top-7 z-10 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 md:left-1/2 ${
                      isFieldDeployment
                        ? 'border-accent bg-accent ring-4 ring-accent/25'
                        : 'border-accent bg-bg'
                    }`}
                  />

                  <article
                    className={`exp-entry ml-7 min-w-0 md:ml-0 ${
                      isLeft
                        ? 'md:col-start-1 md:pr-4'
                        : 'md:col-start-2 md:pl-4'
                    }`}
                  >
                    <div
                      className={`relative overflow-hidden rounded-2xl border p-5 sm:p-7 ${
                        isFieldDeployment
                          ? 'border-accent/60 bg-surface shadow-[0_18px_50px_-24px_rgba(61,90,254,0.45)]'
                          : 'border-border bg-surface/80'
                      }`}
                      style={
                        isFieldDeployment
                          ? {
                              backgroundImage:
                                'radial-gradient(circle at 88% 12%, rgba(61, 90, 254, 0.2), transparent 55%), linear-gradient(to right, rgba(61, 90, 254, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(61, 90, 254, 0.05) 1px, transparent 1px)',
                              backgroundSize: '100% 100%, 22px 22px, 22px 22px',
                            }
                          : undefined
                      }
                    >
                      {isFieldDeployment && (
                        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-accent/30 pb-3">
                          <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/15 px-3 py-1 font-mono text-[10px] font-medium tracking-[0.12em] uppercase text-accent-text">
                            <span
                              aria-hidden="true"
                              className="h-1.5 w-1.5 rounded-full bg-accent"
                            />
                            Field Deployment
                          </span>
                          <span className="font-mono text-[10px] tracking-[0.1em] uppercase text-muted">
                            On-Site Operations · Beed HQ
                          </span>
                        </div>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5">
                        <span className="font-mono text-xs font-medium tracking-[0.06em] uppercase text-accent-text">
                          {entry.company}
                        </span>
                        <span className="font-mono text-[11px] text-muted">
                          {entry.period}
                        </span>
                      </div>

                      <h3 className="mt-2 font-display text-xl font-bold tracking-[-0.025em] text-text sm:text-2xl">
                        {entry.role}
                      </h3>

                      {entry.place && (
                        <p className="mt-1.5 font-mono text-xs text-muted">
                          {entry.place}
                        </p>
                      )}

                      <ul className="mt-5 space-y-2.5 border-t border-border/70 pt-4">
                        {entry.items.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-muted"
                          >
                            <span
                              aria-hidden="true"
                              className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                                isFieldDeployment ? 'bg-accent' : 'bg-muted/70'
                              }`}
                            />
                            <span>{highlightNumbers(bullet)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>

        {/* Education, Achievements & Certifications */}
        <div className="mt-[clamp(3.5rem,7vw,6rem)] grid grid-cols-1 gap-8 border-t border-border/70 pt-10 md:grid-cols-2 lg:gap-12">
          <div className="space-y-8">
            <div>
              <span className="label-mono flex items-center gap-2 text-text">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
                Education
              </span>

              <div className="mt-4 space-y-3.5">
                {education.map((edu) => (
                  <div
                    key={edu.degree}
                    className="rounded-xl border border-border/80 bg-surface/50 p-4 sm:p-5"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-base font-semibold tracking-[-0.02em] text-text sm:text-lg">
                        {edu.degree}
                      </h3>
                      <span className="font-mono text-[11px] text-muted">
                        {edu.period}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-text/90">{edu.school}</p>
                    <p className="mt-2 font-mono text-xs leading-relaxed text-muted">
                      {edu.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div id="achievements">
              <span className="label-mono flex items-center gap-2 text-text">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
                Achievements
              </span>

              <div className="mt-4 space-y-3.5">
                {achievements.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-accent/40 bg-accent/10 p-4 sm:p-5"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-base font-semibold tracking-[-0.02em] text-text sm:text-lg">
                        {item.title}
                      </h3>
                      <span className="font-mono text-[11px] uppercase text-accent-text">
                        {item.place}
                      </span>
                    </div>
                    <p className="mt-1.5 font-mono text-xs text-muted">
                      {item.context}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div id="certifications">
            <span className="label-mono flex items-center gap-2 text-text">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
              Certifications
            </span>

            <div className="mt-4 space-y-3.5">
              {certifications.map((cert, index) => (
                <div
                  key={cert.title}
                  className="flex flex-col justify-between gap-3 rounded-xl border border-border/80 bg-surface/50 p-4 sm:p-5"
                >
                  <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-start gap-3">
                      <span className="mt-1 font-mono text-xs font-medium text-accent-text">
                        0{index + 1}
                      </span>
                      <div>
                        <h3 className="font-display text-base font-semibold tracking-[-0.02em] text-text sm:text-lg">
                          {cert.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-muted sm:text-sm">
                          {cert.issuer}
                        </p>
                      </div>
                    </div>

                    {cert.url && (
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="pointer"
                        data-magnetic="true"
                        className="ml-7 inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-bg/70 px-3 py-1.5 font-mono text-[11px] tracking-[0.06em] uppercase text-text transition-colors hover:border-accent hover:text-accent sm:ml-0"
                      >
                        <span>Certificate</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </div>

                  <p className="pl-7 font-mono text-[11px] tracking-[0.04em] text-muted">
                    Validity: <span className="text-text/90">{cert.validity}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
