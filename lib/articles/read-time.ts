import type { Article, Block } from '@/lib/content/articles'

const WORDS_PER_MINUTE = 230

export function blockText(b: Block): string {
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
    case 'bars':
      return [b.title, ...b.rows.map((r) => `${r.label} ${r.display}`), b.note].join(' ')
    case 'compare':
      return [b.title, ...b.columns.flatMap((c) => [c.heading, ...c.lines, c.result]), b.note].join(' ')
  }
}

export function readMinutes(article: Article): number {
  const text = [
    ...article.hook,
    ...article.promise,
    ...article.sections.flatMap((s) => [s.heading, ...s.blocks.map(blockText)]),
    article.voxaSection.heading,
    ...article.voxaSection.blocks.map(blockText),
  ].join(' ')
  const words = text.split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE))
}
