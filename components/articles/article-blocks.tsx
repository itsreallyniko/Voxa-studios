import { Fragment, type ReactNode } from 'react'
import type { Block, Source } from '@/lib/content/articles'

export const SERIF = { fontFamily: 'var(--font-instrument-serif), Georgia, serif' }

/** Renders **bold** spans; everything else is plain text. */
export function RichText({ text }: { text: string }) {
  const parts = text.split(/\*\*(.+?)\*\*/g)
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="font-medium text-ivory">
            {part}
          </strong>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        )
      )}
    </>
  )
}

export function ArticleBlock({ block, sources }: { block: Block; sources: Source[] }): ReactNode {
  switch (block.kind) {
    case 'p':
      return (
        <p className="text-[1.125rem] leading-[1.75] text-ivory/80">
          <RichText text={block.text} />
        </p>
      )
    case 'list':
      return (
        <ul className="list-disc space-y-2 pl-5 text-[1.125rem] leading-[1.7] text-ivory/80 marker:text-heritage-gold">
          {block.items.map((item) => (
            <li key={item}>
              <RichText text={item} />
            </li>
          ))}
        </ul>
      )
    case 'quote':
      return (
        <p style={SERIF} className="my-2 text-[1.75rem] italic leading-snug text-ivory text-balance">
          {block.text}
        </p>
      )
    case 'stat': {
      const n = sources.findIndex((s) => s.id === block.sourceId) + 1
      return (
        <div className="border-l-2 border-heritage-gold py-1 pl-5">
          <p style={SERIF} className="text-[2rem] leading-tight text-heritage-gold">
            {block.value}
          </p>
          <p className="mt-2 text-base text-ivory/60">
            {block.label}
            <sup className="ml-0.5">
              <a href={`#source-${block.sourceId}`} className="text-heritage-gold" aria-label={`Source ${n}`}>
                {n}
              </a>
            </sup>
          </p>
        </div>
      )
    }
    case 'callout':
      return (
        <div className="border border-white/10 bg-surface-container-low p-5">
          <p className="mb-2 text-label-caps text-heritage-gold">{block.title}</p>
          <p className="text-base leading-relaxed text-ivory/80">
            <RichText text={block.text} />
          </p>
        </div>
      )
  }
}
