'use client'

const stockBadge = (s: string) => {
  if (s === 'in_stock')    return <span className="badge badge-green">In Stock</span>
  if (s === 'limited')     return <span className="badge badge-yellow">Limited</span>
  if (s === 'out_of_stock') return <span className="badge badge-red">Out of Stock</span>
  if (s === 'not_released') return <span className="badge badge-gray">Not Released</span>
  return <span className="badge badge-gray">{s}</span>
}

const fmt = (v: number | null) => v !== null ? `$${v.toLocaleString()}` : '—'
const fmtPct = (v: number | null) => {
  if (v === null) return '—'
  return <span className={v > 5 ? 'text-red-400' : v < 0 ? 'text-green-400' : 'text-gray-300'}>
    {v > 0 ? '+' : ''}{v.toFixed(1)}%
  </span>
}

export default function GpuTable({ rows }: { rows: any[] }) {
  return (
    <table className="data-table">
      <thead>
        <tr>
          <th>SKU</th>
          <th>Series</th>
          <th>Tier</th>
          <th>MSRP</th>
          <th>Street Price</th>
          <th>BB</th>
          <th>Newegg</th>
          <th>Amazon (1P)</th>
          <th>MC</th>
          <th>Premium vs MSRP</th>
          <th>Availability</th>
          <th>Notes</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => {
          const bb  = r.retailers.find((x: any) => x.seller === 'Best Buy')
          const ne  = r.retailers.find((x: any) => x.seller === 'Newegg')
          const az  = r.retailers.find((x: any) => x.seller === 'Amazon (1P)')
          const mc  = r.retailers.find((x: any) => x.seller === 'Micro Center')
          return (
            <tr key={i}>
              <td className="font-semibold text-white">{r.sku}</td>
              <td className={r.series === 'RTX 40' ? 'text-[#76b900]' : 'text-[#00a9e0]'}>{r.series}</td>
              <td className="text-gray-400">{r.tier}</td>
              <td className="font-mono">{fmt(r.msrp)}</td>
              <td className="font-mono font-semibold text-white">{fmt(r.street)}</td>
              <td className="font-mono text-gray-400">{bb?.price ? fmt(bb.price) : '—'}</td>
              <td className="font-mono text-gray-400">{ne?.price ? fmt(ne.price) : '—'}</td>
              <td className="font-mono text-gray-400">{az?.price ? fmt(az.price) : '—'}</td>
              <td className="font-mono text-gray-400">{mc?.price ? fmt(mc.price) : '—'}</td>
              <td>{fmtPct(r.premium)}</td>
              <td>{stockBadge(r.availability)}</td>
              <td className="text-gray-500 max-w-xs" style={{ whiteSpace: 'normal', minWidth: 160 }}>{r.notes}</td>
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}
