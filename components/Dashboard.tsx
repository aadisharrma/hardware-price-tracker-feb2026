'use client'

import { useState } from 'react'
import { TierPair } from '@/lib/data'
import { PriceMeta } from '@/lib/store'
import KpiGrid from './KpiGrid'
import MsrpCompareChart from './charts/MsrpCompareChart'
import StreetPriceChart from './charts/StreetPriceChart'
import PremiumChart from './charts/PremiumChart'
import MsrpChangePctChart from './charts/MsrpChangePctChart'
import RetailerSpreadChart from './charts/RetailerSpreadChart'
import RamPpgbChart from './charts/RamPpgbChart'
import GpuTable from './GpuTable'
import RamTable from './RamTable'
import PairsTable from './PairsTable'

interface Props {
  pairs: TierPair[]
  gpuTableRows: any[]
  ramTableRows: any[]
  kpis: {
    avgMsrpChange: number
    avgStreetChange: number | null
    biggestIncrease: { sku: string; pct: number } | null
    biggestDecrease: { sku: string; pct: number } | null
    highestPremium: { sku: string; premium: number } | null
    s50AboveMsrp: string
  }
  meta: PriceMeta
  lastUpdated: string
}

const NAV = ['Overview', 'GPU Charts', 'RAM Charts', 'Data Tables']

