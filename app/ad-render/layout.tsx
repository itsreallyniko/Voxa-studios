import type { Metadata } from 'next'
import { Caveat, Instrument_Serif } from 'next/font/google'

const caveat = Caveat({ subsets: ['latin'], weight: ['500', '700'], variable: '--font-caveat', display: 'block' })
const serif = Instrument_Serif({ subsets: ['latin'], weight: '400', variable: '--font-instrument-serif', display: 'block' })

export const metadata: Metadata = { robots: { index: false, follow: false } }

// Dev-only canvas for exporting ads; the pages 404 in production.
export default function AdRenderLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${caveat.variable} ${serif.variable}`} style={{ padding: 40, background: '#222' }}>
      {/* The root layout's fixed site nav would land on top of the screenshot. */}
      <style>{'.nav-mount{display:none!important}'}</style>
      {children}
    </div>
  )
}
