'use client'

interface Props {
  kpis: {
    avgMsrpChange: number
    avgStreetChange: number | null
    biggestIncrease: { sku: string; pct: number } | null
    biggestDecrease: { sku: string; pct: number } | null
    highestPremium: { sku: string; premium: number } | null
    s50AboveMsrp: string
  }
}

function sign(v: number) { return v > 0 ? `+${v}` : `${v}` }

export default function KpiGrid({ kpis }: Props) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
      <KpiCard
        label="Avg MSRP Change"
        sublabel="RTX 40 → 50, all tiers"
        value={`${sign(kpis.avgMsrpChange)}%`}
        color={kpis.avgMsrpChange > 0 ? 'red' : 'green'}
      />
      <KpiCard
        label="Avg Street Change"
        sublabel="Released 50-series only"
        value={kpis.avgStreetChange !== null ? `${sign(kpis.avgStreetChange)}%` : 'N/A'}
        color={(kpis.avgStreetChange ?? 0) > 0 ? 'red' : 'green'}
      />
      <KpiCard
        label="Biggest MSRP ↑"
        sublabel="vs same-tier 40-series"
        value={kpis.biggestIncrease ? kpis.biggestIncrease.sku : '—'}
        subvalue={kpis.biggestIncrease ? `${sign(kpis.biggestIncrease.pct)}%` : undefined}
        color="red"
      />
      <KpiCard
        label="Biggest MSRP ↓"
        sublabel="vs same-tier 40-series"
        value={kpis.biggestDecrease ? kpis.biggestDecrease.sku : '—'}
        subvalue={kpis.biggestDecrease ? `${sign(kpis.biggestDecrease.pct)}%` : undefined}
        color="green"
      />
      <KpiCard
        label="Highest Premium"
        sublabel="Most above MSRP"
        value={kpis.highestPremium ? kpis.highestPremium.sku : '—'}
        subvalue={kpis.highestPremium ? `+${kpis.highestPremium.premium}%` : undefined}
        color="amber"
      />
      <KpiCard
        label="50-Series Above MSRP"
        sublabel="Released SKUs only"
        value={kpis.s50AboveMsrp}
        color="amber"
      />
    </div>
  )
}

function KpiCard({
  label, sublabel, value, subvalue, color
}: {
  label: string
  sublabel: string
  value: string
  subvalue?: string
  color: 'red' | 'green' | 'amber' | 'blue'
}) {
  const colorMap = {
    red:   'text-red-400',
    green: 'text-green-400',
    amber: 'text-amber-400',
    blue:  'text-[#00a9e0]',
  }
  return (
    <div className="bg-[#1a1d27] border border-[#2a2d3e] rounded-xl p-4">
      <p className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1">{label}</p>
      <p className={`text-lg font-bold leading-tight ${colorMap[color]}`}>{value}</p>
      {subvalue && <p className={`text-sm font-semibold ${colorMap[color]} mt-0.5`}>{subvalue}</p>}
      <p className="text-[10px] text-gray-600 mt-1">{sublabel}</p>
    </div>
  )
}
