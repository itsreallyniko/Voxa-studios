export type AdSize = 'feed' | 'square'

export const AD_SIZES: Record<AdSize, { width: number; height: number }> = {
  feed: { width: 1080, height: 1350 },
  square: { width: 1080, height: 1080 },
}

type AdBase = {
  id: string
  niche: string
  /** Meta primary text (above the image). First line must work alone. */
  primaryText: string
  /** Meta headline (below the image), ≤ 40 characters. */
  headline: string
  description?: string
}

/** Style B: a handwritten note; optional real prop photo replaces the CSS paper. */
export type NotebookAd = AdBase & {
  style: 'B'
  noteTitle: string
  noteLines: { text: string; struck?: boolean }[]
  noteFinal: string
  caption: string
  captionAccent: string
  photo?: string
}

/** Style C: a list post that reads like feed content. */
export type ListPostAd = AdBase & {
  style: 'C'
  /** Small caps label above the title; defaults to 'A quick check'. */
  eyebrow?: string
  title: string
  items: string[]
}

/** Style D: an editorial article card over a real Voxa set photo. */
export type EditorialAd = AdBase & {
  style: 'D'
  kicker: string
  title: string
  meta: string
  photo: string
  /** CSS object-position for the photo; default 'center 45%'. */
  photoPosition?: string
}

export type Ad = NotebookAd | ListPostAd | EditorialAd
