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
