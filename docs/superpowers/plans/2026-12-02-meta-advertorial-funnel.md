# Meta Advertorial Funnel Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship a reusable `/read/[slug]` article page with the course article, the package builder embedded at the end, scroll/section tracking on the data layer and the existing Meta pixel, plus an in-repo ad maker that exports B/C/D static ads as PNGs with a copy/UTM manifest.

**Architecture:** Articles are typed content files rendered by one article layout, ending in the existing `PackageBuilder` → `PackageCheckout` → `PackageCall` flow, which gains an optional `article` origin that tags every event. Ads are React templates rendered by a dev-only `/ad-render` route; a Playwright script screenshots them and writes a CSV manifest.

**Tech Stack:** Next.js 14 app router, TypeScript, Tailwind, Vitest + Testing Library (jsdom), `next/font/google`, Playwright (new devDependency, script only).

**Spec:** `docs/superpowers/specs/2026-11-26-meta-advertorial-funnel-design.md`

**Synced with main 2026-12-14:** builder is now framed as an "instant estimate" (`ESTIMATE_INTRO` from
`lib/content/packages`); `trackPackageDeepRead` is gone (replaced by `trackPackageEditPreviewPlay`);
`PackageType` includes `'youtube'`. The article's build section uses the heading "Get an instant estimate"
plus `ESTIMATE_INTRO`, and the Voxa section shows `EditLevelViewer` for the course type. Test baseline: 251.

## Global Constraints

- Article and builder events never push `generate_lead` or `tour_booked` (they feed Google Ads bidding). New events use their own names.
- Value sections of an article contain no Voxa mentions and no offer links; Voxa appears only in the single final `voxaSection`.
- No statistic without a cited, linked source. No invented client counts, results or quotes. Clients stay anonymous. No "make $X" income promises.
- Copy signals flexibility (scope is custom; never a fixed menu or fixed quantity).
- Never use Vega footage or photos. Photos come from `public/horizon/**` or `public/executive/**`.
- No text baked into images; ad text is set by code in DM Sans, Caveat (handwriting) and Instrument Serif (editorial headline).
- Palette: obsidian `#0D0D0D`, ivory `#F5F0E8`, heritage gold `#C9A96E` (use the existing Tailwind tokens `obsidian`, `ivory`, `heritage-gold`).
- `/read/*` pages are `noindex, follow` and stay out of `sitemap.ts`. `/ad-render/*` returns 404 in production.
- Meta pixel: extend the code pixel (`lib/meta-pixel.ts`); no GTM changes. Pixel calls never throw when `fbq` is missing.
- Do not touch Niko's live GTM container or Meta account. No payment tests on Vercel previews.
- Ad UTMs: `utm_source=meta&utm_medium=paid_social&utm_campaign=<article slug>&utm_content=<ad id>`, base URL `SITE_URL` from `lib/seo/site.ts`.
- Ad sizes: `feed` 1080×1350, `square` 1080×1080.

## Review Focus

1. **Tour booked from an article's builder** must still skip `generate_lead`/`tour_booked` (article tours keep `source: 'package'`). Test in Task 2.
2. **Reader jumps past thresholds** (fast fling, or the final-section link to `#build`): every crossed threshold fires once, in ascending order, and `article_deep_read` fires once. Test in Task 4.
3. **Reader scrolls up and down repeatedly**: no event fires twice per page view. Test in Task 4.
4. **Ad blockers / pixel not loaded** (`window.fbq` undefined, common in in-app browsers with tracking blocked): no exceptions; data-layer events still push. Test in Task 1.
5. **`/ad-render` reachable in production**: must 404 even though the route is built. Test in Task 6.

---

## File Structure

