'use client'

import { useEffect, useRef } from 'react'
import type { Article } from '@/lib/content/articles'
import {
  trackArticleScroll,
  trackArticleSectionView,
  trackArticleView,
} from '@/lib/tracking/articles'
import { THRESHOLDS, newlyCrossed, readProgress } from './scroll-progress'

/** A section counts as reached once its top passes 80% of the viewport height. */
const SECTION_LINE = 0.8

/**
 * Fires article_view on mount, each scroll threshold once (in order, even when a
 * jump crosses several), and each section's first view. `bodyRef` wraps the
 * article itself, not the estimate builder below it, so 100% means "finished".
 */
export function useArticleTracking(article: Article) {
  const bodyRef = useRef<HTMLDivElement>(null)
  const { slug, packageType } = article

  useEffect(() => {
    trackArticleView(slug, packageType)
    const fired = new Set<number>()
    const seen = new Set<string>()
    const sectionIndex = new Map(article.sections.map((s, i) => [s.id, i]))

    const done = () => fired.size === THRESHOLDS.length && seen.size === sectionIndex.size
    const check = () => {
      const body = bodyRef.current
      if (!body) return
      const vh = window.innerHeight
      const progress = readProgress(body.getBoundingClientRect(), vh)
      for (const t of newlyCrossed(progress, fired)) {
        fired.add(t)
        trackArticleScroll(slug, packageType, t)
      }
      body.querySelectorAll<HTMLElement>('[data-section-id]').forEach((el) => {
        const id = el.dataset.sectionId!
        if (seen.has(id) || !sectionIndex.has(id)) return
        if (el.getBoundingClientRect().top < vh * SECTION_LINE) {
          seen.add(id)
          trackArticleSectionView(slug, id, sectionIndex.get(id)!)
        }
      })
      if (done()) stop()
    }
    const stop = () => {
      window.removeEventListener('scroll', check)
      window.removeEventListener('resize', check)
    }
    window.addEventListener('scroll', check, { passive: true })
    window.addEventListener('resize', check)
    check()
    return stop
    // The article object is static content; slug identifies it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug, packageType])

  return { bodyRef }
}
