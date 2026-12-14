/* eslint-disable @next/next/no-img-element */
import type { AdSize, NotebookAd } from '@/lib/content/ads/types'
import { AdFooter, AdFrame, EDGE, FONTS, GRAIN, INK } from './ad-frame'

const LINE = 92
/** Default backdrop: the Horizon desk, softened so the note reads as sitting on it. */
const DESK = '/horizon/Gallery Images Desk/Horizon_Desk_Horizontal.jpg'

/** A hand-drawn pen stroke through a line, slightly uneven like a real strike. */
function Strike() {
  return (
    <svg
      viewBox="0 0 100 10"
      preserveAspectRatio="none"
      style={{ position: 'absolute', left: -6, right: -10, top: '46%', height: 16, width: 'calc(100% + 16px)', overflow: 'visible' }}
    >
      <path d="M0 6 C 20 3, 45 8, 70 4 S 95 5, 100 3" stroke={INK.red} strokeWidth="2.4" fill="none" strokeLinecap="round" vectorEffect="non-scaling-stroke" style={{ strokeWidth: 5 }} />
    </svg>
  )
}

export function NotebookAdView({ ad, size }: { ad: NotebookAd; size: AdSize }) {
  const square = size === 'square'
  const lines = [...ad.noteLines]
  return (
    <AdFrame size={size} style={{ background: INK.obsidian }}>
      <img
        src={ad.photo ?? DESK}
        alt=""
        style={{
          position: 'absolute',
          inset: -30,
          width: 'calc(100% + 60px)',
          height: 'calc(100% + 60px)',
          objectFit: 'cover',
          filter: 'blur(10px) brightness(0.42) saturate(0.9)',
        }}
      />
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(120% 90% at 50% 35%, rgba(13,13,13,0) 30%, rgba(13,13,13,0.7) 100%)' }} />

      {/* The note: off-white paper with grain, a soft lift shadow and a strip of tape. */}
      <div
        style={{
          position: 'absolute',
          left: square ? 200 : 150,
          top: square ? 70 : 110,
          width: square ? 680 : 780,
          height: square ? 600 : 760,
          transform: 'rotate(-2.5deg)',
          background: '#F3EEE3',
          backgroundImage: `${GRAIN}, linear-gradient(160deg, rgba(255,255,255,0.5) 0%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.05) 100%), repeating-linear-gradient(#0000 0 ${LINE - 2}px, rgba(96,128,160,0.28) ${LINE - 2}px ${LINE}px)`,
          backgroundPosition: `0 0, 0 0, 0 ${LINE + 14}px`,
          boxShadow: '0 2px 3px rgba(0,0,0,0.35), 0 30px 60px -10px rgba(0,0,0,0.65), 0 60px 120px -30px rgba(0,0,0,0.5)',
          padding: `${LINE - 34}px 60px 0 140px`,
          boxSizing: 'border-box',
          fontFamily: FONTS.hand,
          color: '#23262b',
          fontSize: square ? 70 : 78,
          lineHeight: `${LINE}px`,
        }}
      >
        <div style={{ position: 'absolute', left: 104, top: 0, bottom: 0, width: 2, background: 'rgba(196,92,92,0.45)' }} />
        <div
          style={{
            position: 'absolute',
            top: -26,
            left: '50%',
            width: 220,
            height: 56,
            transform: 'translateX(-50%) rotate(3deg)',
            background: 'rgba(236,228,206,0.72)',
            boxShadow: '0 1px 2px rgba(0,0,0,0.18)',
            backgroundImage: GRAIN,
          }}
        />
        <div style={{ fontWeight: 700, transform: 'rotate(-0.6deg)' }}>{ad.noteTitle}</div>
        {lines.map((l, i) => (
          <div key={l.text} style={{ transform: `rotate(${i % 2 ? 0.5 : -0.4}deg)`, opacity: l.struck ? 0.62 : 1 }}>
            <span style={{ position: 'relative', display: 'inline-block' }}>
              {l.text}
              {l.struck && <Strike />}
            </span>
          </div>
        ))}
        <div style={{ color: INK.red, fontWeight: 700, transform: 'rotate(-1.2deg)' }}>{ad.noteFinal}</div>
      </div>

      <div
        style={{
          position: 'absolute',
          left: EDGE,
          right: EDGE,
          bottom: square ? 170 : 190,
          color: INK.ivory,
          fontSize: square ? 64 : 74,
          lineHeight: 1.06,
          letterSpacing: '-0.015em',
          textWrap: 'balance',
          zIndex: 2,
        }}
      >
        {ad.caption} <span style={{ color: INK.goldText }}>{ad.captionAccent}</span>
      </div>
      <AdFooter tone="dark" label="Voxa Journal" />
    </AdFrame>
  )
}
