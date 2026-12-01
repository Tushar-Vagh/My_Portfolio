/**
 * Returns true when a link field contains a navigable HTTP(S) or root-relative URL
 * rather than null or an authoring placeholder.
 */
export function isNavigableUrl(value) {
  return typeof value === 'string' && /^(https?:\/\/|\/)/i.test(value.trim());
}
