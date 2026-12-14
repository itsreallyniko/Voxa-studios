import { pushDataLayer } from '@/lib/data-layer'
import { track, trackCustom } from '@/lib/meta-pixel'
import type { EditLevel, PackageType } from '@/lib/packages/pricing'

// Deliberately not generate_lead or tour_booked: those events feed the
// studio's Google Ads conversions, and package-page events would skew its
// bidding. Package pages get their own event names.
//
// `article` is set when the builder is embedded in a /read/<slug> article, so
// article traffic can be told apart from package-page traffic.

function origin(article?: string) {
  return article ? { source: 'article', article } : {}
}

export function trackPackageBuilderStart(pageType: PackageType, article?: string) {
  pushDataLayer({ event: 'package_builder_start', page_type: pageType, ...origin(article) })
  if (article) trackCustom('BuilderStart', { article, package_type: pageType })
}

export function trackPackageTourClick(pageType: PackageType, rangeLow: number, article?: string) {
  pushDataLayer({
    event: 'package_tour_click',
    page_type: pageType,
    range_low: rangeLow,
    ...origin(article),
  })
}

export function trackPackageTourBooked(pageType: PackageType, uid: string, article?: string) {
  pushDataLayer({ event: 'package_tour_booked', page_type: pageType, uid, ...origin(article) })
}

export function trackPackageContactSubmit(
  pageType: PackageType,
  rangeLow: number,
  article?: string
) {
  pushDataLayer({
    event: 'package_contact_submit',
    page_type: pageType,
    range_low: rangeLow,
    ...origin(article),
  })
}

/** The single source of Meta `Lead` (Meta's own event, unrelated to Google's generate_lead). */
export function trackPackageCallBooked(pageType: PackageType, article?: string) {
  pushDataLayer({ event: 'package_call_booked', page_type: pageType, ...origin(article) })
  track('Lead', { content_category: pageType, ...(article ? { article } : {}) })
}

export function trackPackageEditPreviewPlay(pageType: PackageType, level: EditLevel) {
  pushDataLayer({ event: 'package_edit_preview_play', page_type: pageType, edit_level: level })
}
