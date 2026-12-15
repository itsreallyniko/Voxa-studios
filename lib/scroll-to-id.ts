import type { MouseEvent } from 'react'

/**
 * In-page jump without touching the URL. A `#hash` change makes Meta's pixel log another
 * PageView, so links within an article scroll instead. The href stays for no-JS and new tabs.
 */
export function scrollToId(e: MouseEvent, id: string) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
  const el = document.getElementById(id)
  if (!el) return
  e.preventDefault()
  el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
