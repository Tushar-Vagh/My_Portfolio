/**
 * Subtle full-viewport film-grain overlay rendered via an inline SVG noise filter.
 * Purely decorative and non-interactive (`pointer-events-none`).
 */
export function GrainOverlay() {
  return (
    <div
      aria-hidden="true"
      className="film-grain pointer-events-none fixed z-50"
    />
  );
}
