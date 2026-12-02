import { Reveal } from '@/components/ui/reveal'

type Deliverable = {
  eyebrow: string
  headline: string
  subhead: string
  icon: string
  bullets: string[]
  aside: string
}

const DELIVERABLES: Deliverable[] = [
  {
    eyebrow: 'EXECUTIVE PODCAST SET',
    headline: 'Edited. Delivered in 48 hours.',
    subhead: 'Ready to post the same week.',
    icon: 'movie',
    bullets: [
      'Live-switched program edit',
      'Color-graded and audio-cleaned',
      'Delivered via Google Drive',
    ],
    aside: 'Short-form vertical clips available as an add-on.',
  },
  {
    eyebrow: 'AUTHORITY DESK + CREATOR SETS',
    headline: 'Production handled. Files in your hands same day.',
    subhead: 'Hand them to your editor and start cutting.',
    icon: 'video_library',
    bullets: [
      'Broadcast-quality multi-cam — each camera angle as its own file',
      'Color-corrected and audio-synced on delivery',
      'Delivered via Google Drive',
    ],
    aside: 'Skip the crew, lighting, mics, and setup — just direct and perform.',
  },
]

const PACKAGES: { label: string; href: string }[] = [
  { label: 'Courses', href: '/packages/course' },
  { label: 'VSLs', href: '/packages/vsl' },
  { label: 'Product demos', href: '/packages/demo' },
  { label: 'YouTube', href: '/packages/youtube' },
]

function CheckIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0 mt-1.5"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}

export function WhatYouGet() {
  return (
    <section className="py-section-gap bg-obsidian">
      <div className="max-w-container-max mx-auto px-6 md:px-margin-edge">
        <Reveal className="max-w-3xl mb-20">
          <span className="text-label-caps text-heritage-gold mb-4 block">DELIVERABLES</span>
          <h2 className="text-headline-xl text-white">
            Show Up. Record. <br />
            Leave With Your Footage.
          </h2>
          <p className="text-body-lg text-ivory/60 mt-6">
            Each set has its own deliverable — here&apos;s exactly what you walk out with.
          </p>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {DELIVERABLES.map((d, i) => (
            <Reveal key={d.eyebrow} delay={i * 80}>
              <article className="relative h-full flex flex-col bg-surface-container-low liquid-glass p-8 md:p-12">
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 right-0 h-px bg-heritage-gold/50"
                />
                <div className="flex items-center gap-3 mb-8">
                  <span className="material-symbols-outlined text-heritage-gold text-[26px] leading-none">
                    {d.icon}
                  </span>
                  <span className="text-label-caps text-heritage-gold/80">
                    {d.eyebrow}
                  </span>
                </div>
                <h3 className="text-headline-md text-white mb-4 leading-[1.15]">
                  {d.headline}
                </h3>
                <p className="text-body-lg text-ivory/70 mb-10">{d.subhead}</p>
                <ul className="flex flex-col gap-4 mb-10">
                  {d.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-3 text-ivory/85 text-base leading-relaxed"
                    >
                      <span className="text-heritage-gold">
                        <CheckIcon />
                      </span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-6 border-t border-white/5">
                  <p className="text-sm italic text-ivory/45 leading-relaxed">
                    {d.aside}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal delay={160}>
          <article
            id="done-for-you"
            className="relative mt-8 md:mt-12 scroll-mt-24 bg-surface-container-low liquid-glass p-8 md:p-12"
          >
            <span aria-hidden="true" className="absolute top-0 left-0 right-0 h-px bg-heritage-gold/50" />
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center lg:gap-16">
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <span className="material-symbols-outlined text-heritage-gold text-[26px] leading-none">
                    auto_awesome
                  </span>
                  <span className="text-label-caps text-heritage-gold/80">DONE-FOR-YOU EDITING</span>
                </div>
                <h3 className="text-headline-md text-white mb-4 leading-[1.15]">
                  Want it finished for you?
                </h3>
                <p className="text-body-lg text-ivory/70">
                  Record with us and we edit it into a finished video, from a clean cut to full
                  motion design. Build an instant estimate for yours.
                </p>
              </div>
              <ul className="grid grid-cols-2 gap-3">
                {PACKAGES.map((p) => (
                  <li key={p.href}>
                    <a
                      href={p.href}
                      className="group flex h-full flex-col justify-between gap-6 border border-white/10 p-5 transition-colors hover:border-heritage-gold/60"
                    >
                      <span className="text-body-lg text-white">{p.label}</span>
                      <span className="text-sm text-heritage-gold">
                        Estimate <span aria-hidden="true">&rarr;</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  )
}
