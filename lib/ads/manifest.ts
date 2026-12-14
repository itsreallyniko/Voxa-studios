import { ADS } from '@/lib/content/ads'
import { AD_SIZES, type AdSize } from '@/lib/content/ads/types'
import { SITE_URL } from '@/lib/seo/site'

export type ManifestRow = {
  id: string
  style: 'B' | 'C' | 'D'
  niche: string
  size: AdSize
  file: string
  renderPath: string
  primaryText: string
  headline: string
  description: string
  url: string
}

export function adUrl(articleSlug: string, adId: string): string {
  const q = new URLSearchParams({
    utm_source: 'meta',
    utm_medium: 'paid_social',
    utm_campaign: articleSlug,
    utm_content: adId,
  })
  return `${SITE_URL}/read/${articleSlug}?${q.toString()}`
}

export function buildManifest(articleSlug: string): ManifestRow[] {
  const ads = ADS[articleSlug] ?? []
  const sizes = Object.keys(AD_SIZES) as AdSize[]
  return ads.flatMap((ad) =>
    sizes.map((size) => ({
      id: ad.id,
      style: ad.style,
      niche: ad.niche,
      size,
      file: `${ad.id}_${size}.png`,
      renderPath: `/ad-render/${articleSlug}/${ad.id}?size=${size}`,
      primaryText: ad.primaryText,
      headline: ad.headline,
      description: ad.description ?? '',
      url: adUrl(articleSlug, ad.id),
    }))
  )
}

const COLUMNS = ['id', 'style', 'niche', 'size', 'file', 'headline', 'primaryText', 'description', 'url'] as const

function csvField(v: string): string {
  return /[",\r\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v
}

export function manifestToCsv(rows: ManifestRow[]): string {
  return [COLUMNS.join(','), ...rows.map((r) => COLUMNS.map((c) => csvField(String(r[c]))).join(','))].join('\r\n')
}
