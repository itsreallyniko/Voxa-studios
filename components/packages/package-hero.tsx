import type { PackagePage } from '@/lib/content/packages'
import { scrollToBuild } from './step-heading'

export function PackageHero({ page }: { page: PackagePage }) {
  return (
    <header className="bg-obsidian pt-40 pb-16 md:pb-24">
      <div className="max-w-3xl mx-auto px-6 md:px-margin-edge">
        <span className="text-label-caps text-heritage-gold mb-6 block">{page.eyebrow}</span>
        <h1 className="text-display-lg-mobile md:text-headline-xl text-white leading-[1.1] mb-8">
          {page.headline}
        </h1>
        <p className="text-body-lg text-ivory/85 leading-relaxed">{page.intro}</p>
        <button
          type="button"
          onClick={scrollToBuild}
          className="mt-8 text-left text-body-lg text-heritage-gold underline decoration-heritage-gold/40 underline-offset-4 hover:decoration-heritage-gold"
        >
          Start your estimate &darr;
        </button>
      </div>
    </header>
  )
}
