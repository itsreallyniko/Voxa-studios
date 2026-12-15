import type { PackageType } from '@/lib/packages/pricing'

export type Source = { id: string; title: string; publisher: string; url: string; year: number }

// Inline emphasis inside `text` uses **bold** only.
export type Block =
  | { kind: 'p'; text: string }
  | { kind: 'list'; items: string[] }
  /** Anonymous paraphrase, never attributed to a named client. */
  | { kind: 'quote'; text: string }
  | { kind: 'stat'; value: string; label: string; sourceId: string }
  | { kind: 'callout'; title: string; text: string }
  /** Horizontal bar comparison. `highlight` rows draw in gold, the rest muted. */
  | {
      kind: 'bars'
      title: string
      rows: { label: string; value: number; display: string; highlight?: boolean }[]
      note: string
      sourceIds: string[]
    }
  /** Side-by-side comparison of two ways of working; always an illustration. */
  | {
      kind: 'compare'
      title: string
      columns: { heading: string; lines: string[]; result: string; highlight?: boolean }[]
      note: string
    }

export type ArticleSection = { id: string; heading: string; blocks: Block[] }

export type Article = {
  slug: string
  packageType: PackageType
  title: string
  description: string
  kicker: string
  headline: string
  dek: string
  heroImage: { src: string; alt: string }
  /** Above-the-fold opening: the problem, then the good news. */
  hook: string[]
  /** "In this article" bullets. */
  promise: string[]
  /** Value sections. No Voxa mentions or offer links here. */
  sections: ArticleSection[]
  /** The single section where Voxa appears, right before the estimate. */
  voxaSection: {
    heading: string
    blocks: Block[]
    /** Small set photos shown above the CTA. */
    photos?: { src: string; alt: string; caption: string; position?: string }[]
    ctaLabel: string
  }
  sources: Source[]
  faqs?: { question: string; answer: string }[]
}
