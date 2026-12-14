import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'

vi.mock('next/navigation', () => ({
  notFound: vi.fn(() => {
    throw new Error('NEXT_NOT_FOUND')
  }),
}))
vi.mock('next/font/google', () => ({
  Instrument_Serif: () => ({ variable: 'font-instrument-serif', className: '' }),
}))
vi.mock('@/lib/tour-modal-context', () => ({
  useTourModal: () => ({ open: vi.fn() }),
  useOptionalTourModal: () => null,
}))
vi.mock('@calcom/embed-react', () => ({
  default: () => <div data-testid="cal" />,
  getCalApi: vi.fn(async () => vi.fn()),
}))

import { ArticlePageView } from '@/components/articles/article-page'
import ArticleRoute, { generateMetadata, generateStaticParams, dynamicParams } from '@/app/read/[slug]/page'
import sitemap from '@/app/sitemap'
import robots from '@/app/robots'
import { getArticle } from '@/lib/content/articles'
import { readMinutes } from '@/lib/articles/read-time'

const article = getArticle('course-income')!

beforeEach(() => {
  ;(window as unknown as { dataLayer: unknown[] }).dataLayer = []
})

describe('article page', () => {
  it('renders headline, read time, every section, sources and the estimate builder', () => {
    render(<ArticlePageView article={article} />)
    expect(screen.getByRole('heading', { level: 1, name: article.headline })).toBeTruthy()
    expect(screen.getByText(`${readMinutes(article)} min read · Voxa Journal`)).toBeTruthy()
    for (const s of article.sections) {
      expect(screen.getByRole('heading', { level: 2, name: s.heading })).toBeTruthy()
    }
    for (const src of article.sources) {
      expect(screen.getByRole('link', { name: new RegExp(src.title) }).getAttribute('href')).toBe(src.url)
    }
    expect(document.getElementById('build')).toBeTruthy()
    expect(screen.getAllByText('Your estimate').length).toBeGreaterThan(0)
  })

  it('links the Voxa section CTA to the estimate', () => {
    render(<ArticlePageView article={article} />)
    expect(screen.getByRole('link', { name: article.voxaSection.ctaLabel }).getAttribute('href')).toBe('#build')
  })

  it('tags builder events with the article', async () => {
    const { fireEvent } = await import('@testing-library/react')
    render(<ArticlePageView article={article} />)
    fireEvent.click(screen.getByRole('button', { name: /Increase lessons/i }))
    const start = (window as unknown as { dataLayer: Record<string, unknown>[] }).dataLayer.find(
      (e) => e.event === 'package_builder_start'
    )
    expect(start).toMatchObject({ source: 'article', article: 'course-income' })
  })
})

describe('article route', () => {
  it('builds one static page per article', () => {
    expect(dynamicParams).toBe(false)
    expect(generateStaticParams()).toContainEqual({ slug: 'course-income' })
  })

  it('is noindex but followable, with a canonical', () => {
    const meta = generateMetadata({ params: { slug: 'course-income' } })
    expect(meta.robots).toEqual({ index: false, follow: true })
    expect(meta.alternates?.canonical).toBe('/read/course-income')
  })

  it('404s for an unknown slug', () => {
    expect(() => ArticleRoute({ params: { slug: 'nope' } })).toThrow('NEXT_NOT_FOUND')
  })

  it('keeps articles out of the sitemap and ad renders out of robots', () => {
    expect(sitemap().some((e) => e.url.includes('/read/'))).toBe(false)
    const rules = robots().rules
    const disallow = (Array.isArray(rules) ? rules[0] : rules).disallow
    expect(disallow).toContain('/ad-render/')
  })
})
