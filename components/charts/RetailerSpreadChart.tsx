'use client'

import {
  ScatterChart, Scatter, XAxis, YAxis, ZAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ErrorBar, ComposedChart, Bar, Line
} from 'recharts'

const TICK = '#6b7280'
const GRID = '#2a2d3e'

export default function RetailerSpreadChart({ gpuRows }: { gpuRows: any[] }) {
  const data = gpuRows
    .map(r => {
      const prices = r.retailers
        .filter((ret: any) => ret.price !== null && !ret.seller.includes('3P'))
        .map((ret: any) => ret.price as number)
      if (prices.length === 0) return null
      const min = Math.min(...prices)
      const max = Math.max(...prices)
      const mid = prices.reduce((a: number, b: number) => a + b, 0) / prices.length
      return {
        sku: r.sku.replace('RTX ', ''),
        msrp: r.msrp,
        min,
        max,
        mid: +mid.toFixed(0),
        spread: max - min,
        series: r.series,
      }
    })
    .filter(Boolean)

  return (
    <div className="space-y-3">
      <ResponsiveContainer width="100%" height={320}>
        <ComposedChart data={data} margin={{ top: 10, right: 16, left: 10, bottom: 40 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={GRID} vertical={false} />
          <XAxis
            dataKey="sku"
            tick={{ fill: TICK, fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            angle={-30}
            textAnchor="end"
            interval={0}
          />
          <YAxis
            tickFormatter={v => `$${v.toLocaleString()}`}
            tick={{ fill: TICK, fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            width={68}
          />
          <Tooltip
            contentStyle={{ background: '#1e2233', border: '1px solid #3a3d52', borderRadius: 8, fontSize: 11 }}
            labelStyle={{ color: '#fff', fontWeight: 600 }}
            itemStyle={{ color: '#9ca3af' }}
            formatter={(v: number, name: string) => [`$${v.toLocaleString()}`, name]}
            cursor={{ fill: 'rgba(255,255,255,0.03)' }}
          />
          <Bar dataKey="min" name="Min price" fill="transparent" />
          <Bar dataKey="spread" name="Price range" fill="#2a4a6e" radius={[2, 2, 0, 0]} stackId="a" />
          <Line
            type="monotone"
            dataKey="msrp"
            name="MSRP"
            stroke="#f5a623"
            strokeWidth={1.5}
            strokeDasharray="4 3"
            dot={{ fill: '#f5a623', r: 3 }}
          />
          <Line
            type="monotone"
            dataKey="mid"
            name="Avg street"
            stroke="#00a9e0"
            strokeWidth={1.5}
            dot={{ fill: '#00a9e0', r: 3 }}
          />
        </ComposedChart>
      </ResponsiveContainer>
      <div className="flex gap-4 justify-center text-xs text-gray-500">
        <span className="flex items-center gap-1.5"><span className="inline-block w-3 h-0.5 bg-amber-400" style={{borderTop: '2px dashed #f5a623'}}></span> MSRP</span>
        <span className="flex items-center gap-1.5"><span className="inline-block w-3 h-0.5 bg-[#00a9e0]"></span> Avg Street</span>
        <span className="flex items-center gap-1.5"><span className="inline-block w-3 h-3 bg-[#2a4a6e] rounded-sm"></span> Min→Max Range</span>
      </div>
      <p className="text-center text-xs text-gray-600">Excludes Amazon 3rd-party sellers. Retailers: Best Buy, Newegg, Amazon (1P), Micro Center.</p>
    </div>
  )
}
