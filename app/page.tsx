// app/page.tsx
import { getGpuPrices, getRamPrices, getPriceMeta } from '@/lib/store'
import { buildTierPairs, getStreetPrice, getPremiumPct, getRamStreetPrice, TIER_ORDER, TIER_LABELS } from '@/lib/data'
import Dashboard from '@/components/Dashboard'

// Revalidate every 6 hours
export const revalidate = 21600

export default async function Home() {
  const [gpuData, ramData, meta] = await Promise.all([
    getGpuPrices(),
    getRamPrices(),
    getPriceMeta(),
  ])

  // Build derived data server-side
  const pairs = buildTierPairs()

  // KPIs
  const releasedPairs = pairs.filter(p => p.street50 !== null)
  const avgMsrpChange = +(pairs.reduce((s, p) => s + p.msrpChangePct, 0) / pairs.length).toFixed(1)
  const avgStreetChange = releasedPairs.length
    ? +(releasedPairs.reduce((s, p) => s + (p.streetChangePct ?? 0), 0) / releasedPairs.length).toFixed(1)
    : null

  const biggestIncrease = [...pairs].sort((a, b) => b.msrpChangePct - a.msrpChangePct)[0]
  const biggestDecrease = [...pairs].sort((a, b) => a.msrpChangePct - b.msrpChangePct)[0]

  const allPremiums = gpuData
    .map(g => ({ sku: g.sku, premium: getPremiumPct(g) }))
    .filter(x => x.premium !== null) as { sku: string; premium: number }[]
  const highestPremium = allPremiums.sort((a, b) => b.premium - a.premium)[0]

  const s50released = gpuData.filter(g =>
    g.series === 'RTX 50' && getStreetPrice(g) !== null
  )
  const s50aboveMsrp = s50released.filter(g => (getPremiumPct(g) ?? 0) > 0)

  const gpuTableRows = gpuData.map(g => ({
    sku: g.sku,
    series: g.series,
    tier: TIER_LABELS[g.tier] ?? g.tier,
    msrp: g.msrp,
    street: getStreetPrice(g),
    premium: getPremiumPct(g),
    availability: g.retailers.find(r => r.seller === 'Best Buy')?.stock ?? 'unknown',
    retailers: g.retailers,
    notes: g.notes,
    msrpSource: g.msrpSource,
  }))

  const ramTableRows = ramData.map(r => {
    const street = getRamStreetPrice(r)
    return {
      kit: r.kit,
      variant: r.variant,
      speedMhz: r.speedMhz,
      cl: r.cl,
      capacityGb: r.capacityGb,
      modules: r.modules,
      street,
      ppgb: street ? +(street / r.capacityGb).toFixed(2) : null,
      retailers: r.retailers,
      notes: r.notes,
    }
  })

  const kpis = {
    avgMsrpChange,
    avgStreetChange,
    biggestIncrease: biggestIncrease
      ? { sku: biggestIncrease.sku50, pct: biggestIncrease.msrpChangePct }
      : null,
    biggestDecrease: biggestDecrease
      ? { sku: biggestDecrease.sku50, pct: biggestDecrease.msrpChangePct }
      : null,
    highestPremium: highestPremium ?? null,
    s50AboveMsrp: `${s50aboveMsrp.length} / ${s50released.length}`,
  }

  return (
    <Dashboard
      pairs={pairs}
      gpuTableRows={gpuTableRows}
      ramTableRows={ramTableRows}
      kpis={kpis}
      meta={meta}
      lastUpdated={meta.lastUpdated}
    />
  )
}
