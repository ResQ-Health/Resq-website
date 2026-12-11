// The handoff runtime owns the demo state and supplies values and callbacks.
// Keep its untyped payload at this boundary while the pages move to React.
export type MarketingView = Record<string, any>;

export function rows(value: unknown): MarketingView[] {
  return Array.isArray(value) ? value : [];
}
