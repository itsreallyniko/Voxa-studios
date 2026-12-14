#!/usr/bin/env node
// Export every ad for an article as PNGs plus a Meta copy/UTM manifest.
// Usage: npm run dev   (in another terminal)
//        npm run ads:export -- <article-slug> [--base http://localhost:3000]
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { chromium } from 'playwright'

const args = process.argv.slice(2)
const slug = args.find((a) => !a.startsWith('--'))
const baseIdx = args.indexOf('--base')
const base = baseIdx >= 0 ? args[baseIdx + 1] : 'http://localhost:3000'

if (!slug) {
  console.error('Usage: npm run ads:export -- <article-slug> [--base http://localhost:3000]')
  process.exit(1)
}

let manifest
try {
  const res = await fetch(`${base}/ad-render/${slug}/manifest`)
  if (res.status === 404) throw new Error(`No ads for "${slug}" (or rendering is disabled on ${base}).`)
  if (!res.ok) throw new Error(`Manifest request failed: ${res.status}`)
  manifest = await res.json()
} catch (err) {
  console.error(err instanceof TypeError ? `Can't reach ${base}. Start \`npm run dev\` first.` : err.message)
  process.exit(1)
}

const outDir = path.join('ads-out', slug)
await mkdir(outDir, { recursive: true })

// Uses the installed Google Chrome, so no Playwright browser download is needed.
const browser = await chromium.launch({ channel: 'chrome' })
// Rendered at 2x (2160 px wide) so type and photos stay crisp after Meta recompresses them.
const page = await browser.newPage({ viewport: { width: 1200, height: 1500 }, deviceScaleFactor: 2 })
// Keep dev renders out of analytics.
await page.route(/(facebook\.(com|net)|googletagmanager\.com|google-analytics\.com)/, (r) => r.abort())

for (const row of manifest.rows) {
  await page.goto(`${base}${row.renderPath}`, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  // A stale dev build (e.g. `npm run build` while `npm run dev` runs) drops the
  // next/font CSS and every ad silently falls back to Times. Refuse to export.
  const fontsOk = await page.evaluate(() => {
    const cs = getComputedStyle(document.querySelector('[data-ad]'))
    // next/font falls back silently when a Google Fonts download fails; the
    // variable then names only "__X_Fallback" families.
    return ['--font-dm-sans', '--font-instrument-serif', '--font-caveat'].every((v) => {
      const first = cs.getPropertyValue(v).split(',')[0].trim()
      return first && !/fallback/i.test(first)
    })
  })
  if (!fontsOk) {
    await browser.close()
    console.error(`\nFonts did not load on ${row.renderPath}. Stop the dev server, delete .next, run \`npm run dev\` again and retry.`)
    process.exit(1)
  }
  await page.locator('[data-ad]').screenshot({ path: path.join(outDir, row.file) })
  process.stdout.write('.')
}
await browser.close()

await writeFile(path.join(outDir, 'manifest.csv'), manifest.csv + '\r\n')
console.log(`\nExported ${manifest.rows.length} ads to ${outDir}`)
