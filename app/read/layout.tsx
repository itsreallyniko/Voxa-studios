import { Instrument_Serif } from 'next/font/google'
import { Footer } from '@/components/marketing/footer'

const serif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument-serif',
  display: 'swap',
})

export default function ReadLayout({ children }: { children: React.ReactNode }) {
  return (
    // pb-28: room for the builder's fixed mobile bar below the lg breakpoint
    <div className={`${serif.variable} pb-28 lg:pb-0`}>
      {children}
      <Footer />
    </div>
  )
}
