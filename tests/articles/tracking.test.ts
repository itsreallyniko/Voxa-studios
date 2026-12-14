import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import {
  trackArticleView,
  trackArticleScroll,
  trackArticleSectionView,
  trackArticleCtaClick,
} from '@/lib/tracking/articles'
import { readProgress, newlyCrossed } from '@/components/articles/scroll-progress'

type Entry = Record<string, unknown>
const dl = () => (window as unknown as { dataLayer: Entry[] }).dataLayer

let fbq: ReturnType<typeof vi.fn<(...args: unknown[]) => void>>
beforeEach(() => {
  ;(window as unknown as { dataLayer: unknown[] }).dataLayer = []
  fbq = vi.fn<(...args: unknown[]) => void>()
  window.fbq = fbq
})
afterEach(() => {
  delete window.fbq
})

describe('article tracking events', () => {
  it('view pushes article_view and Meta ViewContent', () => {
    trackArticleView('course-income', 'course')
    expect(dl()).toEqual([{ event: 'article_view', article: 'course-income', package_type: 'course' }])
    expect(fbq).toHaveBeenCalledWith('track', 'ViewContent', {
      content_name: 'course-income',
      content_category: 'course',
    })
  })

  it('75% scroll also pushes article_deep_read and Meta ArticleDeepRead', () => {
    trackArticleScroll('course-income', 'course', 50)
    trackArticleScroll('course-income', 'course', 75)
    expect(dl()).toEqual([
      { event: 'article_scroll', article: 'course-income', percent: 50 },
      { event: 'article_scroll', article: 'course-income', percent: 75 },
      { event: 'article_deep_read', article: 'course-income', package_type: 'course' },
    ])
    expect(fbq).toHaveBeenCalledTimes(1)
    expect(fbq).toHaveBeenCalledWith('trackCustom', 'ArticleDeepRead', { article: 'course-income' })
  })

  it('section view and cta click', () => {
    trackArticleSectionView('course-income', 'outline', 3)
    trackArticleCtaClick('course-income')
    expect(dl()).toEqual([
      { event: 'article_section_view', article: 'course-income', section_id: 'outline', section_index: 3 },
      { event: 'article_cta_click', article: 'course-income' },
    ])
  })

  it('never uses studio conversion event names', () => {
    trackArticleView('a', 'course')
    trackArticleScroll('a', 'course', 75)
    trackArticleSectionView('a', 's', 0)
    trackArticleCtaClick('a')
    const names = dl().map((e) => e.event)
    expect(names).not.toContain('generate_lead')
    expect(names).not.toContain('tour_booked')
  })
})

describe('scroll math', () => {
  it('readProgress is the share of the element above the viewport bottom', () => {
    expect(readProgress({ top: 0, height: 1000 }, 800)).toBe(0.8)
    expect(readProgress({ top: -900, height: 1000 }, 800)).toBe(1)
    expect(readProgress({ top: 900, height: 1000 }, 800)).toBe(0)
    expect(readProgress({ top: 500, height: 0 }, 800)).toBe(0)
  })

  it('newlyCrossed returns unfired thresholds in ascending order', () => {
    expect(newlyCrossed(0.8, new Set([25]))).toEqual([50, 75])
    expect(newlyCrossed(1, new Set([25, 50, 75, 100]))).toEqual([])
    expect(newlyCrossed(0.2, new Set())).toEqual([])
  })
})