- `lib/meta-pixel.ts` (modify): add `ViewContent`, `trackCustom`.
- `lib/tracking/packages.ts` (modify): optional `article` origin on builder/tour/contact/call events + Meta `BuilderStart` / `Lead`.
- `lib/tour-modal-context.tsx`, `components/marketing/tour-modal.tsx` (modify): carry `article?` in tour options.
- `components/packages/package-builder.tsx`, `package-checkout.tsx`, `package-call.tsx`, `package-page.tsx` (modify): thread `article?`; export `BuildSection`.
- `lib/content/articles/types.ts`, `index.ts`, `course-income.ts` (create): content model, registry, course article.
- `lib/articles/read-time.ts` (create): `readMinutes`.
- `lib/tracking/articles.ts` (create): article events (data layer + Meta).
- `components/articles/use-article-tracking.ts`, `scroll-progress.ts` (create): scroll/section tracking.
- `components/articles/article-page.tsx`, `article-blocks.tsx` (create): layout and block renderers.
- `app/read/[slug]/page.tsx`, `app/read/layout.tsx` (create): route, metadata, fonts.
- `lib/content/ads/types.ts`, `index.ts`, `course-income.ts` (create): ad copy.
- `lib/ads/manifest.ts`, `lib/ads/render-guard.ts` (create): manifest/UTM builder, production guard.
- `components/ads/notebook-ad.tsx`, `list-post-ad.tsx`, `editorial-card-ad.tsx`, `ad-frame.tsx` (create): templates.
- `app/ad-render/[article]/[adId]/page.tsx`, `app/ad-render/[article]/manifest/route.ts`, `app/ad-render/layout.tsx` (create).
- `scripts/export-ads.mjs` (create), `package.json` (modify: `ads:export`, `playwright` devDependency), `.gitignore` (modify: `ads-out/`).
- `app/robots.ts` (modify): disallow `/ad-render/`.
- `docs/meta-pixel-setup.md` (create).
- Tests under `tests/articles/`, `tests/ads/`, plus updates to `tests/packages/tracking.test.ts`, `tests/tour-modal-source.test.tsx`.

---

### Task 1: Meta pixel helpers

**Files:**
- Modify: `lib/meta-pixel.ts`
- Test: `tests/meta-pixel.test.ts`

**Interfaces:**
- Produces: `type MetaEvent = 'PageView' | 'Lead' | 'Schedule' | 'InitiateCheckout' | 'Purchase' | 'ViewContent'`; `type MetaCustomEvent = 'ArticleDeepRead' | 'BuilderStart'`; `trackCustom(event: MetaCustomEvent, params?: Record<string, unknown>): void`. Existing `track()` unchanged.

- [ ] **Step 1: Write the failing tests**

```ts
it('trackCustom calls fbq trackCustom with params', () => {
  const fbq = vi.fn(); window.fbq = fbq
  trackCustom('ArticleDeepRead', { article: 'course-income' })
  expect(fbq).toHaveBeenCalledWith('trackCustom', 'ArticleDeepRead', { article: 'course-income' })
})
it('track sends ViewContent', () => {
  const fbq = vi.fn(); window.fbq = fbq
  track('ViewContent', { content_name: 'course-income' })
  expect(fbq).toHaveBeenCalledWith('track', 'ViewContent', { content_name: 'course-income' })
})
it('does nothing when fbq is missing', () => {
  delete window.fbq
  expect(() => { track('Lead'); trackCustom('BuilderStart') }).not.toThrow()
})
```

- [ ] **Step 2: Run `npx vitest run tests/meta-pixel.test.ts`** — Expected: FAIL (`trackCustom` not exported).
- [ ] **Step 3: Implement** `trackCustom` mirroring `track` (same `fbq` guard, omit params arg when undefined); add `'ViewContent'` to `MetaEvent`.
- [ ] **Step 4: Run the test** — Expected: PASS.
- [ ] **Step 5: Commit** `feat(meta): add ViewContent and custom events to pixel helper`

---

### Task 2: Article origin through the package flow

**Files:**
- Modify: `lib/tracking/packages.ts`, `lib/tour-modal-context.tsx`, `components/marketing/tour-modal.tsx`, `components/packages/package-builder.tsx`, `components/packages/package-checkout.tsx`, `components/packages/package-call.tsx`, `components/packages/package-page.tsx`
- Test: `tests/packages/tracking.test.ts`, `tests/tour-modal-source.test.tsx`, `tests/packages/package-builder.test.tsx`

