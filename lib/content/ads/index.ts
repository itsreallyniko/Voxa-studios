import type { Ad } from './types'
import { courseIncomeAds } from './course-income'

export type { Ad, AdSize, NotebookAd, ListPostAd, EditorialAd } from './types'

/** Ads keyed by the article slug they send traffic to. */
export const ADS: Record<string, Ad[]> = {
  'course-income': courseIncomeAds,
}
