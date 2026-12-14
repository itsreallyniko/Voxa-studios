import type { Article } from './types'
import { courseIncomeArticle } from './course-income'

export type { Article, ArticleSection, Block, Source } from './types'

export const ARTICLES: Record<string, Article> = {
  [courseIncomeArticle.slug]: courseIncomeArticle,
}

export function getArticle(slug: string): Article | undefined {
  return Object.prototype.hasOwnProperty.call(ARTICLES, slug) ? ARTICLES[slug] : undefined
}
