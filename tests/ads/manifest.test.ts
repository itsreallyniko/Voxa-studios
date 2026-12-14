import { describe, it, expect } from 'vitest'
import { ADS } from '@/lib/content/ads'
import { AD_SIZES } from '@/lib/content/ads/types'
import { adUrl, buildManifest, manifestToCsv } from '@/lib/ads/manifest'
import { isAdRenderEnabled } from '@/lib/ads/render-guard'

describe('ad render guard', () => {
  it('is off in production and on in development', () => {
    expect(isAdRenderEnabled({ NODE_ENV: 'production' } as NodeJS.ProcessEnv)).toBe(false)
    expect(isAdRenderEnabled({ NODE_ENV: 'development' } as NodeJS.ProcessEnv)).toBe(true)
  })
})

describe('ad manifest', () => {
  it('builds tagged destination urls', () => {
    expect(adUrl('course-income', 'c-fitness')).toBe(
      'https://voxastudios.com/read/course-income?utm_source=meta&utm_medium=paid_social&utm_campaign=course-income&utm_content=c-fitness'
    )
  })

  it('has one row per ad and size, with unique ad ids', () => {
    const ads = ADS['course-income']
    expect(buildManifest('course-income')).toHaveLength(ads.length * 2)
    expect(new Set(ads.map((a) => a.id)).size).toBe(ads.length)
    const row = buildManifest('course-income')[0]
    expect(row.file).toBe(`${row.id}_${row.size}.png`)
    expect(row.renderPath).toBe(`/ad-render/course-income/${row.id}?size=${row.size}`)
  })

  it('quotes CSV fields with commas, quotes and newlines', () => {
    const csv = manifestToCsv([
      {
        id: 'a', style: 'C', niche: 'n', size: 'feed', file: 'a_feed.png', renderPath: '/x',
        primaryText: 'Hi, "you"', headline: 'line\nbreak', description: '', url: 'https://x',
      },
    ])
    const [header, line] = csv.split('\r\n')
    expect(header).toBe('id,style,niche,size,file,headline,primaryText,description,url')
    expect(line).toBe('a,C,n,feed,a_feed.png,"line\nbreak","Hi, ""you""",,https://x')
  })

  it('sizes are 1080x1350 feed and 1080x1080 square', () => {
    expect(AD_SIZES).toEqual({ feed: { width: 1080, height: 1350 }, square: { width: 1080, height: 1080 } })
  })

  it('never uses Vega imagery', () => {
    for (const ads of Object.values(ADS)) {
      for (const ad of ads) {
        if ('photo' in ad && ad.photo) expect(ad.photo).not.toMatch(/vega/i)
      }
    }
  })
})

describe('ad render routes in production', () => {
  it('manifest route 404s when rendering is disabled', async () => {
    const { vi } = await import('vitest')
    vi.stubEnv('NODE_ENV', 'production')
    const { GET } = await import('@/app/ad-render/[article]/manifest/route')
    const res = GET(new Request('http://x'), { params: { article: 'course-income' } })
    expect(res.status).toBe(404)
    vi.unstubAllEnvs()
  })
})