**Interfaces:**
- Consumes: Task 1 `track`, `trackCustom`.
- Produces:
  - `trackPackageBuilderStart(pageType: PackageType, article?: string)`; `trackPackageTourClick(pageType, rangeLow, article?)`; `trackPackageTourBooked(pageType, uid, article?)`; `trackPackageContactSubmit(pageType, rangeLow, article?)`; `trackPackageCallBooked(pageType, article?)`. When `article` is given, the pushed object also has `source: 'article', article`. When absent, the push is exactly as today (existing tests unchanged).
  - Meta side effects: `trackPackageBuilderStart` with `article` → `trackCustom('BuilderStart', { article, package_type })`. `trackPackageCallBooked` → `track('Lead', { content_category: pageType, ...(article ? { article } : {}) })` on every call booking (package page and article; this function is the single source of Meta `Lead`).
  - `TourOpenOptions` gains `article?: string` (source stays `'package'`, so the existing skip of `generate_lead`/`tour_booked` applies unchanged).
  - `PackageBuilder` / `PackageCheckout` / `PackageCall` props gain `article?: string`, passed to every tracking call and to `open({ ..., article })`.
  - `export function BuildSection({ page, article }: { page: PackagePage; article?: string })` exported from `components/packages/package-page.tsx`.

- [ ] **Step 1: Write failing tests**
  - tracking: `trackPackageBuilderStart('course', 'course-income')` pushes `{ event: 'package_builder_start', page_type: 'course', source: 'article', article: 'course-income' }` and calls `fbq('trackCustom', 'BuilderStart', { article: 'course-income', package_type: 'course' })`; `trackPackageCallBooked('course')` calls `fbq('track', 'Lead', { content_category: 'course' })`; with article it includes `article`.
  - tour modal: open with `{ source: 'package', pageType: 'course', packageSummary: 'x', article: 'course-income' }`, complete details + booking → `dataLayer` has `package_tour_booked` with `article: 'course-income'` and **no** `generate_lead` or `tour_booked` entries.
  - builder: render `<PackageBuilder page={coursePackage} article="course-income" onContinue={vi.fn()} />`, change a control → `dataLayer` entry has `source: 'article'`.
- [ ] **Step 2: Run `npx vitest run tests/packages tests/tour-modal-source.test.tsx`** — Expected: new tests FAIL, existing ones PASS.
- [ ] **Step 3: Implement** the signatures above; in `tour-modal.tsx` pass `options.article` into `trackPackageTourBooked`.
- [ ] **Step 4: Run `npx vitest run`** — Expected: all PASS.
- [ ] **Step 5: Commit** `feat(packages): tag builder, tour and call events with article origin`

---

### Task 3: Article content model, registry and read time

**Files:**
- Create: `lib/content/articles/types.ts`, `lib/content/articles/index.ts`, `lib/content/articles/course-income.ts` (structure + placeholder-free short copy for now; full copy in Task 7), `lib/articles/read-time.ts`
- Test: `tests/articles/content.test.ts`

**Interfaces:**
- Produces:

```ts
export type Source = { id: string; title: string; publisher: string; url: string; year: number }
export type Block =
  | { kind: 'p'; text: string }
  | { kind: 'list'; items: string[] }
  | { kind: 'quote'; text: string }            // anonymous paraphrase, no attribution
  | { kind: 'stat'; value: string; label: string; sourceId: string }
  | { kind: 'callout'; title: string; text: string }
export type ArticleSection = { id: string; heading: string; blocks: Block[] }
export type Article = {
  slug: string; packageType: PackageType; title: string; description: string
  kicker: string; headline: string; dek: string; heroImage: { src: string; alt: string }
  hook: string[]; promise: string[]; sections: ArticleSection[]
  voxaSection: { heading: string; blocks: Block[]; ctaLabel: string }
  sources: Source[]; faqs?: { question: string; answer: string }[]
}
export const ARTICLES: Record<string, Article>
export function getArticle(slug: string): Article | undefined   // own-property check like getPackagePage
export function readMinutes(article: Article): number           // ceil(words / 230), min 1, counts hook+promise+sections+voxaSection
```

Inline emphasis in `text` uses `**bold**` only (rendered in Task 5).

- [ ] **Step 1: Write failing tests** (run over every article in `ARTICLES`):
  - every `stat.sourceId` matches a `sources[].id`, and every source `url` starts with `https://`;
  - no value-section text (hook, promise, sections) matches `/voxa/i`;
  - section ids are unique and match `/^[a-z0-9-]+$/`;
  - `heroImage.src` starts with `/horizon/` or `/executive/` and does not match `/vega/i`;
  - `getArticle('course-income')?.packageType === 'course'`, `getArticle('toString') === undefined`;
  - `readMinutes` of a fixture with 460 words returns 2.
