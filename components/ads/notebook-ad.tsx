/* eslint-disable @next/next/no-img-element */
import type { AdSize, NotebookAd } from '@/lib/content/ads/types'
import { AdFrame, BrandTag, FONTS, INK } from './ad-frame'

const LINE = 96

export function NotebookAdView({ ad, size }: { ad: NotebookAd; size: AdSize }) {
  const square = size === 'square'
  return (
    <AdFrame size={size} style={{ background: '#1a1714' }}>
      {ad.photo ? (
        <>
          <img src={ad.photo} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(13,13,13,0) 45%, rgba(13,13,13,0.85) 100%)' }} />
        </>
      ) : (
        <div
          style={{
            position: 'absolute',
            left: square ? '15%' : '11%',
            top: square ? '7%' : '9%',
            width: square ? '70%' : '78%',
            height: square ? '58%' : '60%',
            transform: 'rotate(-3deg)',
            background: INK.ivory,
            backgroundImage: `repeating-linear-gradient(${INK.ivory} 0 ${LINE - 3}px, #d9d2c4 ${LINE - 3}px ${LINE}px)`,
            backgroundPosition: `0 ${LINE - 24}px`,
            boxShadow: '0 40px 90px rgba(0,0,0,0.55)',
            padding: `${LINE - 30}px 56px 0 150px`,
            boxSizing: 'border-box',
            fontFamily: FONTS.hand,
            color: '#2a2a2a',
            fontSize: square ? 74 : 82,
            lineHeight: `${LINE}px`,
          }}
        >
          <div style={{ position: 'absolute', left: 110, top: 0, bottom: 0, width: 3, background: '#d8a59a' }} />
          <div style={{ fontWeight: 700 }}>{ad.noteTitle}</div>
          {ad.noteLines.map((l) => (
            <div
              key={l.text}
              style={
                l.struck
                  ? { textDecoration: 'line-through', textDecorationColor: INK.red, textDecorationThickness: 5, opacity: 0.7 }
                  : undefined
              }
            >
              {l.text}
            </div>
          ))}
          <div style={{ color: INK.red, fontWeight: 700 }}>{ad.noteFinal}</div>
        </div>
      )}
      <div
        style={{
          position: 'absolute',
          left: 72,
          right: 72,
          bottom: square ? 120 : 140,
          color: INK.ivory,
          fontWeight: 700,
          fontSize: square ? 68 : 76,
          lineHeight: 1.08,
          letterSpacing: '-0.01em',
          zIndex: 2,
        }}
      >
        {ad.caption} <span style={{ color: INK.gold }}>{ad.captionAccent}</span>
      </div>
      <BrandTag />
    </AdFrame>
  )
}
