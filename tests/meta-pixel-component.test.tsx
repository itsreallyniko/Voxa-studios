import { describe, it, expect, vi, afterEach } from 'vitest'
import { isValidElement, type ReactNode } from 'react'

vi.mock('next/script', () => ({ default: function Script() { return null } }))

afterEach(() => {
  vi.unstubAllEnvs()
  vi.resetModules()
})

function types(node: ReactNode, out: unknown[] = []): unknown[] {
  if (Array.isArray(node)) node.forEach((n) => types(n, out))
  else if (isValidElement(node)) {
    out.push(node.type)
    types((node.props as { children?: ReactNode }).children, out)
  }
  return out
}

describe('MetaPixel component', () => {
  it('keeps the no-JS fallback as raw HTML so Next cannot preload it as a second PageView', async () => {
    vi.stubEnv('NEXT_PUBLIC_META_PIXEL_ID', '123')
    const { MetaPixel } = await import('@/components/meta-pixel')
    const tree = MetaPixel()
    expect(types(tree)).not.toContain('img')
    const noscript = (function find(n: ReactNode): any {
      if (Array.isArray(n)) return n.map(find).find(Boolean)
      if (isValidElement(n)) return n.type === 'noscript' ? n : find((n.props as any).children)
    })(tree)
    expect(noscript.props.dangerouslySetInnerHTML.__html).toContain('facebook.com/tr?id=123&ev=PageView&noscript=1')
  })
  it('turns off Meta automatic events (e.g. SubscribedButtonClick) before init', async () => {
    vi.stubEnv('NEXT_PUBLIC_META_PIXEL_ID', '123')
    const { MetaPixel } = await import('@/components/meta-pixel')
    const tree = MetaPixel() as any
    const script = (tree.props.children as any[]).find((c) => c?.props?.id === 'meta-pixel')
    const code = String(script.props.children)
    const off = code.indexOf("fbq('set', 'autoConfig', false, '123')")
    expect(off).toBeGreaterThan(-1)
    expect(off).toBeLessThan(code.indexOf("fbq('init'"))
  })
})
