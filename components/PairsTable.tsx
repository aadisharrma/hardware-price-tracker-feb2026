'use client'

import { TierPair } from '@/lib/data'

const fmt = (v: number | null) => v !== null ? `$${v.toLocaleString()}` : '—'
const fmtPct = (v: number | null) => {
  if (v === null) return <span className="text-gray-600">N/R</span>
  return <span className={v > 0 ? 'text-red-400 font-semibold' : v < 0 ? 'text-green-400 font-semibold' : 'text-gray-300'}>
    {v > 0 ? '+' : ''}{v.toFixed(1)}%
  </span>
}

export default function PairsTable({ pairs }: { pairs: TierPair[] }) {
  return (
    <table className="data-table">
      <thead>
        <tr>
          <th>Tier</th>
          <th>RTX 40 SKU</th>
          <th>RTX 50 SKU</th>
          <th>40 MSRP</th>
          <th>50 MSRP</th>
          <th>MSRP Δ $</th>
          <th>MSRP Δ %</th>
          <th>40 Street</th>
          <th>50 Street</th>
          <th>Street Δ $</th>
          <th>Street Δ %</th>
          <th>40 Premium</th>
          <th>50 Premium</th>
        </tr>
      </thead>
      <tbody>
        {pairs.map((p, i) => (
          <tr key={i}>
            <td className="font-semibold text-white">{p.tierLabel}</td>
            <td className="text-[#76b900]">{p.sku40}</td>
            <td className="text-[#00a9e0]">{p.sku50}</td>
            <td className="font-mono">{fmt(p.msrp40)}</td>
            <td className="font-mono">{fmt(p.msrp50)}</td>
            <td className={`font-mono ${p.msrpDelta > 0 ? 'text-red-400' : 'text-green-400'}`}>
              {p.msrpDelta > 0 ? '+' : ''}{fmt(p.msrpDelta)}
            </td>
            <td>{fmtPct(p.msrpChangePct)}</td>
            <td className="font-mono text-gray-300">{fmt(p.street40)}</td>
            <td className="font-mono text-white font-semibold">{fmt(p.street50)}</td>
            <td className={`font-mono ${(p.streetDelta ?? 0) > 0 ? 'text-red-400' : 'text-green-400'}`}>
              {p.streetDelta !== null ? `${p.streetDelta > 0 ? '+' : ''}${fmt(p.streetDelta)}` : '—'}
            </td>
            <td>{fmtPct(p.streetChangePct)}</td>
            <td>{fmtPct(p.premium40)}</td>
            <td>{fmtPct(p.premium50)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
