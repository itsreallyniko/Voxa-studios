# Meta advertorial funnel — design

Date: 2026-11-26 · Branch: `claude/meta-advertorial-funnel-3988ad` (cut from `feature/package-builder`, PR #2)

## Intent and why

Voxa's best buyers (coaches, experts, business owners) often haven't yet decided that a course, VSL, demo
or podcast is worth making. They don't search Google for "course video production Tampa", so Google Ads
never reaches them. This funnel reaches them on Meta with cheap static ads that look like content, sends the
click to an article that **teaches the opportunity** (how a course adds a revenue stream, how a podcast
generates leads), and lets Voxa appear as the easy way to act on it. The package builder and the free Cal
vision call sit at the bottom of the article.

Niko wants a repeatable **system**, not one ad: four articles (one per buyer who already books Voxa), and an
ad maker that produces many on-brand static ads per article in a few styles, with niche copy variations.

Funnel:

```
Meta static ad (style B/C/D) → /read/<article> → package builder (on the article) → Cal vision call
                                     │
                                     └─ reached 75%, didn't build → retargeting audience (later phase)
```

## Decisions made with Niko

- **Buyers / articles (four, in this order):** e-course creators (first), coaches with an offer (VSL),
  product demos, podcasters. This build ships the system plus the **course article only**; the others are
  later copy-only additions.
- **Article angle:** value first. Each article teaches how the format increases revenue or leads (course =
  second income stream; VSL = sells while you sleep; demo = shorter sales cycle; podcast = guests are
  prospects, episodes are sales content, plus monetization). Voxa appears as the way to act on it.
- **Urgency comes from the framing** (income left on the table each month), never from timers, limited
  spots or fake deadlines.
- **The article is its own page**, separate from `/packages/<slug>`. The builder sits **on the article**
  (no hop to the package page). Podcast article (later) ends in the studio tour booking instead, since
  podcasts have no package builder.
- **Ad styles:** Niko picked **B (prop moment), C (list post), D (editorial card)** from the round-1 mockups
  (https://claude.ai/artifact/DE5hVfvtxiA2h38bSUwX9j). A (real studio photo + headline) is reserved for
  retargeting later. Palette: Voxa obsidian `#0D0D0D`, ivory `#F5F0E8`, heritage gold `#C9A96E` accent;
  DM Sans; Caveat for handwriting; Instrument Serif for the editorial headline.
- **No text baked into images.** Text is always set in real fonts by code. Photos are real (Voxa set photos,
  or props Niko shoots). AI-generated imagery is at most a fallback for objects, never people.
- **Tracking:** section reached + 25/50/75/100% scroll so Niko can see exactly where readers drop off and
  rewrite that section; 75% is the "deep read" signal for Meta.
- **Approach for the ad maker:** option 1 below.

## Goals

1. A reusable article page system (`/read/[slug]`) driven by content files.
2. The course article, written and live on the branch, with cited sources for every statistic.
3. An ad maker in the repo: B/C/D templates rendering at 1080×1350 and 1080×1080 from a copy file, exported
   to PNG with one command, with a manifest of the ad copy and UTM links for Meta Ads Manager.
4. A first batch of course ads (3 styles × a few niche variations).
5. Data-layer and Meta pixel events for the article (extending the pixel already in code), plus a short
   Meta-side setup doc for Niko.

## Non-goals

- VSL, demo and podcast articles (later, copy-only).
- Retargeting ads and the style-A creative (later phase, once a 75% audience exists).
- Meta Conversions API (server-side) — later, once the pixel shows data.
- Any change to Niko's live GTM container or Meta account. Meta-side setup (custom conversions, audiences) is a doc for Niko.
- Self-optimizing articles (Becker's "AI rewrites the article"). Niko reviews drop-off data and we rewrite.

## Anti-goals (would be failure even if it works)

- Clickbait "breaking news" creative or invented claims, client counts or results. Meta financial-claim
  rules are strict too: no "make $X" promises.
- Anything that reads as a locked menu or fixed quantity (copy signals scope is custom).
- Naming a client without Niko's approval; using Vega footage anywhere.
- Article or ad events that fire `generate_lead` or studio `tour_booked` (they feed Google Ads bidding).
- Articles showing up in Google search as thin duplicate content of the service pages.

## Constraints

- Next.js 14 app router, TypeScript, Tailwind, Vitest. Tokens in `DESIGN.md` / Tailwind config.
- Vercel Preview uses LIVE Stripe keys: no payment tests on previews (the builder no longer takes deposits,
  but keep the rule).
- Tracking IDs: GTM-NZZ4TJW5, GA4 G-MCKPYERLBD, Google Ads AW-18527368879.
- **Update 2026-12-14 (synced with main):** PR #2 and PR #3 are merged and the package pages are live. Since
  this spec was written, main reframed the builder as an **instant estimate** ("Get an instant estimate",
  `ESTIMATE_INTRO`), replaced the package-page advertorial story with a short `PackageHero` (so
  `use-deep-read`/`package_deep_read` no longer exist), added edit-level preview videos (`EditLevelViewer`),
  added a **YouTube** package page (`PackageType` now includes `'youtube'`), and added booking-wizard step
  tracking. Niko wants low, non-intimidating builder defaults. The article's end section uses the same
  "instant estimate" framing and may embed `EditLevelViewer`; a YouTube article becomes possible later.
- Disk now has ample space (~99 GB); Playwright's Chromium is already in `~/Library/Caches/ms-playwright`.

## Approaches considered (ad maker)

1. **Templates in the website repo (chosen).** B/C/D are React templates rendered by a dev-only route;
   a script screenshots every ad × size into PNGs plus a manifest. A new niche is a few lines of copy; ad and
   article copy live side by side. Trade-off: layout changes go through code.
2. **Staged process in the `voxa-social-content` skill.** More per-ad creative variety, but slow and
   inconsistent across 20+ variants.
3. **Canva/Figma templates Niko edits.** Full hands-on control, but every variant is manual, which defeats the
   micro-targeting volume the funnel relies on.

Niko picked 1. The article page has one sensible approach (a new content-driven route reusing the existing
builder), so no alternatives were weighed there.

## Design

### 1. Article pages — `/read/[slug]`

- **Route:** `app/read/[slug]/page.tsx`, static params from `lib/content/articles/index.ts`. First slug:
  `course-income` (builder's call on final wording; keep it short and readable in a URL).
- **Indexing:** `robots: { index: false, follow: true }` metadata, excluded from `sitemap.ts`. These pages are
  for ad traffic. Open Graph tags still set (Meta reads them for link previews).
- **Content model** (`lib/content/articles/types.ts`), roughly:
  - `slug`, `packageType` (`'course' | 'vsl' | 'demo'`, or a podcast/tour variant later), `title`,
    `description`, `kicker` (e.g. "Tampa · Business"), `headline`, `dek`, `readMinutes`, `heroImage`.
  - `hook`: the above-the-fold block (problem + good news) in 2–3 short paragraphs.
  - `promise`: "In this article: …" two or three bullets of what the reader will learn.
  - `sections[]`: `{ id, heading, body: Block[] }` where `Block` is paragraph | bullet list | pull quote |
    stat (number + label + source) | callout. Headings must tell the story on their own (readers skim
    headlines). Value sections contain **no Voxa mentions or offer links**.
  - `voxaSection`: the single Voxa section at the end (heading + body + a "see what yours would cost" link
    that scrolls to the builder). This is the only place Voxa is pitched.
  - `sources[]`: numbered citations rendered as footnotes; every stat block references one.
  - `cta`: heading + short lead-in above the builder.
  - `faqs` (optional, reuse `FAQ`).
- **Layout** (`components/articles/`): editorial reading column (~65ch) on obsidian, ivory body text, gold
  kicker; hero with kicker, headline, dek, "N min read · Voxa Journal"; sections; then the builder section
  reusing `PackageBuilder` + the existing call step for `packageType`, then FAQ and footer. Mobile-first: most
  readers arrive from Instagram/Facebook in-app browsers.
- **Builder reuse:** the tour modal only skips `generate_lead`/`tour_booked` when `source === 'package'`, so
  a new article source must be added to that skip list too (tested). The builder currently reports `source: 'package'` and `pageType: page.slug` to the tour
  modal and tracking. Add an origin so article traffic is distinguishable (e.g. `source: 'article'` plus
  `article: <slug>`), without changing package-page behaviour. The builder needs a `PackagePage` today; the
  builder decides whether to pass the existing package page content for `packageType` (simplest) or narrow
  the prop.
- **Content principle (Niko, 2026-12-02):** the article must give real, useful value on the topic, the kind
  of piece a coach would bookmark even if they never hire Voxa. **No hard selling; Voxa appears in only one
  section, at the end.** The mockup layout (https://claude.ai/artifact/EYNqru3sFXxRaxzbpAfc4G) is approved;
  its mid-article offer links are dropped.
- **Course article content:** written in the build. Value sections (substantive, practical, cited): hook
  (income capped by your calendar; good news: what you already teach can sell while you don't) → what you'll
  learn → why courses work as a revenue stream (cited market/creator data) → course formats that suit
  coaches (signature, mini course into coaching, client onboarding) → choosing a topic and validating demand
  with the audience you already have → outlining for outcomes (lesson structure, length) → why courses stall
  before launch (filming, finishing) and how to avoid it (batching, a filming plan, gear vs. studio) →
  pricing and launch basics. Then the one Voxa section (how a studio session works, editing levels, already
  recorded? we edit it) → builder → vision call. Niko reviews the draft copy before launch. Anonymous
  examples only (Vanessa named only if Niko approves later).
- **Sources:** research current, citable sources (market size, creator income surveys, completion/learning
  data). No figure without a link. Prefer primary sources (survey publishers, reports) over listicles.

### 2. Article tracking

New data-layer events (own names; never `generate_lead`/`tour_booked`), in `lib/tracking/articles.ts`:

| Event | When | Params |
|---|---|---|
| `article_view` | article mounts | `article`, `package_type` |
| `article_scroll` | first pass of 25/50/75/100% of the article body | `article`, `percent` |
| `article_deep_read` | 75% (fires once, alongside `article_scroll` 75) | `article`, `package_type` |
| `article_section_view` | each section heading first enters the viewport | `article`, `section_id`, `section_index` |
| `article_cta_click` | the Voxa section's link to the builder clicked | `article` |

Builder and call events reuse the existing `package_*` events, with the article origin added as a param
(`source: 'article'`, `article: <slug>`). "Article body" for scroll % means the article content element
(hero through last section), not the whole page including builder and footer, so 100% means "finished the
article". UTM parameters from the ad arrive on the URL and are picked up by GA4 automatically.

### 3. Meta pixel (in code, not GTM)

**Finding (2026-11-26):** the Meta pixel is already live in code. `components/meta-pixel.tsx` (loaded in
`app/layout.tsx`) inits the pixel and fires `PageView` when `NEXT_PUBLIC_META_PIXEL_ID` is set, and production
voxastudios.com is serving pixel `1593674719424943` (Niko ran Meta ads before Google). `lib/meta-pixel.ts`
`track()` is already used (e.g. `Schedule` on tour bookings). **Decision (Niko):** extend the code pixel; no
GTM changes. No consent banner exists and the audience is US/Tampa, so no consent gating (same as GA4).

- Extend `lib/meta-pixel.ts` with `trackCustom()` (`fbq('trackCustom', …)`) and add `ViewContent` to the
  standard-event union.
- Article mount → `ViewContent` (`content_name` = article slug, `content_category` = package type).
- 75% of article body → custom `ArticleDeepRead` (`article`).
- Builder first interaction from an article → custom `BuilderStart` (`article`, `package_type`).
- Vision call booked from an article → `Lead` (`article`, `package_type`). Meta's `Lead` is unrelated to
  Google's `generate_lead`. Package-page call bookings may also send `Lead` (builder's call; keep one source
  per event).
- Every Meta call sits next to its data-layer push, in one tracking module, so the two can't drift.
- Short doc `docs/meta-pixel-setup.md` for Niko: confirm GTM-NZZ4TJW5 has **no** Meta pixel tag (else
  PageView double-counts); verify events in Events Manager → Test events; create the custom conversion
  `ArticleDeepRead` and the retargeting audience "ArticleDeepRead, last 30 days, excluding Lead".
- Conversions API: later step.

### 4. Ad maker

- **Copy file per article:** `lib/content/ads/<article>.ts` — a list of ads, each `{ id, style: 'B'|'C'|'D',
  niche, ...style fields, primaryText, headline (Meta headline below image), description? }`. Niche
  variations are separate entries (e.g. general, fitness coaches, therapists/wellness, real estate
  educators, business coaches).
- **Templates:** `components/ads/` — `NotebookAd` (B), `ListPostAd` (C), `EditorialCardAd` (D), matching the
  approved round-1 mockups, scaled to a fixed 1080-px-wide canvas, in 4:5 (1080×1350) and 1:1 (1080×1080)
  layouts. B uses a CSS-rendered notebook until Niko shoots real prop photos; the template accepts an
  optional background photo so the real shot can replace it. D uses real Voxa set photos (Horizon/Executive
  sets; never Vega).
- **Render route:** dev-only page (e.g. `app/ad-render/[article]/[adId]/page.tsx`) that renders one ad at
  its exact pixel size with no site chrome. Must return 404 in production builds (and be excluded from robots
  and sitemap). Extra fonts (Caveat, Instrument Serif) load only for this route and the article where used.
- **Export:** `npm run ads:export -- <article>` uses Playwright (devDependency; Chromium already cached) to
  screenshot each ad × size into `ads-out/<article>/<adId>_<size>.png` (git-ignored) and writes
  `ads-out/<article>/manifest.csv` with id, style, niche, size, primary text, headline and the destination
  URL with UTMs (`utm_source=meta&utm_medium=paid_social&utm_campaign=<article>&utm_content=<adId>`).
- **First batch:** course article, 3 styles × ~3–4 niches (≈10–12 ads, two sizes each). Copy follows the
  `voxa-social-content` copy checklist (short lines, plain voice, flexibility, no unbackable claims).

## Left to the builder

- Exact slug wording, file and component names, and how to narrow the builder's props.
- Scroll/section observation technique (IntersectionObserver vs scroll math), as long as each event fires
  once per page view and is unit-tested.
- How the dev-only render route is guarded (env check, `notFound()`), as long as production returns 404.
- Article visual details within the Voxa design tokens; check at 375px and desktop.
- Which Voxa photos go in D ads and the article hero (real set photos only; `public/horizon` and
  `public/executive` already hold set photos).
- Base URL for manifest links: `SITE_URL` from `lib/seo/site.ts`.

## Done looks like

Approved spec and plan; article system + course article + ad templates + exporter built; tests green, `tsc`
clean, `npm run build` passes; article checked in the browser at mobile and desktop widths; first ad batch
exported and shown to Niko; Meta pixel events wired and the Meta-side setup doc written; committed on this branch. PR only when Niko asks
(target `feature/package-builder`, or `main` if PR #2 has merged).
