declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void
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
  if (typeof window === 'undefined' || typeof window.fbq !== 'function') return
  if (params) {
    window.fbq(kind, event, params)
  } else {
    window.fbq(kind, event)
  }
}

export function track(event: MetaEvent, params?: Record<string, unknown>): void {
  send('track', event, params)
}

export function trackCustom(event: MetaCustomEvent, params?: Record<string, unknown>): void {
  send('trackCustom', event, params)
}
