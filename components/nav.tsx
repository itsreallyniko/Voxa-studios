'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { BookLink } from '@/components/ui/book-link'
import { VoxaLogo } from '@/components/voxa-logo'

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  const onOnsite = pathname?.startsWith('/onsite') ?? false

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Articles are value-first: no booking bar following the reader.
  if (pathname?.startsWith('/read/')) return null

  return (
    <nav
      className={`nav-mount fixed top-0 left-0 right-0 z-50 transition-[height,background-color,backdrop-filter] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
        scrolled ? 'bg-obsidian/80 backdrop-blur-md h-16' : 'bg-transparent h-20'
      } flex items-center`}
    >
      <div className="max-w-container-max mx-auto w-full px-6 md:px-margin-edge flex items-center justify-between gap-4">
        <Link href="/" aria-label="Voxa Studios — Home" className="text-white shrink-0">
          <VoxaLogo className="h-9 w-auto md:h-10" />
        </Link>
        {onOnsite ? (
          <div className="flex items-center gap-5 sm:gap-7">
            <Link
              href="/onsite"
              className="hidden sm:inline text-label-caps text-ivory/60 hover:text-white transition-colors whitespace-nowrap"
            >
              ON-SITE
            </Link>
            <Link
              href="/onsite/work"
              className="hidden sm:inline text-label-caps text-ivory/60 hover:text-white transition-colors whitespace-nowrap"
            >
              OUR WORK
            </Link>
            <a
              href="#quote"
              className="text-label-caps text-heritage-gold hover:text-white transition-colors whitespace-nowrap"
            >
              GET A QUOTE
            </a>
          </div>
        ) : (
          <div className="flex items-center gap-5 sm:gap-7">
            {/* Phones only have room for the booking link; On-Site is in the footer there. */}
            <Link
              href="/onsite"
              className="hidden sm:inline text-label-caps text-ivory/60 hover:text-white transition-colors whitespace-nowrap"
            >
              ON-SITE
            </Link>
            <BookLink className="text-label-caps text-heritage-gold hover:text-white transition-colors whitespace-nowrap">
              BOOK A SESSION
            </BookLink>
          </div>
        )}
      </div>
    </nav>
  )
}
