import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest'
import {
  trackPackageBuilderStart,
  trackPackageTourClick,
  trackPackageTourBooked,
  trackPackageContactSubmit,
  trackPackageCallBooked,
} from '@/lib/tracking/packages'

type Entry = Record<string, unknown>

describe('package tracking', () => {
  beforeEach(() => {
    ;(window as unknown as { dataLayer: unknown[] }).dataLayer = []
  })

  function fireAll() {
    trackPackageBuilderStart('course')
    trackPackageTourClick('course', 3000)
    trackPackageTourBooked('course', 'uid-1')
    trackPackageContactSubmit('course', 3000)
    trackPackageCallBooked('course')
    return (window as unknown as { dataLayer: Entry[] }).dataLayer
  }

  it('pushes the five events in order with page_type', () => {
    const dl = fireAll()
    expect(dl.map((e) => e.event)).toEqual([
      'package_builder_start',
      'package_tour_click',
      'package_tour_booked',
      'package_contact_submit',
      'package_call_booked',
    ])
    dl.forEach((e) => expect(e.page_type).toBe('course'))
  })

  it('never uses studio conversion event names', () => {
    const dl = fireAll()
    expect(dl.some((e) => e.event === 'generate_lead')).toBe(false)
    expect(dl.some((e) => e.event === 'tour_booked')).toBe(false)
  })
})

describe('edit preview tracking', () => {
  it('pushes package_edit_preview_play with page type and level', async () => {
    ;(window as unknown as { dataLayer: unknown[] }).dataLayer = []
    const { trackPackageEditPreviewPlay } = await import('@/lib/tracking/packages')
    trackPackageEditPreviewPlay('vsl', 'motion')
    const dl = (window as unknown as { dataLayer: Entry[] }).dataLayer
    expect(dl).toEqual([{ event: 'package_edit_preview_play', page_type: 'vsl', edit_level: 'motion' }])
  })
})

describe('article origin and Meta events', () => {
  let fbq: ReturnType<typeof vi.fn<(...args: unknown[]) => void>>
  beforeEach(() => {
    ;(window as unknown as { dataLayer: unknown[] }).dataLayer = []
    fbq = vi.fn<(...args: unknown[]) => void>()
    window.fbq = fbq
  })
  afterEach(() => {
    delete window.fbq
  })
  const dl = () => (window as unknown as { dataLayer: Entry[] }).dataLayer

  it('tags builder start with the article and sends Meta BuilderStart', () => {
    trackPackageBuilderStart('course', 'course-income')
    expect(dl()).toEqual([
      { event: 'package_builder_start', page_type: 'course', source: 'article', article: 'course-income' },
    ])
    expect(fbq).toHaveBeenCalledWith('trackCustom', 'BuilderStart', {
      article: 'course-income',
      package_type: 'course',
    })
  })

  it('package-page builder start sends no Meta event and no article fields', () => {
    trackPackageBuilderStart('course')
    expect(dl()).toEqual([{ event: 'package_builder_start', page_type: 'course' }])
    expect(fbq).not.toHaveBeenCalled()
  })

  it('every call booking sends Meta Lead; article bookings include the article', () => {
    trackPackageCallBooked('course')
    expect(fbq).toHaveBeenLastCalledWith('track', 'Lead', { content_category: 'course' })
    trackPackageCallBooked('course', 'course-income')
    expect(fbq).toHaveBeenLastCalledWith('track', 'Lead', {
      content_category: 'course',
      article: 'course-income',
    })
    expect(dl()[1]).toEqual({
      event: 'package_call_booked',
      page_type: 'course',
      source: 'article',
      article: 'course-income',
    })
  })

  it('tags tour click, tour booked and contact submit with the article', () => {
    trackPackageTourClick('course', 3000, 'course-income')
    trackPackageTourBooked('course', 'uid-1', 'course-income')
    trackPackageContactSubmit('course', 3000, 'course-income')
    dl().forEach((e) => {
      expect(e.source).toBe('article')
      expect(e.article).toBe('course-income')
    })
  })
})
