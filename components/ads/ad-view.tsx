import type { Ad, AdSize } from '@/lib/content/ads/types'
import { EditorialCardAdView } from './editorial-card-ad'
import { ListPostAdView } from './list-post-ad'
import { NotebookAdView } from './notebook-ad'

export function AdView({ ad, size }: { ad: Ad; size: AdSize }) {
  switch (ad.style) {
    case 'B':
      return <NotebookAdView ad={ad} size={size} />
    case 'C':
      return <ListPostAdView ad={ad} size={size} />
    case 'D':
      return <EditorialCardAdView ad={ad} size={size} />
  }
}
