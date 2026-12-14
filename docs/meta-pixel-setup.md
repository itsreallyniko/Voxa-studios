# Meta pixel setup for the article funnel

The funnel: Meta ad → article at `/read/<slug>` → instant estimate → vision call.
The pixel lives in the site code (`components/meta-pixel.tsx`), not in Google Tag Manager.
You click every step below yourself; nothing here changes your accounts automatically.

Pixel: **1593674719424943**

## What the site sends

| Event | Type | When | Extra data |
|---|---|---|---|
| `PageView` | standard | every page load | |
| `ViewContent` | standard | article opens | `content_name` = article slug, `content_category` = package type |
| `ArticleDeepRead` | custom | reader reaches 75% of the article | `article` = slug |
| `BuilderStart` | custom | first change in the estimate builder on an article | `article`, `package_type` |
| `Lead` | standard | a vision call is booked from the builder. Studio tour forms on the main site send their own Lead; opening the tour form from an article does not. | `content_category`, `article` |

## 1. Check GTM for a second pixel

1. Open Google Tag Manager, container **GTM-NZZ4TJW5**.
2. Go to **Tags** and look for any tag named Meta, Facebook or "fbq", or a Custom HTML tag containing `fbq(`.
3. If you find one, **pause it** and publish. Otherwise every page view counts twice.

## 2. Make sure the pixel ID is set in Vercel

1. Vercel → project → **Settings → Environment Variables**.
2. `NEXT_PUBLIC_META_PIXEL_ID` = `1593674719424943` for **Production** and **Preview**.
3. If you add or change it, redeploy. The site reads it at build time.

## 3. Test events

1. Meta **Events Manager** → the pixel above → **Test events**.
2. Enter the article URL (live site once merged, or the Vercel preview while you're signed in to Vercel) and open it.
3. Scroll slowly to the end of the article, then change one option in the estimate builder.
4. You should see, in order: `PageView`, `ViewContent`, `ArticleDeepRead`, `BuilderStart`.
5. **Don't book a call or pay on a preview.** Previews use the live Stripe keys.

## 4. Custom conversion: "Article deep read"

1. Events Manager → **Custom conversions → Create**.
2. Source: the pixel. Event: **ArticleDeepRead**.
3. Name it **Article deep read**. No rules needed.

## 5. Retargeting audience

1. Ads Manager → **Audiences → Create audience → Custom audience → Website**.
2. Include: people who triggered **ArticleDeepRead** where `article` equals `course-income`, in the last **30 days**.
3. Exclude: people who triggered **Lead** in the last 30 days.
4. Name it **Course article deep readers, 30 days**.
   The audience needs about 100 people before Meta will serve ads to it.

## 6. Ad links

Export the ads with `npm run ads:export -- course-income`.
Use the `url` column in `ads-out/course-income/manifest.csv` as each ad's website URL. The URL already carries the UTM tags
(`utm_source=meta&utm_medium=paid_social&utm_campaign=course-income&utm_content=<ad id>`).
Paste the `primaryText`, `headline` and `description` columns into the matching Meta fields.

## Later

- **Conversions API** (server-side events) is a later step. The browser pixel is enough to start.
- Optimize a campaign on **ArticleDeepRead** only once it gets about 50 a week. Until then, use reach/awareness or landing page views.
