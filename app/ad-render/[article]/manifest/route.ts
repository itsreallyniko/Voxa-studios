import { NextResponse } from 'next/server'
import { buildManifest, manifestToCsv } from '@/lib/ads/manifest'
import { isAdRenderEnabled } from '@/lib/ads/render-guard'

export const dynamic = 'force-dynamic'

export function GET(_req: Request, { params }: { params: { article: string } }) {
  if (!isAdRenderEnabled()) return new NextResponse('Not found', { status: 404 })
  const rows = buildManifest(params.article)
  if (rows.length === 0) return new NextResponse('Not found', { status: 404 })
  return NextResponse.json({ rows, csv: manifestToCsv(rows) })
}
