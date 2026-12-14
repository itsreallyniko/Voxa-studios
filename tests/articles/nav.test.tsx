import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render } from '@testing-library/react'

const pathname = vi.hoisted(() => ({ value: '/' }))
vi.mock('next/navigation', () => ({ usePathname: () => pathname.value }))

import { Nav } from '@/components/nav'

describe('site nav on article pages', () => {
  beforeEach(() => {
    pathname.value = '/'
  })

  it('is hidden on /read articles so no booking bar follows the reader', () => {
    pathname.value = '/read/course-income'
    const { container } = render(<Nav />)
    expect(container.querySelector('nav')).toBeNull()
  })

  it('still shows everywhere else', () => {
    const { container } = render(<Nav />)
    expect(container.querySelector('nav')).not.toBeNull()
  })
})
