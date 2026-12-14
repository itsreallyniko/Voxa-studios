import type { ScrollThreshold } from '@/lib/tracking/articles'

export const THRESHOLDS: ScrollThreshold[] = [25, 50, 75, 100]

/** Share of the element that has passed the bottom of the viewport, 0 to 1. */
export function readProgress(rect: { top: number; height: number }, viewportHeight: number): number {
  if (rect.height <= 0) return 0
  return Math.min(1, Math.max(0, (viewportHeight - rect.top) / rect.height))
}

/** Thresholds reached at this progress that have not fired yet, ascending. */
export function newlyCrossed(progress: number, fired: Set<number>): ScrollThreshold[] {
  return THRESHOLDS.filter((t) => t <= progress * 100 && !fired.has(t))
}
