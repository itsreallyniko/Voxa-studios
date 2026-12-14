import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArticlePageView } from '@/components/articles/article-page'
import { ARTICLES, getArticle } from '@/lib/content/articles'
import { SITE_URL } from '@/lib/seo/site'

type Props = { params: { slug: string } }

export const dynamicParams = false

export function generateStaticParams() {
  return Object.keys(ARTICLES).map((slug) => ({ slug }))
}

// Articles are landing pages for ad traffic, so they stay out of search.
export function generateMetadata({ params }: Props): Metadata {
  const article = getArticle(params.slug)
  if (!article) return {}
  const path = `/read/${article.slug}`
  return {
    title: article.title,
    description: article.description,
    robots: { index: false, follow: true },
    alternates: { canonical: path },
    openGraph: {
      type: 'article',
      url: `${SITE_URL}${path}`,
      siteName: 'Voxa Studios',
      title: article.title,
      description: article.description,
      images: [{ url: encodeURI(article.heroImage.src), alt: article.heroImage.alt }],
    },
  }
}

export default function ArticleRoute({ params }: Props) {
  const article = getArticle(params.slug)
  if (!article) notFound()
  return <ArticlePageView article={article} />
}
