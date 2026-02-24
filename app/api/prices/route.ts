// app/api/prices/route.ts
import { NextResponse } from 'next/server'
import { getGpuPrices, getRamPrices, getPriceMeta } from '@/lib/store'
import { buildTierPairs, getStreetPrice, getPremiumPct } from '@/lib/data'

export const dynamic = 'force-dynamic'

export async function GET() {
  const [gpuData, ramData, meta] = await Promise.all([
    getGpuPrices(),
    getRamPrices(),
    getPriceMeta(),
  ])

  const pairs = buildTierPairs()

  return NextResponse.json({
    meta,
    pairs,
    gpus: gpuData.map(g => ({
      ...g,
      streetPrice: getStreetPrice(g),
      premiumPct: getPremiumPct(g),
    })),
    ram: ramData,
  }, {
    headers: {
      'Cache-Control': 's-maxage=3600, stale-while-revalidate=7200',
    }
  })
}
