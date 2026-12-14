import { notFound } from 'next/navigation'
import { AdView } from '@/components/ads/ad-view'
import { isAdRenderEnabled } from '@/lib/ads/render-guard'
import { ADS } from '@/lib/content/ads'
import { AD_SIZES, type AdSize } from '@/lib/content/ads/types'

export const dynamic = 'force-dynamic'

type Props = { params: { article: string; adId: string }; searchParams: { size?: string } }

export default function AdRenderPage({ params, searchParams }: Props) {
  if (!isAdRenderEnabled()) notFound()
  const ad = (Object.prototype.hasOwnProperty.call(ADS, params.article) ? ADS[params.article] : []).find(
    (a) => a.id === params.adId
  )
  if (!ad) notFound()
  const size: AdSize = searchParams.size && searchParams.size in AD_SIZES ? (searchParams.size as AdSize) : 'feed'
  return <AdView ad={ad} size={size} />
}
