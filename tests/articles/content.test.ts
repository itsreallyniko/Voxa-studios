import { describe, it, expect } from 'vitest'
import { ARTICLES, getArticle, type Article, type Block } from '@/lib/content/articles'
import { readMinutes } from '@/lib/articles/read-time'

function blockText(b: Block): string {
  switch (b.kind) {
    case 'p':
    case 'quote':
      return b.text
    case 'list':
      return b.items.join(' ')
    case 'stat':
      return `${b.value} ${b.label}`
    case 'callout':
      return `${b.title} ${b.text}`
  }
}

function valueText(a: Article): string {
  return [
    ...a.hook,
    ...a.promise,
    ...a.sections.flatMap((s) => [s.heading, ...s.blocks.map(blockText)]),
  ].join(' ')
}

describe.each(Object.values(ARTICLES))('article $slug', (article) => {
  it('links every stat to a listed https source', () => {
    const ids = new Set(article.sources.map((s) => s.id))
    for (const s of article.sources) expect(s.url).toMatch(/^https:\/\//)
    for (const section of article.sections) {
      for (const b of section.blocks) {
        if (b.kind === 'stat') expect(ids.has(b.sourceId)).toBe(true)
      }
    }
  })

  it('never mentions Voxa in the value sections', () => {
    expect(valueText(article)).not.toMatch(/voxa/i)
  })

  it('has unique, url-safe section ids', () => {
    const ids = article.sections.map((s) => s.id)
    expect(new Set(ids).size).toBe(ids.length)
    ids.forEach((id) => expect(id).toMatch(/^[a-z0-9-]+$/))
  })

  it('uses a real Voxa set photo, never Vega', () => {
    expect(article.heroImage.src).toMatch(/^\/(horizon|executive)\//)
    expect(article.heroImage.src).not.toMatch(/vega/i)
  })
})

describe('article registry', () => {
  it('finds the course article', () => {
    expect(getArticle('course-income')?.packageType).toBe('course')
  })

  it('ignores inherited keys', () => {
    expect(getArticle('toString')).toBeUndefined()
  })
})

describe('readMinutes', () => {
  const words = (n: number) => Array.from({ length: n }, () => 'word').join(' ')
  const base: Article = {
    slug: 'x',
    packageType: 'course',
    title: 't',
    description: 'd',
    kicker: 'k',
    headline: 'h',
    dek: 'd',
    heroImage: { src: '/horizon/x.jpg', alt: 'x' },
    hook: [],
    promise: [],
    sections: [],
    voxaSection: { heading: '', blocks: [], ctaLabel: '' },
    sources: [],
  }

  it('rounds up at 230 words a minute', () => {
    const a = { ...base, sections: [{ id: 'a', heading: '', blocks: [{ kind: 'p' as const, text: words(460) }] }] }
    expect(readMinutes(a)).toBe(2)
    const b = { ...base, hook: [words(461)] }
    expect(readMinutes(b)).toBe(3)
  })

  it('is at least one minute', () => {
    expect(readMinutes(base)).toBe(1)
  })
})
