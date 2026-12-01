import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { LayoutGroup, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ProjectCardVisual } from '../components/ProjectCardVisual';
import { ProjectLinks } from '../components/ProjectLinks';
import { projects } from '../data/content';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useLenis } from '../hooks/useSmoothScroll';

const ProjectCaseStudyModal = lazy(() =>
  import('../components/ProjectCaseStudyModal').then((m) => ({
    default: m.ProjectCaseStudyModal,
  })),
);

gsap.registerPlugin(ScrollTrigger);

const FILTER_OPTIONS = [
  { key: 'all', label: 'All' },
  { key: 'professional', label: 'Professional' },
  { key: 'personal', label: 'Personal & Academic' },
];

const MAX_CARD_STACK_TAGS = 6;

function formatCount(count) {
  return count < 10 ? `0${count}` : String(count);
}

/**
 * Side-by-side Projects strip without vertical scroll-jacking/pinning.
 * Scrolling normally moves straight to the next section; hovering over the
 * cards and scrolling with the mouse wheel glides horizontally through the cards.
 */
export function Projects() {
  const sectionRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const progressFillRef = useRef(null);

  const prefersReducedMotion = useReducedMotion();
  const lenis = useLenis();
  const [selectedProject, setSelectedProject] = useState(null);
  const [hoveredSlug, setHoveredSlug] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');

  const orderedProjects = useMemo(
    () =>
      [...projects].sort(
        (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)),
      ),
    [],
  );

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return orderedProjects;
    return orderedProjects.filter((project) => project.group === activeFilter);
  }, [orderedProjects, activeFilter]);

  const filterCounts = useMemo(
    () => ({
      all: orderedProjects.length,
      professional: orderedProjects.filter((p) => p.group === 'professional').length,
      personal: orderedProjects.filter((p) => p.group === 'personal').length,
    }),
    [orderedProjects],
  );

  useEffect(() => {
    const viewport = viewportRef.current;
    const progressFill = progressFillRef.current;
    if (!viewport || !progressFill) return undefined;

    viewport.scrollLeft = 0;
    let targetScrollLeft = 0;

    const updateProgress = () => {
      const maxScroll = viewport.scrollWidth - viewport.clientWidth;
      const ratio = maxScroll > 0 ? viewport.scrollLeft / maxScroll : 1;
      progressFill.style.transform = `scaleX(${Math.max(0, Math.min(1, ratio))})`;
    };

    const handleScroll = () => {
      updateProgress();
      if (!gsap.isTweening(viewport)) {
        targetScrollLeft = viewport.scrollLeft;
      }
    };

    const handleWheel = (event) => {
      const maxScroll = viewport.scrollWidth - viewport.clientWidth;
      if (maxScroll <= 0) return;

      const delta =
        Math.abs(event.deltaY) >= Math.abs(event.deltaX)
          ? event.deltaY
          : event.deltaX;
      if (delta === 0) return;

      const atLeftEdge = viewport.scrollLeft <= 1 && delta < 0;
      const atRightEdge = viewport.scrollLeft >= maxScroll - 1 && delta > 0;
      if (atLeftEdge || atRightEdge) {
        return;
      }

      event.preventDefault();
      event.stopPropagation();

      const nextTarget = Math.max(
        0,
        Math.min(maxScroll, targetScrollLeft + delta * 1.15),
      );
      targetScrollLeft = nextTarget;

      if (prefersReducedMotion) {
        viewport.scrollLeft = nextTarget;
        updateProgress();
        return;
      }

      gsap.to(viewport, {
        scrollLeft: nextTarget,
        duration: 0.35,
        ease: 'power2.out',
        overwrite: 'auto',
        onUpdate: updateProgress,
      });
    };

    updateProgress();
    ScrollTrigger.refresh();

    viewport.addEventListener('scroll', handleScroll, { passive: true });
    viewport.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('resize', updateProgress, { passive: true });

    return () => {
      gsap.killTweensOf(viewport);
      viewport.removeEventListener('scroll', handleScroll);
      viewport.removeEventListener('wheel', handleWheel);
      window.removeEventListener('resize', updateProgress);
    };
  }, [prefersReducedMotion, activeFilter]);

  useEffect(() => {
    let rafOne = 0;
    let rafTwo = 0;

    const handleScrollToProject = (event) => {
      const slug = event.detail?.slug;
      if (!slug) return;

      setActiveFilter('all');

      rafOne = window.requestAnimationFrame(() => {
        rafTwo = window.requestAnimationFrame(() => {
          const viewport = viewportRef.current;
          const cardEl = trackRef.current?.querySelector(
            `[data-project-slug="${slug}"]`,
          );
          lenis?.scrollTo('#projects');

          if (viewport && cardEl) {
            const targetLeft = Math.max(
              0,
              cardEl.offsetLeft - (viewport.clientWidth - cardEl.offsetWidth) / 2,
            );
            if (prefersReducedMotion) {
              viewport.scrollLeft = targetLeft;
            } else {
              gsap.to(viewport, {
                scrollLeft: targetLeft,
                duration: 0.65,
                ease: 'power3.out',
                overwrite: 'auto',
              });
            }
          }
        });
      });
    };

    window.addEventListener('portfolio:scroll-to-project', handleScrollToProject);
    return () => {
      window.cancelAnimationFrame(rafOne);
      window.cancelAnimationFrame(rafTwo);
      window.removeEventListener('portfolio:scroll-to-project', handleScrollToProject);
    };
  }, [lenis, prefersReducedMotion]);

  return (
    <LayoutGroup>
      <section
        ref={sectionRef}
        id="projects"
        aria-labelledby="projects-heading"
        className="section-space relative border-b border-border/60"
      >
        <div className="container-shell mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="label-mono flex items-center gap-2.5">
              <span aria-hidden="true" className="text-accent-text">
                02
              </span>
              <span>Selected Work</span>
            </span>
            <h2 id="projects-heading" className="mt-2.5">
              Projects
            </h2>
            <p className="mt-2 font-mono text-[11px] text-muted">
              <span className="md:hidden">Swipe cards to browse · Tap for case study</span>
              <span className="hidden md:inline">
                Hover cards &amp; scroll to browse sideways · Click for case study
              </span>
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter projects"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option.key;
              return (
                <button
                  key={option.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option.key)}
                  data-cursor="pointer"
                  data-magnetic="false"
                  className={`rounded-full border px-3.5 py-1.5 font-mono text-[11px] tracking-[0.06em] uppercase transition-colors ${
                    isActive
                      ? 'border-accent bg-accent/15 text-text'
                      : 'border-border bg-surface/60 text-muted hover:border-border hover:text-text'
                  }`}
                >
                  {option.label} ({filterCounts[option.key]})
                </button>
              );
            })}
          </div>
        </div>

        <div
          ref={viewportRef}
          className="no-scrollbar w-full overflow-x-auto snap-x snap-mandatory md:snap-none"
        >
          <div
            ref={trackRef}
            className="flex w-max items-stretch gap-5 md:gap-7"
            style={{
              paddingInline:
                'max(clamp(1.25rem, 4vw, 4rem), calc((100vw - 1320px) / 2 + clamp(1.25rem, 4vw, 4rem)))',
            }}
          >
            {filteredProjects.map((project) => {
              const isFeatured = Boolean(project.featured);
              const visibleStack = project.stack.slice(0, MAX_CARD_STACK_TAGS);
              const extraStackCount = project.stack.length - visibleStack.length;

              return (
                <motion.article
                  key={project.slug}
                  layoutId={`project-card-${project.slug}`}
                  data-project-slug={project.slug}
                  data-cursor="view"
                  onClick={() => setSelectedProject(project)}
                  onPointerEnter={() => setHoveredSlug(project.slug)}
                  onPointerLeave={() =>
                    setHoveredSlug((prev) =>
                      prev === project.slug ? null : prev,
                    )
                  }
                  className={`group relative flex shrink-0 cursor-pointer snap-center flex-col justify-between rounded-2xl border border-border bg-surface/85 p-5 transition-colors hover:border-accent/60 sm:p-6 ${
                    isFeatured
                      ? 'w-[88vw] min-w-[300px] max-w-[400px] md:w-[min(64vw,780px)] md:max-w-none'
                      : 'w-[84vw] min-w-[290px] max-w-[360px] md:w-[min(46vw,540px)] md:max-w-none'
                  }`}
                >
                  <div>
                    <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] tracking-[0.1em] uppercase text-muted">
                        {project.number} // {project.category}
                      </span>
                      <div className="flex items-center gap-2">
                        {isFeatured && (
                          <span className="rounded-full border border-accent/40 bg-accent/15 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.12em] uppercase text-accent-text">
                            Featured
                          </span>
                        )}
                        {!isFeatured && project.status && (
                          <span className="rounded-full border border-border bg-bg/70 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.08em] uppercase text-muted">
                            {project.status}
                          </span>
                        )}
                      </div>
                    </div>

                    <ProjectCardVisual
                      slug={project.slug}
                      isHovered={hoveredSlug === project.slug}
                    />

                    <div className="mt-4 flex items-baseline justify-between gap-4">
                      <h3 className="font-display text-2xl font-bold tracking-[-0.03em] text-text sm:text-[1.75rem]">
                        {project.title}
                      </h3>
                      <button
                        type="button"
                        onClick={(event) => {
                          event.stopPropagation();
                          setSelectedProject(project);
                        }}
                        data-cursor="pointer"
                        data-magnetic="false"
                        aria-label={`Case study: ${project.title}`}
                        className="shrink-0 font-mono text-xs text-muted transition-colors group-hover:text-accent-text hover:text-accent-text"
                      >
                        Case study →
                      </button>
                    </div>

                    <p className="mt-1 font-mono text-xs text-accent-text">
                      {project.subtitle}
                    </p>

                    <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-muted">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-col gap-3.5 border-t border-border/70 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {visibleStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-border/80 bg-bg/70 px-2.5 py-1 font-mono text-[11px] text-text/90"
                        >
                          {tech}
                        </span>
                      ))}
                      {extraStackCount > 0 && (
                        <span className="rounded-md border border-border/60 bg-bg/40 px-2.5 py-1 font-mono text-[11px] text-muted">
                          +{extraStackCount}
                        </span>
                      )}
                    </div>

                    <ProjectLinks
                      live={project.live}
                      github={project.github}
                      stopPropagation
                    />
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Bottom progress bar */}
        <div className="container-shell mt-6">
          <div className="flex items-center gap-4">
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-muted">
              01
            </span>
            <div className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-border">
              <div
                ref={progressFillRef}
                className="h-full w-full origin-left bg-accent will-change-transform"
                style={{ transform: 'scaleX(0)' }}
              />
            </div>
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-muted">
              {formatCount(filteredProjects.length)}
            </span>
          </div>
        </div>

        <Suspense fallback={null}>
          <ProjectCaseStudyModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        </Suspense>
      </section>
    </LayoutGroup>
  );
}
