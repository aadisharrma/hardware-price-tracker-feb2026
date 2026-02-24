'use client'

export default function RamTable({ rows }: { rows: any[] }) {
  return (
    <table className="data-table">
      <thead>
        <tr>
          <th>Kit</th>
          <th>Variant</th>
          <th>Speed</th>
          <th>CL</th>
          <th>Capacity</th>
          <th>Modules</th>
          <th>Street Price</th>
          <th>$/GB</th>
          <th>Amazon (1P)</th>
          <th>Newegg</th>
          <th>Best Buy</th>
          <th>Notes</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => {
          const az = r.retailers.find((x: any) => x.seller === 'Amazon (1P)')
          const ne = r.retailers.find((x: any) => x.seller === 'Newegg')
          const bb = r.retailers.find((x: any) => x.seller === 'Best Buy')
          const fmt = (v: number | null) => v ? `$${v.toFixed(2)}` : '—'
          return (
            <tr key={i}>
              <td className="font-semibold text-white">{r.kit}</td>
              <td>
                <span className={`badge ${r.variant === 'XMP' ? 'badge-green' : 'badge-yellow'}`}>
                  {r.variant}
                </span>
              </td>
              <td className="font-mono text-[#00a9e0]">DDR5-{r.speedMhz}</td>
              <td className="font-mono">CL{r.cl}</td>
              <td className="font-mono">{r.capacityGb}GB</td>
              <td className="text-gray-400">{r.modules}</td>
              <td className="font-mono font-semibold text-white">{fmt(r.street)}</td>
              <td className={`font-mono font-semibold ${(r.ppgb ?? 0) > 3 ? 'text-amber-400' : 'text-green-400'}`}>
                {r.ppgb ? `$${r.ppgb.toFixed(2)}` : '—'}
              </td>
              <td className="font-mono text-gray-400">{fmt(az?.price)}</td>
              <td className="font-mono text-gray-400">{fmt(ne?.price)}</td>
              <td className="font-mono text-gray-400">{fmt(bb?.price)}</td>
              <td className="text-gray-500" style={{ whiteSpace: 'normal', minWidth: 160 }}>{r.notes}</td>
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}