export default function Dashboard({ pairs, gpuTableRows, ramTableRows, kpis, meta, lastUpdated }: Props) {
  const [activeTab, setActiveTab] = useState('Overview')

  const lastUpdatedLabel = (() => {
    try {
      return new Date(lastUpdated).toLocaleString('en-US', {
        month: 'short', day: 'numeric', year: 'numeric',
        hour: '2-digit', minute: '2-digit', timeZoneName: 'short'
      })
    } catch { return lastUpdated }
  })()

  return (
    <div className="min-h-screen bg-[#0f1117]">
      {/* ── Header ── */}
      <header className="border-b border-[#2a2d3e] bg-[#0d1017]/80 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#76b900] to-[#00a9e0] flex items-center justify-center text-xs font-bold text-white">
                GPU
              </div>
              <div>
                <h1 className="text-sm font-bold text-white leading-none">Hardware Price Tracker</h1>
                <p className="text-xs text-gray-500 leading-none mt-0.5">RTX 40 vs 50 • G.Skill DDR5 • USA / USD</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-xs text-gray-500">Last updated</p>
                <p className="text-xs text-gray-300 font-mono">{lastUpdatedLabel}</p>
              </div>
              <span className={`badge text-xs ${meta.source === 'live' ? 'badge-green' : 'badge-gray'}`}>
                {meta.source === 'live' ? '● Live' : '● Static'}
              </span>
            </div>
          </div>
          {/* Nav */}
          <nav className="flex gap-1 pb-0">
            {NAV.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 text-xs font-medium rounded-t-md transition-colors ${
                  activeTab === tab
                    ? 'bg-[#1a1d27] text-white border-t border-l border-r border-[#2a2d3e]'
                    : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                {tab}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* ── Main content ── */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">

        {/* ── Overview ── */}
        {activeTab === 'Overview' && (
          <div className="space-y-6">
            <KpiGrid kpis={kpis} />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <ChartCard title="MSRP: RTX 40 vs 50" subtitle="Launch MSRP by tier (USD)">
                <MsrpCompareChart pairs={pairs} />
              </ChartCard>
              <ChartCard title="MSRP % Change (40 → 50)" subtitle="Per tier">
                <MsrpChangePctChart pairs={pairs} />
              </ChartCard>
            </div>

            <ChartCard title="Street Price Premium Over MSRP" subtitle="How far above (or below) MSRP each GPU is selling">
              <PremiumChart gpuRows={gpuTableRows} />
            </ChartCard>

            {/* Assumptions */}
            <div className="bg-[#1a1d27] border border-[#2a2d3e] rounded-xl p-5">
              <h3 className="text-xs font-semibold text-[#00a9e0] uppercase tracking-wider mb-3">Methodology & Assumptions</h3>
              <ul className="space-y-1.5 text-xs text-gray-400">
                <li>• <strong className="text-gray-300">Tier mapping:</strong> 4090↔5090, 4080S↔5080, 4070TiS↔5070Ti, 4070S↔5070, 4060Ti↔5060Ti, 4060↔5060</li>
                <li>• <strong className="text-gray-300">Street price</strong> = lowest verified in-stock price from Amazon (1P first), Best Buy, Newegg, Micro Center. Amazon 3P excluded from primary street price.</li>
                <li>• <strong className="text-gray-300">RTX 4080 Super</strong> used as high-end 40-series rep ($999 MSRP; superseded RTX 4080 at $1199).</li>
                <li>• <strong className="text-gray-300">RTX 5060 Ti / 5060</strong>: MSRP announced but not yet at retail as of Feb 2026.</li>
                <li>• <strong className="text-gray-300">Supply note:</strong> RTX 5090/5080/5070 Ti/5070 launched Jan–Feb 2025 with severe supply constraints; street prices reflect observed AIB pricing.</li>
                <li>• All prices USD, USA only. Bundles, open-box, used, and refurb listings excluded.</li>
                <li>• Dashboard auto-refreshes data daily at 06:00 UTC via Vercel Cron.</li>
              </ul>
            </div>
          </div>
        )}

        {/* ── GPU Charts ── */}
        {activeTab === 'GPU Charts' && (
          <div className="space-y-5">
            <ChartCard title="Current US Street Price" subtitle="RTX 40 vs 50 by tier — ⚠ = supply constrained">
              <StreetPriceChart pairs={pairs} />
            </ChartCard>
            <ChartCard title="Retailer Price Spread" subtitle="Min / max across Best Buy, Newegg, Amazon, Micro Center">
              <RetailerSpreadChart gpuRows={gpuTableRows} />
            </ChartCard>
            <ChartCard title="Street Price Premium Over MSRP" subtitle="All RTX 40 & 50 SKUs">
              <PremiumChart gpuRows={gpuTableRows} />
            </ChartCard>
          </div>
        )}

        {/* ── RAM Charts ── */}
        {activeTab === 'RAM Charts' && (
          <div className="space-y-5">
            <ChartCard title="G.Skill DDR5 — Price per GB" subtitle="By kit, speed tier, and capacity">
              <RamPpgbChart ramRows={ramTableRows} />
            </ChartCard>
            <div className="bg-[#1a1d27] border border-[#2a2d3e] rounded-xl p-5">
              <h3 className="text-xs font-semibold text-[#00a9e0] uppercase tracking-wider mb-3">RAM Key Takeaways</h3>
              <ul className="text-xs text-gray-400 space-y-1.5">
                <li>• DDR5-6000 CL30 32GB kits range from <strong className="text-white">$2.19/GB (Ripjaws S5)</strong> to <strong className="text-white">$2.59/GB (Trident Z5 Neo)</strong></li>
                <li>• 64GB kits offer slight per-GB savings over 32GB at the same speed</li>
                <li>• DDR5-7200 CL34 kits carry a ~40% per-GB premium over DDR5-6000 CL30</li>
                <li>• XMP and EXPO kits at same speed/CL are within $3–5 of each other; buy per your platform (Intel = XMP, AMD AM5 = EXPO)</li>
              </ul>
            </div>
          </div>
        )}

        {/* ── Data Tables ── */}
        {activeTab === 'Data Tables' && (
          <div className="space-y-6">
            <div className="bg-[#1a1d27] border border-[#2a2d3e] rounded-xl overflow-hidden">
              <div className="px-5 py-4 border-b border-[#2a2d3e]">
                <h2 className="text-sm font-semibold text-white">RTX 40 vs 50 — Tier Comparison</h2>
                <p className="text-xs text-gray-500 mt-0.5">MSRP delta and street price change per tier</p>
              </div>
              <div className="overflow-x-auto">
                <PairsTable pairs={pairs} />
              </div>
            </div>

            <div className="bg-[#1a1d27] border border-[#2a2d3e] rounded-xl overflow-hidden">
              <div className="px-5 py-4 border-b border-[#2a2d3e]">
                <h2 className="text-sm font-semibold text-white">Full GPU Price Data</h2>
                <p className="text-xs text-gray-500 mt-0.5">All SKUs with retailer breakdown</p>
              </div>
              <div className="overflow-x-auto">
                <GpuTable rows={gpuTableRows} />
              </div>
            </div>

            <div className="bg-[#1a1d27] border border-[#2a2d3e] rounded-xl overflow-hidden">
              <div className="px-5 py-4 border-b border-[#2a2d3e]">
                <h2 className="text-sm font-semibold text-white">G.Skill DDR5 RAM Prices</h2>
                <p className="text-xs text-gray-500 mt-0.5">All kits with price/GB</p>
              </div>
              <div className="overflow-x-auto">
                <RamTable rows={ramTableRows} />
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-[#2a2d3e] mt-10 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-xs text-gray-600">
          Prices are point-in-time snapshots. Not financial advice. Verify at retailer before purchase.
          &nbsp;•&nbsp; Data: NVIDIA, Best Buy, Newegg, Amazon US, Micro Center
          &nbsp;•&nbsp; <a href="https://github.com/aadisharrma/hardware-price-tracker-feb2026" className="text-gray-500 hover:text-gray-300 transition-colors">GitHub</a>
        </div>
      </footer>
    </div>
  )
}

function ChartCard({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <div className="bg-[#1a1d27] border border-[#2a2d3e] rounded-xl overflow-hidden">
      <div className="px-5 py-4 border-b border-[#2a2d3e]">
        <h2 className="text-sm font-semibold text-white">{title}</h2>
        {subtitle && <p className="text-xs text-gray-500 mt-0.5">{subtitle}</p>}
      </div>
      <div className="p-4">{children}</div>
    </div>
  )
}
