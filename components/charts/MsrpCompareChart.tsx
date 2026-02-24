'use client'

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell, LabelList
} from 'recharts'
import { TierPair } from '@/lib/data'

const C40 = '#76b900'
const C50 = '#00a9e0'
const TICK = '#6b7280'
const GRID = '#2a2d3e'

const fmt = (v: number) => `$${v.toLocaleString()}`

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-[#1e2233] border border-[#3a3d52] rounded-lg p-3 text-xs shadow-xl">
      <p className="font-semibold text-white mb-1">{label}</p>
      {payload.map((p: any) => (
        <div key={p.name} className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span className="text-gray-400">{p.name}:</span>
          <span className="text-white font-mono">{fmt(p.value)}</span>
        </div>
      ))}
      {payload.length === 2 && (
        <div className="mt-1.5 pt-1.5 border-t border-[#3a3d52]">
          <span className="text-gray-400">Delta: </span>
          <span className={payload[1].value > payload[0].value ? 'text-red-400' : 'text-green-400'}>
            {payload[1].value > payload[0].value ? '+' : ''}{fmt(payload[1].value - payload[0].value)}
          </span>
        </div>
      )}
    </div>
  )
}

export default function MsrpCompareChart({ pairs }: { pairs: TierPair[] }) {
  const data = pairs.map(p => ({
    tier: p.tierLabel,
    'RTX 40': p.msrp40,
    'RTX 50': p.msrp50,
    pct: p.msrpChangePct,
  }))

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} margin={{ top: 20, right: 16, left: 10, bottom: 0 }} barCategoryGap="30%">
        <CartesianGrid strokeDasharray="3 3" stroke={GRID} vertical={false} />
        <XAxis dataKey="tier" tick={{ fill: TICK, fontSize: 11 }} axisLine={false} tickLine={false} />
        <YAxis tickFormatter={fmt} tick={{ fill: TICK, fontSize: 10 }} axisLine={false} tickLine={false} width={65} />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
        <Legend wrapperStyle={{ fontSize: 11, color: '#9ca3af' }} />
        <Bar dataKey="RTX 40" fill={C40} radius={[4, 4, 0, 0]}>
          <LabelList dataKey="RTX 40" position="top" formatter={fmt} style={{ fontSize: 9, fill: C40 }} />
        </Bar>
        <Bar dataKey="RTX 50" fill={C50} radius={[4, 4, 0, 0]}>
          <LabelList dataKey="RTX 50" position="top" formatter={fmt} style={{ fontSize: 9, fill: C50 }} />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
