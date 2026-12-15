import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import { AdView } from '@/components/ads/ad-view'
import { ADS } from '@/lib/content/ads'
import type { AdSize } from '@/lib/content/ads/types'

const ads = ADS['course-income']
const sizes: [AdSize, string][] = [
  ['feed', '1350px'],
  ['square', '1080px'],
]

describe.each(['B', 'C', 'D'] as const)('style %s template', (style) => {
  const ad = ads.find((a) => a.style === style)!

  it.each(sizes)('renders at exact pixel size (%s)', (size, height) => {
    const { container } = render(<AdView ad={ad} size={size} />)
    const frame = container.querySelector('[data-ad]') as HTMLElement
    expect(frame.style.width).toBe('1080px')
    expect(frame.style.height).toBe(height)
  })

  it('shows its on-image headline', () => {
    const { container } = render(<AdView ad={ad} size="feed" />)
    const text = container.textContent ?? ''
    const expected = ad.style === 'B' ? ad.caption : ad.title
    expect(text.replace(/\s+/g, ' ')).toContain(expected.replace(/\s+/g, ' '))
  })
})

describe('B note options', () => {
  const base = ads.find((a) => a.style === 'B')!
  if (base.style !== 'B') throw new Error('no B ad')

  it('draws tally marks for a repeated question', () => {
    const ad = { ...base, noteLines: [{ text: 'how do I price this?', tally: 7 }] }
    const { container } = render(<AdView ad={ad} size="feed" />)
    expect(container.querySelectorAll('[data-tally-mark]')).toHaveLength(7)
  })

  it('can set the header in bold sans or serif', () => {
    for (const [font, check] of [
      ['bold', (s: CSSStyleDeclaration) => expect(s.fontWeight).toBe('700')],
      ['serif', (s: CSSStyleDeclaration) => expect(s.fontFamily).toContain('instrument-serif')],
    ] as const) {
      const { container, unmount } = render(<AdView ad={{ ...base, captionFont: font }} size="feed" />)
      check((container.querySelector('[data-caption]') as HTMLElement).style)
      unmount()
    }
  })
})
