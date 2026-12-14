import { describe, it, expect } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import { ArticleBlock } from '@/components/articles/article-blocks'
import type { Block, Source } from '@/lib/content/articles'

const sources: Source[] = [
  { id: 'a', title: 'A', publisher: 'P', url: 'https://a.test', year: 2026 },
  { id: 'b', title: 'B', publisher: 'P', url: 'https://b.test', year: 2026 },
]

describe('bars block', () => {
  const block: Block = {
    kind: 'bars',
    title: 'Market size',
    rows: [
      { label: 'Big', value: 200, display: '$200B', highlight: true },
      { label: 'Small', value: 50, display: '$50B' },
    ],
    note: 'Projected.',
    sourceIds: ['b'],
  }

  it('scales bar widths to the largest value', () => {
    const { container } = render(<ArticleBlock block={block} sources={sources} />)
    const bars = container.querySelectorAll<HTMLElement>('[data-bar]')
    expect(bars[0].style.width).toBe('100%')
    expect(bars[1].style.width).toBe('25%')
  })

  it('labels every bar by name and value, with a data table and source link', () => {
    render(<ArticleBlock block={block} sources={sources} />)
    const table = screen.getByRole('table')
    expect(within(table).getByText('Big')).toBeInTheDocument()
    expect(within(table).getByText('$50B')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Source 2' })).toHaveAttribute('href', '#source-b')
    expect(screen.getByText('Projected.')).toBeInTheDocument()
  })
})

describe('compare block', () => {
  it('renders each column with its lines, result and the illustration note', () => {
    render(
      <ArticleBlock
        block={{
          kind: 'compare',
          title: 'Two ways',
          columns: [
            { heading: 'Hourly', lines: ['hours × rate'], result: '$1' },
            { heading: 'Course', lines: ['buyers × price'], result: '$2', highlight: true },
          ],
          note: 'An illustration.',
        }}
        sources={sources}
      />
    )
    expect(screen.getByRole('heading', { name: 'Hourly' })).toBeInTheDocument()
    expect(screen.getByText('buyers × price')).toBeInTheDocument()
    expect(screen.getByText('$2')).toBeInTheDocument()
    expect(screen.getByText('An illustration.')).toBeInTheDocument()
  })
})
