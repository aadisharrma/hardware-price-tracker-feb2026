'use client'

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell, LabelList
} from 'recharts'

const TICK = '#6b7280'
const GRID = '#2a2d3e'

export default function RamPpgbChart({ ramRows }: { ramRows: any[] }) {
  const data = ramRows.map(r => ({
    label: `${r.kit.replace('Trident Z5 ', 'TZ5 ').replace('Ripjaws ', 'RJ ')}\n${r.speedMhz} CL${r.cl}\n${r.modules} (${r.variant})`,
    shortLabel: `${r.speedMhz}/${r.capacityGb}GB\n${r.variant}`,
    ppgb: r.ppgb,
    capacityGb: r.capacityGb,
    kit: r.kit,
    speed: r.speedMhz,
  }))

  return (
    <div>
      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={data} margin={{ top: 20, right: 16, left: 10, bottom: 60 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={GRID} vertical={false} />
          <XAxis
            dataKey="shortLabel"
            tick={{ fill: TICK, fontSize: 9 }}
            axisLine={false}
            tickLine={false}
            interval={0}
          />
          <YAxis
            tickFormatter={v => `$${v.toFixed(2)}`}
            tick={{ fill: TICK, fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            width={52}
            domain={[0, 4]}
          />
          <Tooltip
            contentStyle={{ background: '#1e2233', border: '1px solid #3a3d52', borderRadius: 8, fontSize: 11 }}
            labelStyle={{ color: '#fff', fontWeight: 600 }}
            formatter={(v: number, name: string) => [`$${v.toFixed(2)}/GB`, 'Price per GB']}
            cursor={{ fill: 'rgba(255,255,255,0.03)' }}
          />
          <Bar dataKey="ppgb" radius={[4, 4, 0, 0]}>
            {data.map((entry, i) => (
              <Cell
                key={i}
                fill={entry.capacityGb === 32 ? '#76b900' : '#00a9e0'}
                opacity={entry.speed === 7200 ? 1 : 0.8}
              />
            ))}
            <LabelList
              dataKey="ppgb"
              position="top"
              formatter={(v: number) => `$${v.toFixed(2)}`}
              style={{ fontSize: 8, fill: '#d1d5db' }}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <div className="flex gap-4 justify-center mt-2 text-xs text-gray-500">
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-3 h-3 rounded-sm bg-[#76b900]"></span> 32GB kits
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-3 h-3 rounded-sm bg-[#00a9e0]"></span> 64GB kits
        </span>
        <span className="text-gray-600">(Brighter = DDR5-7200)</span>
      </div>
    </div>
  )
}
