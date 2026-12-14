import type { CSSProperties, ReactNode } from 'react'
import { VoxaLogo } from '@/components/voxa-logo'
import { AD_SIZES, type AdSize } from '@/lib/content/ads/types'

export const INK = {
  obsidian: '#0D0D0D',
  ivory: '#F5F0E8',
  gold: '#C9A96E',
  /** Gold for text on dark backgrounds (brand gold is for rules and dots). */
  goldText: '#E4CC98',
  /** Gold for text on ivory; brand gold is too light to read there. */
  goldDeep: '#8A6A2F',
  red: '#9B2C2C',
}
export const FONTS = {
  sans: 'var(--font-dm-sans), system-ui, sans-serif',
  hand: 'var(--font-caveat), cursive',
  serif: 'var(--font-instrument-serif), Georgia, serif',
}
export const EDGE = 88

/** Fine paper grain, tiled. Keeps flat fills from looking digital. */
export const GRAIN = `url("data:image/svg+xml;utf8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.09 0"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>'
)}")`

/** A fixed-pixel canvas; the exporter screenshots exactly this element. */
export function AdFrame({ size, style, children }: { size: AdSize; style?: CSSProperties; children: ReactNode }) {
  const { width, height } = AD_SIZES[size]
  return (
    <div
      data-ad
      style={{
        width: `${width}px`,
        height: `${height}px`,
        position: 'relative',
        overflow: 'hidden',
        fontFamily: FONTS.sans,
        fontWeight: 400,
        WebkitFontSmoothing: 'antialiased',
        ...style,
      }}
    >
      {children}
    </div>
  )
}

/** Eyebrow label: small caps, wide tracking. */
export function Eyebrow({ children, color }: { children: ReactNode; color: string }) {
  return (
    <div style={{ fontSize: 26, fontWeight: 500, letterSpacing: '0.32em', textTransform: 'uppercase', color }}>
      {children}
    </div>
  )
}

/** Bottom brand row: the real Voxa mark on the left, a quiet label on the right. */
export function AdFooter({ tone, label }: { tone: 'dark' | 'light'; label: string }) {
  const ink = tone === 'dark' ? INK.ivory : INK.obsidian
  return (
    <div
      style={{
        position: 'absolute',
        left: EDGE,
        right: EDGE,
        bottom: 64,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 28,
        borderTop: `2px solid ${tone === 'dark' ? 'rgba(245,240,232,0.14)' : 'rgba(13,13,13,0.12)'}`,
        zIndex: 3,
      }}
    >
      <VoxaLogo style={{ height: 52, width: 'auto', color: ink }} />
      <span style={{ fontSize: 26, letterSpacing: '0.04em', color: ink, opacity: 0.6 }}>{label}</span>
    </div>
  )
}
