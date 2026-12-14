import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { render, act } from '@testing-library/react'
import { useArticleTracking } from '@/components/articles/use-article-tracking'
import type { Article } from '@/lib/content/articles'

const article = {
  slug: 'course-income',
  packageType: 'course',
  sections: [
    { id: 'one', heading: 'One', blocks: [] },
    { id: 'two', heading: 'Two', blocks: [] },
  ],
} as unknown as Article

// Scroll position is simulated by moving every element's top by `scroll`.
let scroll = 0
const VIEWPORT = 1000
const BODY_TOP = 0
const BODY_HEIGHT = 4000
const SECTION_TOPS: Record<string, number> = { one: 500, two: 2500 }

function Harness() {
  const { bodyRef } = useArticleTracking(article)
  return (
    <div ref={bodyRef} data-testid="body">
      <section data-section-id="one" />
      <section data-section-id="two" />
    </div>
  )
}

function scrollTo(y: number) {
  scroll = y
  act(() => {
    window.dispatchEvent(new Event('scroll'))
  })
}

const events = () => ((window as unknown as { dataLayer: Record<string, unknown>[] }).dataLayer ?? [])

beforeEach(() => {
  ;(window as unknown as { dataLayer: unknown[] }).dataLayer = []
  window.fbq = vi.fn<(...args: unknown[]) => void>()
  scroll = 0
  Object.defineProperty(window, 'innerHeight', { value: VIEWPORT, configurable: true })
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (this: HTMLElement) {
    const id = this.dataset.sectionId
    const top = (id ? SECTION_TOPS[id] : BODY_TOP) - scroll
    const height = id ? 100 : BODY_HEIGHT
    return { top, height, bottom: top + height, left: 0, right: 0, width: 0, x: 0, y: top, toJSON() {} } as DOMRect
  })
})

afterEach(() => {
  vi.restoreAllMocks()
  delete window.fbq
})

describe('useArticleTracking', () => {
  it('fires view, then every crossed threshold once and in order, even on a jump', () => {
    render(<Harness />)
    // On load: 1000/4000 = 25% visible, first section (top 500) is in view.
    scrollTo(2600) // jump: (1000+2600)/4000 = 90% → 50 and 75 together
    scrollTo(200) // back up: nothing new
    scrollTo(2600) // down again: nothing new
    scrollTo(3000) // 100%

    const names = events().map((e) => `${e.event}${e.percent ? ':' + e.percent : ''}${e.section_id ? ':' + e.section_id : ''}`)
    expect(names).toEqual([
      'article_view',
      'article_scroll:25',
      'article_section_view:one',
      'article_scroll:50',
      'article_scroll:75',
      'article_deep_read',
      'article_section_view:two',
      'article_scroll:100',
    ])
    expect(window.fbq).toHaveBeenCalledWith('trackCustom', 'ArticleDeepRead', { article: 'course-income' })
    expect((window.fbq as ReturnType<typeof vi.fn>).mock.calls.filter((c) => c[1] === 'ArticleDeepRead')).toHaveLength(1)
  })
})
