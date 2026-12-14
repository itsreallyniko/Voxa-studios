import { describe, it, expect, vi, afterEach } from 'vitest'
import { track, trackCustom, flushPending } from '@/lib/meta-pixel'

afterEach(() => {
  delete window.fbq
  delete window.__fbqPending
})

describe('meta pixel helpers', () => {
  it('trackCustom calls fbq trackCustom with params', () => {
    const fbq = vi.fn()
    window.fbq = fbq
    trackCustom('ArticleDeepRead', { article: 'course-income' })
    expect(fbq).toHaveBeenCalledWith('trackCustom', 'ArticleDeepRead', { article: 'course-income' })
  })

  it('trackCustom without params omits the params argument', () => {
    const fbq = vi.fn()
    window.fbq = fbq
    trackCustom('BuilderStart')
    expect(fbq).toHaveBeenCalledWith('trackCustom', 'BuilderStart')
  })

  it('track sends ViewContent', () => {
    const fbq = vi.fn()
    window.fbq = fbq
    track('ViewContent', { content_name: 'course-income' })
    expect(fbq).toHaveBeenCalledWith('track', 'ViewContent', { content_name: 'course-income' })
  })

  it('does nothing when fbq is missing', () => {
    delete window.fbq
    expect(() => {
      track('Lead')
      trackCustom('BuilderStart')
    }).not.toThrow()
  })

  it('queues events sent before the pixel loads and replays them once it does', () => {
    delete window.fbq
    track('ViewContent', { content_name: 'course-income' })
    trackCustom('BuilderStart')
    const fbq = vi.fn()
    window.fbq = fbq
    flushPending()
    expect(fbq.mock.calls).toEqual([
      ['track', 'ViewContent', { content_name: 'course-income' }],
      ['trackCustom', 'BuilderStart'],
    ])
    flushPending()
    expect(fbq).toHaveBeenCalledTimes(2)
  })
})
