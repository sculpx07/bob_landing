/** Repeats a short list until it has at least `min` items, so an endless row never shows a gap. */
export const repeatToFill = <T,>(items: readonly T[], min: number): T[] =>
  items.length === 0 ? [] : Array.from({ length: Math.ceil(min / items.length) }, () => items).flat()
