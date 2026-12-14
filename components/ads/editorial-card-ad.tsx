/* eslint-disable @next/next/no-img-element */
import type { AdSize, EditorialAd } from '@/lib/content/ads/types'
import { AdFooter, AdFrame, EDGE, Eyebrow, FONTS, GRAIN, INK } from './ad-frame'

export function EditorialCardAdView({ ad, size }: { ad: EditorialAd; size: AdSize }) {
  const square = size === 'square'
  const photoH = square ? 700 : 1000
  return (
    <AdFrame size={size} style={{ background: INK.obsidian, color: INK.ivory }}>
      <img
        src={ad.photo}
        alt=""
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: photoH, objectFit: 'cover', objectPosition: ad.photoPosition ?? 'center 45%' }}
      />
      {/* Photo melts into the page instead of a hard edge. */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: photoH - 520,
          height: 522,
          background: 'linear-gradient(180deg, rgba(13,13,13,0) 0%, rgba(13,13,13,0.7) 45%, rgba(13,13,13,0.94) 75%, #0D0D0D 100%)',
        }}
      />
      <div style={{ position: 'absolute', inset: 0, backgroundImage: GRAIN, opacity: 0.5, mixBlendMode: 'overlay' }} />
      <div style={{ position: 'absolute', left: EDGE, right: EDGE, bottom: square ? 190 : 210 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 30 }}>
          <div style={{ width: 48, height: 2, background: INK.gold }} />
          <Eyebrow color={INK.goldText}>{ad.kicker}</Eyebrow>
        </div>
        <div
          style={{
            fontFamily: FONTS.serif,
            fontSize: square ? 84 : 96,
            lineHeight: 1.02,
            letterSpacing: '-0.015em',
            textWrap: 'balance',
          }}
        >
          {ad.title}
        </div>
      </div>
      <AdFooter tone="dark" label={ad.meta} />
    </AdFrame>
  )
}