- [ ] **Step 2: Run `npx vitest run tests/articles`** — Expected: FAIL (modules missing).
- [ ] **Step 3: Implement** types, registry, `readMinutes`, and `course-income.ts` with the spec's section outline (headings final, 1–2 short paragraphs each, no stats yet).
- [ ] **Step 4: Run the tests** — Expected: PASS.
- [ ] **Step 5: Commit** `feat(articles): content model, registry and read time`

---

### Task 4: Article tracking

**Files:**
- Create: `lib/tracking/articles.ts`, `components/articles/scroll-progress.ts`, `components/articles/use-article-tracking.ts`
- Test: `tests/articles/tracking.test.ts`, `tests/articles/use-article-tracking.test.tsx`

**Interfaces:**
- Consumes: Task 1 `track`, `trackCustom`; `pushDataLayer`.
- Produces:
  - `trackArticleView(article: string, packageType: PackageType)` → push `{ event: 'article_view', article, package_type }` + `track('ViewContent', { content_name: article, content_category: packageType })`.
  - `trackArticleScroll(article: string, packageType: PackageType, percent: 25 | 50 | 75 | 100)` → push `{ event: 'article_scroll', article, percent }`; when `percent === 75` also push `{ event: 'article_deep_read', article, package_type }` and `trackCustom('ArticleDeepRead', { article })`.
  - `trackArticleSectionView(article: string, sectionId: string, sectionIndex: number)` → push `article_section_view` with `section_id`, `section_index`.
  - `trackArticleCtaClick(article: string)` → push `article_cta_click`.
  - `readProgress(rect: { top: number; height: number }, viewportHeight: number): number` → `(viewportHeight - top) / height` clamped to [0, 1]; 0 when `height <= 0`.
  - `newlyCrossed(progress: number, fired: Set<number>): (25 | 50 | 75 | 100)[]` → thresholds ≤ progress×100 not yet in `fired`, ascending.
  - `useArticleTracking(article: Article): { bodyRef: RefObject<HTMLDivElement> }` → fires view on mount; on scroll/resize (passive) and once on mount computes progress of `bodyRef` and fires newly crossed thresholds; fires a section view the first time an element `[data-section-id]` inside `bodyRef` has `getBoundingClientRect().top < window.innerHeight * 0.8`; removes listeners when all thresholds and sections have fired and on unmount.

- [ ] **Step 1: Write failing tests**
  - `readProgress({ top: 0, height: 1000 }, 800) === 0.8`; `readProgress({ top: 500, height: 0 }, 800) === 0`; clamps to 1.
  - `newlyCrossed(0.8, new Set([25]))` → `[50, 75]`; `newlyCrossed(1, new Set([25,50,75,100]))` → `[]`.
  - hook: render a test component using the hook; mock `getBoundingClientRect` on body and sections; simulate progress 0.3 → 0.9 (one jump) → 0.2 → 0.9; assert `dataLayer` events are exactly: `article_view`, `article_scroll` 25, `article_scroll` 50, `article_scroll` 75, `article_deep_read`, (sections as mocked), with no duplicates after scrolling back.
  - `fbq('trackCustom', 'ArticleDeepRead', …)` called exactly once.
- [ ] **Step 2: Run `npx vitest run tests/articles`** — Expected: FAIL.
- [ ] **Step 3: Implement** per the interfaces (scroll math, not IntersectionObserver, so jsdom tests are faithful).
- [ ] **Step 4: Run the tests** — Expected: PASS.
- [ ] **Step 5: Commit** `feat(articles): scroll, section and deep-read tracking`

---

### Task 5: Article page and route

**Files:**
- Create: `components/articles/article-blocks.tsx`, `components/articles/article-page.tsx`, `app/read/layout.tsx`, `app/read/[slug]/page.tsx`
- Modify: `app/robots.ts` (disallow `/ad-render/` — done here with the other crawl rules)
- Test: `tests/articles/article-page.test.tsx`, `tests/articles/route.test.ts`

