/* eslint-disable @next/next/no-img-element */
import type { AdSize, EditorialAd } from '@/lib/content/ads/types'
import { AdFrame, FONTS, INK } from './ad-frame'

export function EditorialCardAdView({ ad, size }: { ad: EditorialAd; size: AdSize }) {
  const square = size === 'square'
  return (
    <AdFrame size={size} style={{ background: INK.obsidian, color: INK.ivory, display: 'flex', flexDirection: 'column' }}>
      <img
        src={ad.photo}
        alt=""
        style={{ width: '100%', height: square ? '48%' : '54%', objectFit: 'cover', objectPosition: 'center 40%', display: 'block' }}
      />
      <div style={{ padding: square ? '48px 72px' : '64px 72px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontSize: 28, letterSpacing: '0.4em', textTransform: 'uppercase', color: INK.gold, marginBottom: square ? 24 : 32 }}>
          {ad.kicker}
        </div>
        <div style={{ fontFamily: FONTS.serif, fontSize: square ? 78 : 90, lineHeight: 1.06 }}>{ad.title}</div>
        <div style={{ marginTop: 'auto', fontSize: 32, opacity: 0.55 }}>{ad.meta}</div>
      </div>
    </AdFrame>
  )
}
