import { pushDataLayer } from '@/lib/data-layer'
import { track, trackCustom } from '@/lib/meta-pixel'
import type { PackageType } from '@/lib/packages/pricing'

// Article events use their own names. Never generate_lead or tour_booked:
// those feed the studio's Google Ads conversions.

export type ScrollThreshold = 25 | 50 | 75 | 100

export function trackArticleView(article: string, packageType: PackageType) {
  pushDataLayer({ event: 'article_view', article, package_type: packageType })
  track('ViewContent', { content_name: article, content_category: packageType })
}

export function trackArticleScroll(article: string, packageType: PackageType, percent: ScrollThreshold) {
  pushDataLayer({ event: 'article_scroll', article, percent })
  if (percent === 75) {
    pushDataLayer({ event: 'article_deep_read', article, package_type: packageType })
    trackCustom('ArticleDeepRead', { article })
  }
}

export function trackArticleSectionView(article: string, sectionId: string, sectionIndex: number) {
  pushDataLayer({ event: 'article_section_view', article, section_id: sectionId, section_index: sectionIndex })
}

export function trackArticleCtaClick(article: string) {
  pushDataLayer({ event: 'article_cta_click', article })
}
