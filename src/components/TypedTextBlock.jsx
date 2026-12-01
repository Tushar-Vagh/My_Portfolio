/**
 * Accessible zero-CLS typing text renderer. Uses an invisible full-text sizer
 * to reserve final layout dimensions while revealing characters progressively.
 */
export function TypedTextBlock({
  text,
  charCount,
  showCaret = false,
  caretClassName = 'typing-caret ml-0.5 inline-block h-[0.85em] w-[2px] bg-accent align-baseline',
  className = '',
}) {
  const clampedCount = Math.max(0, Math.min(text.length, charCount));

  return (
    <span className={`relative block ${className}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="invisible block select-none">
        {text}
      </span>
      <span aria-hidden="true" className="absolute inset-0 block">
        <span>{text.slice(0, clampedCount)}</span>
        {showCaret && <span className={caretClassName} />}
      </span>
    </span>
  );
}
