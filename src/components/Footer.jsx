import { profile } from '../data/content';
import { useLocalTime } from '../hooks/useLocalTime';
import { useLenis } from '../hooks/useSmoothScroll';

/**
 * Minimal editorial footer with live local time, terminal shortcut hint,
 * and Lenis-powered Back to Top button.
 */
export function Footer() {
  const localTime = useLocalTime();
  const lenis = useLenis();

  const handleBackToTop = () => {
    lenis?.scrollTo(0);
  };

  return (
    <footer className="relative border-t border-border/60 py-8">
      <div className="container-shell flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-muted">
          <span className="text-text">{profile.name}</span>
          <span aria-hidden="true" className="text-border">
            //
          </span>
          <span className="inline-flex items-center gap-2 tabular-nums">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-accent"
            />
            <span>LOCAL TIME</span>
            <span className="text-text">{localTime}</span>
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 sm:justify-end sm:gap-6">
          <p className="font-mono text-xs text-muted">
            Press{' '}
            <kbd className="rounded border border-border bg-surface px-1.5 py-0.5 text-[11px] text-text">
              `
            </kbd>{' '}
            to open the terminal
          </p>

          <button
            type="button"
            onClick={handleBackToTop}
            data-cursor="pointer"
            className="group inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-4 py-2 font-mono text-[11px] tracking-[0.08em] uppercase text-text transition-colors hover:border-accent"
          >
            <span>Back to top</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:-translate-y-0.5"
            >
              ↑
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
