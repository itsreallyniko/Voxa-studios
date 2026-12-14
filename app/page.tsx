import { Hero } from '@/components/marketing/hero'
import { BookSection } from '@/components/marketing/book-section'
import { ReviewQuotes } from '@/components/marketing/review-quotes'
import { CreationsMarquee } from '@/components/marketing/creations-marquee'
import { WhyVoxa } from '@/components/marketing/why-voxa'
import { WhatYouGet } from '@/components/marketing/what-you-get'
import { ComeVisitUs } from '@/components/marketing/come-visit-us'
import { FAQ } from '@/components/marketing/faq'
import { FinalCTA } from '@/components/marketing/final-cta'
import { Footer } from '@/components/marketing/footer'

export default function Home() {
  return (
    <>
      <Hero />
      <CreationsMarquee />
      <WhyVoxa />
      <WhatYouGet />
      <ReviewQuotes limit={4} />
      <BookSection />
      <FAQ
        aside={
          <p className="mt-8 text-center text-body-md text-ivory/60">
            Filming at your office or an event? We bring the crew to you.{' '}
            <a
              href="/onsite"
              className="text-heritage-gold underline decoration-heritage-gold/40 underline-offset-4 hover:decoration-heritage-gold"
            >
              See On-Site &rarr;
            </a>
          </p>
        }
      />
      <ComeVisitUs />
      <FinalCTA />
      <Footer />
    </>
  )
}
