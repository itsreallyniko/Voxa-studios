import { Fragment, type ReactNode } from 'react'
import type { Block, Source } from '@/lib/content/articles'
import { scrollToId } from '@/lib/scroll-to-id'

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

function SourceRef({ id, sources }: { id: string; sources: Source[] }) {
  const n = sources.findIndex((s) => s.id === id) + 1
  return (
    <sup className="ml-0.5">
      <a
        href={`#source-${id}`}
        onClick={(e) => scrollToId(e, `source-${id}`)}
        className="text-heritage-gold"
        aria-label={`Source ${n}`}
      >
        {n}
      </a>
    </sup>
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
    case 'stat':
      return (
        <div className="border-l-2 border-heritage-gold py-1 pl-5">
          <p style={SERIF} className="text-[2rem] leading-tight text-heritage-gold">
            {block.value}
          </p>
          <p className="mt-2 text-base text-ivory/60">
            {block.label}
            <SourceRef id={block.sourceId} sources={sources} />
          </p>
        </div>
      )
    case 'bars': {
      const max = Math.max(...block.rows.map((r) => r.value))
      return (
        <figure className="border border-white/10 bg-surface-container-low p-5 sm:p-6">
          <figcaption className="mb-5 text-label-caps text-heritage-gold">{block.title}</figcaption>
          {/* Visual bars; the table below carries the same data for screen readers. */}
          <div aria-hidden="true" className="space-y-4">
            {block.rows.map((r) => (
              <div key={r.label} title={`${r.label}: ${r.display}`}>
                <div className="mb-1.5 flex items-baseline justify-between gap-4 text-sm">
                  <span className="text-ivory/70">{r.label}</span>
                  <span className="font-medium tabular-nums text-ivory">{r.display}</span>
                </div>
                <div className="h-3 w-full bg-white/[0.04]">
                  <div
                    data-bar
                    className={`h-full rounded-r ${r.highlight ? 'bg-heritage-gold' : 'bg-ivory/30'}`}
                    style={{ width: `${Math.round((r.value / max) * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <table className="sr-only">
            <caption>{block.title}</caption>
            <tbody>
              {block.rows.map((r) => (
                <tr key={r.label}>
                  <th scope="row">{r.label}</th>
                  <td>{r.display}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-5 text-sm leading-relaxed text-ivory/50">
            {block.note}
            {block.sourceIds.map((id, i) => (
              <Fragment key={id}>
                {i > 0 && <sup className="text-heritage-gold">,</sup>}
                <SourceRef id={id} sources={sources} />
              </Fragment>
            ))}
          </p>
        </figure>
      )
    }
    case 'compare':
      return (
        <figure>
          <figcaption className="mb-4 text-label-caps text-heritage-gold">{block.title}</figcaption>
          <div className="grid gap-3 sm:grid-cols-2">
            {block.columns.map((c) => (
              <div
                key={c.heading}
                className={`flex flex-col border p-5 ${
                  c.highlight ? 'border-heritage-gold/50 bg-heritage-gold/[0.06]' : 'border-white/10 bg-surface-container-low'
                }`}
              >
                <h3 className="mb-3 text-lg font-medium text-ivory">{c.heading}</h3>
                <ul className="mb-4 space-y-1.5 text-base text-ivory/70">
                  {c.lines.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
                <p
                  style={SERIF}
                  className={`mt-auto border-t border-white/10 pt-3 text-xl leading-snug ${
                    c.highlight ? 'text-heritage-gold' : 'text-ivory'
                  }`}
                >
                  {c.result}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-sm text-ivory/50">{block.note}</p>
        </figure>
      )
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
