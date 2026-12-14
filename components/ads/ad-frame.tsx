import type { CSSProperties, ReactNode } from 'react'
import { AD_SIZES, type AdSize } from '@/lib/content/ads/types'

export const INK = { obsidian: '#0D0D0D', ivory: '#F5F0E8', gold: '#C9A96E', red: '#9b2c2c' }
export const FONTS = {
  sans: 'var(--font-dm-sans), system-ui, sans-serif',
  hand: 'var(--font-caveat), cursive',
  serif: 'var(--font-instrument-serif), Georgia, serif',
}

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
        ...style,
      }}
    >
      {children}
    </div>
  )
}

export function BrandTag({ color = INK.ivory }: { color?: string }) {
  return (
    <div
      style={{
        position: 'absolute',
        left: 72,
        bottom: 56,
        fontSize: 26,
        letterSpacing: '0.4em',
        textTransform: 'uppercase',
        color,
        opacity: 0.8,
        zIndex: 2,
      }}
    >
      Voxa Studios · Tampa
    </div>
  )
}
