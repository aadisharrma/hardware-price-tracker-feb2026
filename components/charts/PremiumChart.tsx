'use client'

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell, ReferenceLine, LabelList
} from 'recharts'

const C40 = '#76b900'
const C50 = '#00a9e0'
const TICK = '#6b7280'
const GRID = '#2a2d3e'

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null
  const val = payload[0].value as number
  return (
    <div className="bg-[#1e2233] border border-[#3a3d52] rounded-lg p-3 text-xs shadow-xl">
      <p className="font-semibold text-white mb-1">{label}</p>
      <div className={`font-mono font-bold ${val > 0 ? 'text-red-400' : 'text-green-400'}`}>
        {val > 0 ? '+' : ''}{val.toFixed(1)}% vs MSRP
      </div>
      <p className="text-gray-500 mt-1">{val > 0 ? 'Selling above MSRP' : val < 0 ? 'Selling below MSRP' : 'At MSRP'}</p>
    </div>
  )
}

export default function PremiumChart({ gpuRows }: { gpuRows: any[] }) {
  const data = gpuRows
    .filter(r => r.premium !== null)
    .map(r => ({
      sku: r.sku.replace('RTX ', ''),
      premium: r.premium,
      series: r.series,
    }))

  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} margin={{ top: 20, right: 16, left: 10, bottom: 40 }}>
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
          tickFormatter={v => `${v > 0 ? '+' : ''}${v}%`}
          tick={{ fill: TICK, fontSize: 10 }}
          axisLine={false}
          tickLine={false}
          width={48}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
        <ReferenceLine y={0} stroke="#4b5563" strokeDasharray="4 2" />
        <Bar dataKey="premium" radius={[3, 3, 0, 0]}>
          {data.map((entry, i) => (
            <Cell
              key={i}
              fill={entry.premium > 5 ? '#ef4444' : entry.premium < 0 ? '#22c55e' : entry.series === 'RTX 40' ? C40 : C50}
            />
          ))}
          <LabelList
            dataKey="premium"
            position="top"
            formatter={(v: number) => `${v > 0 ? '+' : ''}${v.toFixed(0)}%`}
            style={{ fontSize: 8, fill: '#9ca3af' }}
          />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
