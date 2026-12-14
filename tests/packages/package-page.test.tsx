import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { PACKAGE_PAGES } from '@/lib/content/packages'

vi.mock('next/navigation', () => ({
  notFound: vi.fn(() => {
    throw new Error('NEXT_NOT_FOUND')
  }),
}))
vi.mock('@/lib/tour-modal-context', () => ({ useTourModal: () => ({ open: vi.fn() }) }))
vi.mock('@calcom/embed-react', () => ({
  default: () => <div data-testid="cal" />,
  getCalApi: vi.fn(async () => vi.fn()),
}))

import { PackagePageView } from '@/components/packages/package-page'
import PackageRoute, { generateStaticParams, dynamicParams } from '@/app/packages/[slug]/page'
import { notFound } from 'next/navigation'

beforeEach(() => {
  ;(window as any).dataLayer = []
})

describe('package pages', () => {
  it.each(Object.values(PACKAGE_PAGES))('$slug renders headline and builder', (page) => {
    render(<PackagePageView page={page} />)
    expect(screen.getByRole('heading', { level: 1, name: page.headline })).toBeTruthy()
    expect(document.getElementById('build')).toBeTruthy()
    expect(screen.getAllByText('Your estimate').length).toBeGreaterThan(0)
    expect(screen.getAllByRole('button', { name: /clean/i }).length).toBeGreaterThan(0)
    // only the final CTA; no page-level sticky button over the builder's own bar
    expect(screen.getAllByRole('button', { name: /^get your estimate$/i })).toHaveLength(1)
  })

  it('unknown slug calls notFound; static params cover the three slugs', () => {
    expect(() => PackageRoute({ params: { slug: 'nope' } })).toThrow('NEXT_NOT_FOUND')
    expect(notFound).toHaveBeenCalled()
    expect(generateStaticParams().map((p) => p.slug).sort()).toEqual(['course', 'demo', 'vsl', 'youtube'])
    expect(dynamicParams).toBe(false)
  })
})