**Interfaces:**
- Consumes: Task 2 `BuildSection`, Task 3 `Article`/`getArticle`/`readMinutes`, Task 4 `useArticleTracking`/`trackArticleCtaClick`, existing `FAQ`, `Footer`, `getPackagePage`.
- Produces: `ArticlePageView({ article }: { article: Article })`; route with `generateStaticParams` over `ARTICLES`, `dynamicParams = false`, `generateMetadata` returning `robots: { index: false, follow: true }`, canonical `/read/<slug>`, Open Graph (title, description, `heroImage`).

Layout (from the approved mockup): sticky nav as on other pages; hero with kicker (gold caps), Instrument Serif headline, dek, `"{readMinutes} min read · Voxa Journal"`; full-width hero photo (`next/image`); reading column `max-w-[680px]`; hook in larger type; "In this article" box; sections each wrapped in `<section data-section-id={id}>` with `h2`; stat blocks with superscript footnote number linking to `#source-<id>`; `voxaSection` with the CTA link (`href="#build"`, calls `trackArticleCtaClick`); sources list (`id="source-<id>"`, links `target="_blank" rel="noopener"`); then `<section id="build">` with `BuildSection page={getPackagePage(article.packageType)!} article={article.slug}`; FAQ when present; Footer. `bodyRef` wraps hero through sources (not the builder). Fonts: `app/read/layout.tsx` loads Instrument Serif via `next/font/google` and exposes `--font-instrument-serif`; also adds the `pb-28 lg:pb-0` wrapper used by `app/packages/layout.tsx` for the builder's mobile bar.

- [ ] **Step 1: Write failing tests**
  - renders headline, `"min read"`, every section heading, sources with `href` equal to the source url, and a builder control (e.g. the "Book a vision call" button);
  - the CTA link has `href="#build"`;
  - `generateMetadata({ params: { slug: 'course-income' } }).robots` equals `{ index: false, follow: true }`;
  - `sitemap()` contains no URL with `/read/`; `robots().rules` disallows `/ad-render/`;
  - route component calls `notFound()` for `slug: 'nope'` (mock `next/navigation`).
- [ ] **Step 2: Run `npx vitest run tests/articles`** — Expected: FAIL.
- [ ] **Step 3: Implement** components and route as above (Tailwind tokens from `DESIGN.md`).
- [ ] **Step 4: Run the tests** — Expected: PASS.
- [ ] **Step 5: Commit** `feat(articles): /read/[slug] article page with embedded builder`

---

### Task 6: Ad templates, render route and manifest

**Files:**
- Create: `lib/content/ads/types.ts`, `lib/content/ads/index.ts`, `lib/content/ads/course-income.ts` (2 placeholder-free sample ads, one per style B/C/D, enough for tests; full batch in Task 8), `lib/ads/render-guard.ts`, `lib/ads/manifest.ts`, `components/ads/ad-frame.tsx`, `components/ads/notebook-ad.tsx`, `components/ads/list-post-ad.tsx`, `components/ads/editorial-card-ad.tsx`, `app/ad-render/layout.tsx`, `app/ad-render/[article]/[adId]/page.tsx`, `app/ad-render/[article]/manifest/route.ts`
- Test: `tests/ads/manifest.test.ts`, `tests/ads/templates.test.tsx`, `tests/ads/render-guard.test.ts`

**Interfaces:**
- Produces:

```ts
export type AdSize = 'feed' | 'square'                       // 1080×1350, 1080×1080
export const AD_SIZES: Record<AdSize, { width: number; height: number }>
type AdBase = { id: string; niche: string; primaryText: string; headline: string; description?: string }
export type NotebookAd = AdBase & { style: 'B'; noteTitle: string; noteLines: { text: string; struck?: boolean }[]; noteFinal: string; caption: string; captionAccent: string; photo?: string }
export type ListPostAd = AdBase & { style: 'C'; title: string; items: string[]; more: string }
export type EditorialAd = AdBase & { style: 'D'; kicker: string; title: string; meta: string; photo: string }
export type Ad = NotebookAd | ListPostAd | EditorialAd
export const ADS: Record<string, Ad[]>                        // keyed by article slug
export function isAdRenderEnabled(env?: NodeJS.ProcessEnv): boolean   // true unless NODE_ENV === 'production'
export function adUrl(articleSlug: string, adId: string): string      // SITE_URL + /read/<slug> + UTMs (Global Constraints)
export type ManifestRow = { id: string; style: 'B'|'C'|'D'; niche: string; size: AdSize; file: string; renderPath: string; primaryText: string; headline: string; description: string; url: string }
export function buildManifest(articleSlug: string): ManifestRow[]     // one row per ad × size; file = `${id}_${size}.png`; renderPath = `/ad-render/${slug}/${id}?size=${size}`
export function manifestToCsv(rows: ManifestRow[]): string            // header row + RFC 4180 quoting (quotes doubled, fields with , " or newline quoted)
```

