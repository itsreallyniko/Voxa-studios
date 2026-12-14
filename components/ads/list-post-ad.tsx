import type { AdSize, ListPostAd } from '@/lib/content/ads/types'
import { AdFrame, INK } from './ad-frame'

export function ListPostAdView({ ad, size }: { ad: ListPostAd; size: AdSize }) {
  const square = size === 'square'
  const pad = square ? 72 : 88
  return (
    <AdFrame
      size={size}
      style={{
        background: INK.ivory,
        color: INK.obsidian,
        padding: pad,
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 28, marginBottom: square ? 40 : 56 }}>
        <div
          style={{
            width: 112,
            height: 112,
            borderRadius: '50%',
            background: INK.obsidian,
            color: INK.gold,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 700,
            fontSize: 38,
            letterSpacing: '0.05em',
          }}
        >
          VX
        </div>
        <div>
          <div style={{ fontWeight: 700, fontSize: 42 }}>Voxa Studios</div>
          <div style={{ fontSize: 34, opacity: 0.55 }}>@voxastudios · Tampa</div>
        </div>
      </div>
      <div style={{ fontWeight: 700, fontSize: square ? 64 : 74, lineHeight: 1.12, marginBottom: square ? 32 : 44 }}>
        {ad.title}
      </div>
      <ol style={{ listStyle: 'none', margin: 0, padding: 0, fontSize: square ? 40 : 46, lineHeight: 1.35 }}>
        {ad.items.map((item, i) => (
          <li
            key={item}
            style={{ display: 'flex', gap: 28, borderTop: '2px solid #ddd5c6', padding: square ? '18px 0' : '24px 0' }}
          >
            <span style={{ color: INK.gold, fontWeight: 700, minWidth: 36 }}>{i + 1}</span>
            <span>{item}</span>
          </li>
        ))}
      </ol>
      <div style={{ marginTop: square ? 24 : 36, fontSize: 38, opacity: 0.6 }}>{ad.more}</div>
    </AdFrame>
  )
}
