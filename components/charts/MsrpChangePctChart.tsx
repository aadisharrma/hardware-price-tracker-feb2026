'use client'

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell, ReferenceLine, LabelList
} from 'recharts'
import { TierPair } from '@/lib/data'

const TICK = '#6b7280'
const GRID = '#2a2d3e'

export default function MsrpChangePctChart({ pairs }: { pairs: TierPair[] }) {
  const data = pairs.map(p => ({
    tier: p.tierLabel,
    change: p.msrpChangePct,
    sku50: p.sku50,
  }))

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} margin={{ top: 20, right: 16, left: 10, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={GRID} vertical={false} />
        <XAxis dataKey="tier" tick={{ fill: TICK, fontSize: 11 }} axisLine={false} tickLine={false} />
        <YAxis
          tickFormatter={v => `${v > 0 ? '+' : ''}${v}%`}
          tick={{ fill: TICK, fontSize: 10 }}
          axisLine={false}
          tickLine={false}
          width={48}
        />
        <Tooltip
          formatter={(v: number) => [`${v > 0 ? '+' : ''}${v}%`, 'MSRP change']}
          contentStyle={{ background: '#1e2233', border: '1px solid #3a3d52', borderRadius: 8, fontSize: 12 }}
          labelStyle={{ color: '#fff', fontWeight: 600 }}
          itemStyle={{ color: '#9ca3af' }}
          cursor={{ fill: 'rgba(255,255,255,0.03)' }}
        />
        <ReferenceLine y={0} stroke="#4b5563" strokeDasharray="4 2" />
        <Bar dataKey="change" radius={[4, 4, 0, 0]}>
          {data.map((entry, i) => (
            <Cell key={i} fill={entry.change > 0 ? '#ef4444' : '#22c55e'} />
          ))}
          <LabelList
            dataKey="change"
            position="top"
            formatter={(v: number) => `${v > 0 ? '+' : ''}${v}%`}
            style={{ fontSize: 9, fill: '#e5e7eb', fontWeight: 600 }}
          />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
