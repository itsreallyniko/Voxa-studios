'use client'

import Image from 'next/image'
import { FAQ } from '@/components/marketing/faq'
import { BuildSection } from '@/components/packages/package-page'
import { readMinutes } from '@/lib/articles/read-time'
import { ESTIMATE_INTRO, getPackagePage } from '@/lib/content/packages'
import type { Article } from '@/lib/content/articles'
import { trackArticleCtaClick } from '@/lib/tracking/articles'
import { scrollToId } from '@/lib/scroll-to-id'
import { ArticleBlock, RichText, SERIF } from './article-blocks'
import { useArticleTracking } from './use-article-tracking'

const COLUMN = 'mx-auto max-w-[680px] px-5 md:px-6'

export function ArticlePageView({ article }: { article: Article }) {
  const { bodyRef } = useArticleTracking(article)
  const page = getPackagePage(article.packageType)!

  return (
    <main className="bg-obsidian">
      <div ref={bodyRef}>
        <header className={`${COLUMN} pt-12 pb-8 md:pt-20`}>
          <span className="text-label-caps text-heritage-gold">{article.kicker}</span>
          <h1 style={SERIF} className="mt-4 mb-5 text-[2.5rem] leading-[1.05] text-ivory text-balance md:text-[3.4rem]">
            {article.headline}
          </h1>
          <p className="mb-5 text-xl leading-relaxed text-ivory/80">{article.dek}</p>
          <p className="text-sm text-ivory/50">{readMinutes(article)} min read · Voxa Journal</p>
        </header>

        <div className="relative mx-auto mb-8 h-[clamp(180px,40vw,460px)] sm:mb-10 max-w-container-max">
          <Image
            src={article.heroImage.src}
            alt={article.heroImage.alt}
            fill
            priority
            sizes="(min-width: 1280px) 1280px, 100vw"
            className="object-cover"
            style={{ objectPosition: 'center 35%' }}
          />
        </div>

        <article className={COLUMN}>
          <div className="flex flex-col gap-5">
            {article.hook.map((p) => (
              <p key={p} className="text-xl leading-relaxed text-ivory">
                <RichText text={p} />
              </p>
            ))}
          </div>

          <div className="my-8 border border-white/10 bg-surface-container-low p-5">
            <p className="mb-2 text-label-caps text-heritage-gold">In this article</p>
            <ul className="list-disc space-y-1 pl-5 text-ivory/80">
              {article.promise.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>

          {article.sections.map((section) => (
            <section key={section.id} data-section-id={section.id} className="pt-6">
              <h2 className="mt-6 mb-4 text-[1.75rem] font-medium leading-tight text-ivory text-balance md:text-[2.1rem]">
                {section.heading}
              </h2>
              <div className="flex flex-col gap-5">
                {section.blocks.map((b, i) => (
                  <ArticleBlock key={i} block={b} sources={article.sources} />
                ))}
              </div>
            </section>
          ))}

          <section className="mt-12 border-t border-white/10 pt-10">
            <h2 className="mb-4 text-[1.75rem] font-medium leading-tight text-ivory text-balance md:text-[2.1rem]">
              {article.voxaSection.heading}
            </h2>
            <div className="flex flex-col gap-5">
              {article.voxaSection.blocks.map((b, i) => (
                <ArticleBlock key={i} block={b} sources={article.sources} />
              ))}
            </div>
            {article.voxaSection.photos && article.voxaSection.photos.length > 0 && (
              <div className="mt-8 grid grid-cols-2 gap-3">
                {article.voxaSection.photos.map((photo) => (
                  <figure key={photo.src}>
                    <div className="relative aspect-[4/3] overflow-hidden bg-white/5">
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(min-width: 768px) 334px, 50vw"
                        className="object-cover"
                        style={{ objectPosition: photo.position ?? 'center' }}
                      />
                    </div>
                    <figcaption className="mt-2 text-xs uppercase tracking-[0.2em] text-ivory/50">
                      {photo.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            )}
            <a
              href="#build"
              onClick={(e) => {
                trackArticleCtaClick(article.slug)
                scrollToId(e, 'build')
              }}
              className="mt-8 inline-block text-lg text-heritage-gold underline decoration-heritage-gold/40 underline-offset-4 hover:decoration-heritage-gold"
            >
              {article.voxaSection.ctaLabel}
            </a>
          </section>

          {article.sources.length > 0 && (
            <footer className="mt-12 border-t border-white/10 pt-6 text-sm text-ivory/50">
              <p className="mb-3 font-medium text-ivory/70">Sources</p>
              <ol className="list-decimal space-y-2 pl-5">
                {article.sources.map((s) => (
                  <li key={s.id} id={`source-${s.id}`}>
                    <a href={s.url} target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-ivory">
                      {s.title}
                    </a>
                    {`, ${s.publisher}, ${s.year}`}
                  </li>
                ))}
              </ol>
            </footer>
          )}
        </article>
      </div>

      <section id="build" className="mt-16 border-t border-white/5 py-16 scroll-mt-24 md:py-section-gap">
        <div className="mx-auto max-w-container-max px-6 md:px-margin-edge">
          <h2 className="mb-3 text-headline-md text-white">Get an instant estimate</h2>
          <p className="mb-8 max-w-2xl text-body-md text-ivory/70">{ESTIMATE_INTRO}</p>
          <BuildSection page={page} article={article.slug} />
        </div>
      </section>

      {article.faqs && article.faqs.length > 0 && <FAQ items={article.faqs} />}
    </main>
  )
}
