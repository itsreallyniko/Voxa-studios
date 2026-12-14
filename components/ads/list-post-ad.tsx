import { Fragment } from 'react'
import type { AdSize, ListPostAd } from '@/lib/content/ads/types'
import { AdFooter, AdFrame, EDGE, Eyebrow, FONTS, GRAIN, INK } from './ad-frame'

/** Keeps hyphenated words like "know-how" on one line. */
function NoBreakHyphens({ text }: { text: string }) {
  return (
    <>
      {text.split(' ').map((w, i) => (
        <Fragment key={i}>
          {i > 0 && ' '}
          {w.includes('-') ? <span style={{ whiteSpace: 'nowrap' }}>{w}</span> : w}
        </Fragment>
      ))}
    </>
  )
}

export function ListPostAdView({ ad, size }: { ad: ListPostAd; size: AdSize }) {
  const square = size === 'square'
  return (
    <AdFrame size={size} style={{ background: INK.ivory, color: INK.obsidian }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: GRAIN, opacity: 0.9 }} />
      <div style={{ position: 'absolute', left: EDGE, right: EDGE, top: square ? 72 : 88, bottom: square ? 190 : 200, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: square ? 28 : 40 }}>
          <div style={{ width: 48, height: 2, background: INK.gold }} />
          <Eyebrow color={INK.goldDeep}>A quick check</Eyebrow>
        </div>
        <div
          style={{
            fontFamily: FONTS.serif,
            fontSize: square ? 74 : 92,
            lineHeight: 1.04,
            letterSpacing: '-0.015em',
            textWrap: 'balance',
            marginBottom: square ? 28 : 48,
          }}
        >
          <NoBreakHyphens text={ad.title} />
        </div>
        <ol style={{ listStyle: 'none', margin: 0, padding: 0 }}>
          {ad.items.map((item, i) => (
            <li
              key={item}
              style={{
                display: 'flex',
                alignItems: 'baseline',
                gap: 32,
                borderTop: '2px solid rgba(13,13,13,0.1)',
                padding: square ? '16px 0' : '30px 0',
                fontSize: square ? 34 : 40,
                lineHeight: 1.3,
              }}
            >
              <span style={{ fontFamily: FONTS.serif, fontSize: square ? 40 : 46, color: INK.goldDeep, minWidth: 52 }}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <span style={{ color: 'rgba(13,13,13,0.82)' }}>{item}</span>
            </li>
          ))}
        </ol>
      </div>
      <AdFooter tone="light" label={ad.more} />
    </AdFrame>
  )
}
