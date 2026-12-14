declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void
    /** Events sent before the pixel script ran; replayed by flushPending(). */
    __fbqPending?: unknown[][]
  }
}

export type MetaEvent =
  | 'PageView'
  | 'Lead'
  | 'Schedule'
  | 'InitiateCheckout'
  | 'Purchase'
  | 'ViewContent'

export type MetaCustomEvent = 'ArticleDeepRead' | 'BuilderStart'

function send(kind: 'track' | 'trackCustom', event: string, params?: Record<string, unknown>) {
  if (typeof window === 'undefined') return
  const args: unknown[] = params ? [kind, event, params] : [kind, event]
  if (typeof window.fbq === 'function') {
    window.fbq(...args)
    return
  }
  // The pixel script loads after hydration, so page-mount events (ViewContent)
  // can run first. Hold them until the script calls flushPending().
  ;(window.__fbqPending ??= []).push(args)
}

/** Replays events queued before the pixel loaded. Called by the pixel snippet after init. */
export function flushPending(): void {
  if (typeof window === 'undefined' || typeof window.fbq !== 'function') return
  const pending = window.__fbqPending ?? []
  window.__fbqPending = []
  for (const args of pending) window.fbq(...args)
}

export function track(event: MetaEvent, params?: Record<string, unknown>): void {
  send('track', event, params)
}

export function trackCustom(event: MetaCustomEvent, params?: Record<string, unknown>): void {
  send('trackCustom', event, params)
}
