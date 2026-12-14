'use client'

import { useState } from 'react'
import { FAQ } from '@/components/marketing/faq'
import { ReviewQuotes } from '@/components/marketing/review-quotes'
import { Button } from '@/components/ui/button'
import { ESTIMATE_INTRO, type PackagePage } from '@/lib/content/packages'
import type { PackageConfig, PackageQuote } from '@/lib/packages/pricing'
import { STANDARD_NOTE } from './edit-level-cards'
import { EditLevelViewer } from './edit-level-viewer'
import { PackageBuilder } from './package-builder'
import { PackageCheckout } from './package-checkout'
import { PackageHero } from './package-hero'
import { scrollToBuild } from './step-heading'

type Pending = { config: PackageConfig; quote: PackageQuote }

export function BuildSection({ page, article }: { page: PackagePage; article?: string }) {
  const [pending, setPending] = useState<Pending | null>(null)

  // Conditional swap: checkout unmounts on back, so the builder restarts from
  // the page defaults.
  return pending ? (
    <div className="max-w-3xl">
      <PackageCheckout page={page} article={article} {...pending} onBack={() => setPending(null)} />
    </div>
  ) : (
    <PackageBuilder page={page} article={article} barOnlyInView={!!article} onContinue={setPending} />
  )
}

export function PackagePageView({ page }: { page: PackagePage }) {
  return (
    <>
      <main className="bg-obsidian">
        <PackageHero page={page} />

        <section className="py-16 md:py-section-gap">
          <div className="max-w-3xl mx-auto px-6 md:px-margin-edge">
            <h2 className="text-headline-md text-white mb-10">What you get</h2>
            <div className="flex flex-col gap-8">
              {page.whatYouGet.map((item) => (
                <div key={item.heading}>
                  <h3 className="text-xl text-white mb-2">{item.heading}</h3>
                  <p className="text-body-md text-ivory/70">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 border-t border-white/5">
          <div className="max-w-3xl mx-auto px-6 md:px-margin-edge">
            <h2 className="text-headline-md text-white mb-4">Three ways to edit</h2>
            <p className="text-body-md text-ivory/70 mb-6">{page.editingOnlyNote}</p>
            <EditLevelViewer pageType={page.slug} />
            <p className="mt-4 text-sm text-ivory/60">{STANDARD_NOTE}</p>
          </div>
        </section>

        <section id="build" className="py-16 md:py-section-gap border-t border-white/5 scroll-mt-24">
          <div className="max-w-container-max mx-auto px-6 md:px-margin-edge">
            <h2 className="text-headline-md text-white mb-3">Get an instant estimate</h2>
            <p className="text-body-md text-ivory/70 mb-8 max-w-2xl">{ESTIMATE_INTRO}</p>
            <BuildSection page={page} />
          </div>
        </section>

        <ReviewQuotes tag={page.reviewTag} />
        <FAQ items={page.faqs} />

        <section className="py-24 text-center border-t border-white/5">
          <div className="max-w-container-max mx-auto px-6 md:px-margin-edge">
            <h2 className="text-headline-md text-white mb-8">Ready to see your number?</h2>
            <Button variant="primary" size="lg" onClick={scrollToBuild}>
              Get your estimate
            </Button>
          </div>
        </section>
      </main>
    </>
  )
}
