import { isNavigableUrl } from '../utils/projectLinks';

/**
 * Renders Live and GitHub action pills for a project, omitting null entries.
 */
export function ProjectLinks({ live, github, stopPropagation = false }) {
  if (!live && !github) return null;

  const handleClick = stopPropagation
    ? (event) => event.stopPropagation()
    : undefined;

  const items = [
    { key: 'live', label: 'Live', value: live },
    { key: 'github', label: 'GitHub', value: github },
  ].filter((item) => Boolean(item.value));

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {items.map((item) =>
        isNavigableUrl(item.value) ? (
          <a
            key={item.key}
            href={item.value}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleClick}
            data-cursor="pointer"
            data-magnetic="true"
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg/70 px-3.5 py-1.5 font-mono text-[11px] tracking-[0.06em] uppercase text-text transition-colors hover:border-accent hover:text-accent"
          >
            <span>{item.label}</span>
            <span aria-hidden="true">↗</span>
          </a>
        ) : (
          <span
            key={item.key}
            onClick={handleClick}
            title={item.value}
            className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-bg/40 px-3.5 py-1.5 font-mono text-[11px] tracking-[0.06em] uppercase text-muted"
          >
            <span>{item.label}</span>
          </span>
        ),
      )}
    </div>
  );
}