Templates: `<AdFrame size>` renders a `div[data-ad]` of exact pixel size (inline width/height) and passes a scale-aware layout; each template matches the approved mockup (https://claude.ai/artifact/DE5hVfvtxiA2h38bSUwX9j) scaled to 1080 px wide, with a square variant that tightens spacing. B renders the CSS notebook, or `photo` as background when present. D uses `next/image` for `photo`. The render page returns `notFound()` when `!isAdRenderEnabled()` or the ad id is unknown; same for the manifest route (returns JSON `{ rows, csv }`). `app/ad-render/layout.tsx` loads Caveat and Instrument Serif (`next/font/google`) and sets `robots: { index: false }`.

- [ ] **Step 1: Write failing tests**
  - `isAdRenderEnabled({ NODE_ENV: 'production' })` is false; `'development'` is true.
  - `adUrl('course-income', 'c-fitness')` equals `https://voxastudios.com/read/course-income?utm_source=meta&utm_medium=paid_social&utm_campaign=course-income&utm_content=c-fitness`.
  - `buildManifest('course-income').length === ADS['course-income'].length * 2`; every `id` unique in `ADS['course-income']`.
  - `manifestToCsv` quotes a field containing `"Hi, "you""` as `"Hi, ""you"""`.
  - each template renders `[data-ad]` with `style.width === '1080px'` and height 1350px (`feed`) / 1080px (`square`), and its headline text; no ad `photo` matches `/vega/i`.
- [ ] **Step 2: Run `npx vitest run tests/ads`** — Expected: FAIL.
- [ ] **Step 3: Implement** per the interfaces.
- [ ] **Step 4: Run the tests** — Expected: PASS.
- [ ] **Step 5: Commit** `feat(ads): B/C/D ad templates, dev-only render route and manifest`

---

### Task 7: Course article copy and sources

**Files:**
- Modify: `lib/content/articles/course-income.ts`
- Test: existing `tests/articles/content.test.ts` (must stay green)

This is a writing and research task; no new code.

- [ ] **Step 1: Research sources.** Find 3–6 current (2023 or later preferred), primary, linkable sources: online course / e-learning market size; creator or coach income from digital products; video quality and viewer trust or completion. Record each as a `Source` with title, publisher, year and URL. Open each URL to confirm the figure appears on the page; drop any that don't.
- [ ] **Step 2: Write the value sections** (about 1,100–1,400 words total, so `readMinutes` lands at 5–6), following the spec's outline: hook → promise → why courses work as revenue (stats) → course formats for coaches → choosing a topic and validating demand with your existing audience → outlining for outcomes (lesson structure, lesson length) → why courses stall before launch and how to avoid it (batching, a filming plan, home setup vs. studio, framed neutrally) → pricing and launch basics. Practical, specific, bookmark-worthy; plain confident voice; no em-dash asides; no Voxa mentions; anonymous examples only.
- [ ] **Step 3: Write `voxaSection`**: how a Voxa session works (teleprompter, slides captured, producer runs everything), edit levels (Clean / On-screen text / Full motion), already recorded at home → editing only, scope fits your course; `ctaLabel` "See what your course would cost". Reuse facts from `lib/content/packages/course.ts`; no new claims.
- [ ] **Step 4: Run `npx vitest run tests/articles`** — Expected: PASS (sources linked, no Voxa in value sections).
- [ ] **Step 5: Commit** `content(articles): course article copy with cited sources`

---

### Task 8: Export script and first course ad batch

**Files:**
- Create: `scripts/export-ads.mjs`
- Modify: `package.json` (`"ads:export": "node scripts/export-ads.mjs"`, devDependency `playwright`), `.gitignore` (`ads-out/`), `lib/content/ads/course-income.ts`

**Interfaces:**
- Consumes: Task 6 manifest route `GET /ad-render/<slug>/manifest` → `{ rows: ManifestRow[], csv: string }`; render path per row.
- Produces: `npm run ads:export -- <slug> [--base http://localhost:3000]` writes `ads-out/<slug>/<file>` for each row and `ads-out/<slug>/manifest.csv`.

- [ ] **Step 1: Install Playwright.** `npm i -D playwright`; check `npx playwright --version` against the cached `~/Library/Caches/ms-playwright/chromium-1255`. If the installed version wants a different Chromium, run `npx playwright install chromium`.
- [ ] **Step 2: Implement the script:** fetch the manifest from `--base` (default `http://localhost:3000`) and exit 1 with "Start `npm run dev` first" if unreachable; launch Chromium with viewport 1200×1500 and `deviceScaleFactor: 1`; block requests to `connect.facebook.net`, `facebook.com` and `googletagmanager.com` (keeps dev renders out of analytics); for each row open `base + renderPath`, wait for `document.fonts.ready` and network idle, screenshot `[data-ad]` to the file; write `manifest.csv`; print the count.
- [ ] **Step 3: Write the course batch** in `lib/content/ads/course-income.ts`: about 11 ads. B × 3 (general, fitness/wellness coaches, business coaches), C × 4 (general, fitness/nutrition, therapists/wellness, real estate trainers), D × 4 (same niches as C, using different Horizon/Executive photos). Each with `primaryText` (first line works alone, ≤ 125 chars before "more"), `headline` (≤ 40 chars), optional `description`. Follow the voxa-social-content copy checklist (≤ 7 words per on-screen line where possible, plain voice, no claims we can't back, scope flexible).
- [ ] **Step 4: Verify.** `npm run dev` (background), then `npm run ads:export -- course-income`. Expected: "Exported 22 ads" and 22 PNGs at 1080×1350 / 1080×1080 (`sips -g pixelWidth -g pixelHeight` on two files). Open 3 PNGs and check text is crisp, fonts are Caveat/Instrument Serif/DM Sans (not fallbacks), nothing clipped.
- [ ] **Step 5: Run `npx vitest run tests/ads`** — Expected: PASS (unique ids, sizes).
- [ ] **Step 6: Commit** `feat(ads): Playwright exporter and first course ad batch`

---

### Task 9: Meta setup doc and full verification

**Files:**
- Create: `docs/meta-pixel-setup.md`

- [ ] **Step 1: Write the doc** for Niko, plain language: (1) In GTM-NZZ4TJW5, check there is no Meta/Facebook pixel tag (if there is, pause it, or PageView double-counts). (2) Events Manager → pixel `1593674719424943` → Test events: open the article on a preview, scroll to the end, start the builder; expect PageView, ViewContent, ArticleDeepRead, BuilderStart. (3) Create custom conversion "Article deep read" from the `ArticleDeepRead` custom event. (4) Create audience "Course article deep readers, 30 days" = ArticleDeepRead (article = course-income) excluding Lead. (5) Ads link: use the `url` column from `ads-out/<slug>/manifest.csv`. (6) Note: Conversions API is a later step; optimize on ArticleDeepRead only after ~50 per week.
- [ ] **Step 2: Run `npx vitest run`** — Expected: all tests PASS (baseline 251 plus new).
- [ ] **Step 3: Run `npx tsc --noEmit`** — Expected: no errors.
- [ ] **Step 4: Run `npm run build`** — Expected: success; output lists `/read/course-income` as static; `/ad-render` routes present but 404 in prod (`npm start` then `curl -s -o /dev/null -w "%{http_code}" localhost:3000/ad-render/course-income/manifest` → `404`).
- [ ] **Step 5: Browser check** with `npm run dev` at 375×812 and desktop: `/read/course-income` reads well, hero photo loads, stat footnotes link to sources, CTA scrolls to builder, builder → contact → call step renders; console shows `[dataLayer] article_view`, `article_scroll` 25/50/75/100, `article_deep_read`, section views, `package_builder_start` with `source: 'article'`. Do not submit real bookings.
- [ ] **Step 6: Commit** `docs: Meta pixel setup for the advertorial funnel`
