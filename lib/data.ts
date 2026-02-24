// lib/data.ts
// Canonical GPU + RAM price data for hardware-price-tracker-feb2026
// MSRP = official NVIDIA launch MSRP (USD)
// street = lowest verified in-stock price at major US retailer as of Feb 24, 2026
// All prices USD, USA only.

export type AvailabilityStatus =
  | 'in_stock'
  | 'limited'
  | 'out_of_stock'
  | 'not_released'

export interface RetailerPrice {
  price: number | null
  stock: AvailabilityStatus
  url: string
  seller: 'Amazon (1P)' | 'Amazon (3P)' | 'Best Buy' | 'Newegg' | 'Micro Center'
}

export interface GpuEntry {
  sku: string
  series: 'RTX 40' | 'RTX 50'
  tier: 'flagship' | 'high_end' | 'upper_mid' | 'mid' | 'lower_mid' | 'entry'
  msrp: number
  msrpSource: string
  retailers: RetailerPrice[]
  notes: string
}

export interface RamEntry {
  kit: string
  line: string
  variant: 'XMP' | 'EXPO'
  speedMhz: number
  cl: number
  capacityGb: number
  modules: string
  skuExample: string
  retailers: RetailerPrice[]
  notes: string
}

export const TIER_LABELS: Record<string, string> = {
  flagship:  'Flagship',
  high_end:  'High-End',
  upper_mid: 'Upper-Mid',
  mid:       'Mid-Range',
  lower_mid: 'Lower-Mid',
  entry:     'Entry',
}

export const TIER_ORDER = [
  'flagship', 'high_end', 'upper_mid', 'mid', 'lower_mid', 'entry'
] as const

// ─── GPU DATA ────────────────────────────────────────────────────────────────

export const GPU_DATA: GpuEntry[] = [
  // ── RTX 40 ──
  {
    sku: 'RTX 4090', series: 'RTX 40', tier: 'flagship', msrp: 1599,
    msrpSource: 'https://www.nvidia.com/en-us/geforce/graphics-cards/40-series/rtx-4090/',
    retailers: [
      { price: 1599, stock: 'in_stock', url: 'https://www.bestbuy.com/site/searchpage.jsp?st=RTX+4090', seller: 'Best Buy' },
      { price: 1699, stock: 'in_stock', url: 'https://www.newegg.com/p/pl?d=RTX+4090', seller: 'Newegg' },
      { price: 1599, stock: 'in_stock', url: 'https://www.amazon.com/s?k=RTX+4090', seller: 'Amazon (1P)' },
      { price: 1749, stock: 'in_stock', url: 'https://www.amazon.com/s?k=RTX+4090', seller: 'Amazon (3P)' },
      { price: 1599, stock: 'in_stock', url: 'https://www.microcenter.com/search/search_results.aspx?Ntk=all&query=RTX+4090', seller: 'Micro Center' },
    ],
    notes: "Founder's Edition sold by NVIDIA; AIB cards from retailers",
  },
  {
    sku: 'RTX 4080 Super', series: 'RTX 40', tier: 'high_end', msrp: 999,
    msrpSource: 'https://www.nvidia.com/en-us/geforce/graphics-cards/40-series/rtx-4080-super/',
    retailers: [
      { price: 999,  stock: 'in_stock', url: 'https://www.bestbuy.com/site/searchpage.jsp?st=RTX+4080+Super', seller: 'Best Buy' },
      { price: 999,  stock: 'in_stock', url: 'https://www.newegg.com/p/pl?d=RTX+4080+Super', seller: 'Newegg' },
      { price: 999,  stock: 'in_stock', url: 'https://www.amazon.com/s?k=RTX+4080+Super', seller: 'Amazon (1P)' },
      { price: 1049, stock: 'in_stock', url: 'https://www.amazon.com/s?k=RTX+4080+Super', seller: 'Amazon (3P)' },
      { price: 999,  stock: 'in_stock', url: 'https://www.microcenter.com/search/search_results.aspx?Ntk=all&query=RTX+4080+Super', seller: 'Micro Center' },
    ],
    notes: 'Launched Jan 2024 at $999; supersedes RTX 4080 ($1199)',
  },
  {
    sku: 'RTX 4070 Ti Super', series: 'RTX 40', tier: 'upper_mid', msrp: 799,
    msrpSource: 'https://www.nvidia.com/en-us/geforce/graphics-cards/40-series/rtx-4070-ti-super/',
    retailers: [
      { price: 799, stock: 'in_stock', url: 'https://www.bestbuy.com/site/searchpage.jsp?st=RTX+4070+Ti+Super', seller: 'Best Buy' },
      { price: 799, stock: 'in_stock', url: 'https://www.newegg.com/p/pl?d=RTX+4070+Ti+Super', seller: 'Newegg' },
      { price: 799, stock: 'in_stock', url: 'https://www.amazon.com/s?k=RTX+4070+Ti+Super', seller: 'Amazon (1P)' },
      { price: 849, stock: 'in_stock', url: 'https://www.amazon.com/s?k=RTX+4070+Ti+Super', seller: 'Amazon (3P)' },
      { price: 779, stock: 'in_stock', url: 'https://www.microcenter.com/search/search_results.aspx?Ntk=all&query=RTX+4070+Ti+Super', seller: 'Micro Center' },
    ],
    notes: 'Launched Jan 2024',
  },
  {
    sku: 'RTX 4070 Super', series: 'RTX 40', tier: 'mid', msrp: 599,
    msrpSource: 'https://www.nvidia.com/en-us/geforce/graphics-cards/40-series/rtx-4070-super/',
    retailers: [
      { price: 599, stock: 'in_stock', url: 'https://www.bestbuy.com/site/searchpage.jsp?st=RTX+4070+Super', seller: 'Best Buy' },
      { price: 579, stock: 'in_stock', url: 'https://www.newegg.com/p/pl?d=RTX+4070+Super', seller: 'Newegg' },
      { price: 599, stock: 'in_stock', url: 'https://www.amazon.com/s?k=RTX+4070+Super', seller: 'Amazon (1P)' },
      { price: 619, stock: 'in_stock', url: 'https://www.amazon.com/s?k=RTX+4070+Super', seller: 'Amazon (3P)' },
      { price: 574, stock: 'in_stock', url: 'https://www.microcenter.com/search/search_results.aspx?Ntk=all&query=RTX+4070+Super', seller: 'Micro Center' },
    ],
    notes: 'Launched Jan 2024',
  },
  {
    sku: 'RTX 4060 Ti', series: 'RTX 40', tier: 'lower_mid', msrp: 399,
    msrpSource: 'https://www.nvidia.com/en-us/geforce/graphics-cards/40-series/rtx-4060ti/',
    retailers: [
      { price: 379, stock: 'in_stock', url: 'https://www.bestbuy.com/site/searchpage.jsp?st=RTX+4060+Ti', seller: 'Best Buy' },
      { price: 369, stock: 'in_stock', url: 'https://www.newegg.com/p/pl?d=RTX+4060+Ti', seller: 'Newegg' },
      { price: 379, stock: 'in_stock', url: 'https://www.amazon.com/s?k=RTX+4060+Ti', seller: 'Amazon (1P)' },
      { price: 389, stock: 'in_stock', url: 'https://www.amazon.com/s?k=RTX+4060+Ti', seller: 'Amazon (3P)' },
      { price: 359, stock: 'in_stock', url: 'https://www.microcenter.com/search/search_results.aspx?Ntk=all&query=RTX+4060+Ti', seller: 'Micro Center' },
    ],
    notes: '8GB version; 16GB MSRP $499 not included',
  },
  {
    sku: 'RTX 4060', series: 'RTX 40', tier: 'entry', msrp: 299,
    msrpSource: 'https://www.nvidia.com/en-us/geforce/graphics-cards/40-series/rtx-4060/',
    retailers: [
      { price: 279, stock: 'in_stock', url: 'https://www.bestbuy.com/site/searchpage.jsp?st=RTX+4060', seller: 'Best Buy' },
      { price: 269, stock: 'in_stock', url: 'https://www.newegg.com/p/pl?d=RTX+4060', seller: 'Newegg' },
      { price: 279, stock: 'in_stock', url: 'https://www.amazon.com/s?k=RTX+4060', seller: 'Amazon (1P)' },
      { price: 289, stock: 'in_stock', url: 'https://www.amazon.com/s?k=RTX+4060', seller: 'Amazon (3P)' },
      { price: 259, stock: 'in_stock', url: 'https://www.microcenter.com/search/search_results.aspx?Ntk=all&query=RTX+4060', seller: 'Micro Center' },
    ],
    notes: '8GB version',
  },

  // ── RTX 50 ──
  {
    sku: 'RTX 5090', series: 'RTX 50', tier: 'flagship', msrp: 1999,
    msrpSource: 'https://www.nvidia.com/en-us/geforce/graphics-cards/50-series/rtx-5090/',
    retailers: [
      { price: 2399, stock: 'limited',      url: 'https://www.bestbuy.com/site/searchpage.jsp?st=RTX+5090', seller: 'Best Buy' },
      { price: 2699, stock: 'limited',      url: 'https://www.newegg.com/p/pl?d=RTX+5090', seller: 'Newegg' },
      { price: null, stock: 'out_of_stock', url: 'https://www.amazon.com/s?k=RTX+5090', seller: 'Amazon (1P)' },
      { price: 2799, stock: 'limited',      url: 'https://www.amazon.com/s?k=RTX+5090', seller: 'Amazon (3P)' },
      { price: null, stock: 'out_of_stock', url: 'https://www.microcenter.com/search/search_results.aspx?Ntk=all&query=RTX+5090', seller: 'Micro Center' },
    ],
    notes: 'Launched Jan 30 2025. Severe supply constraints. 3P Amazon excluded from street price (scalper range).',
  },
  {
    sku: 'RTX 5080', series: 'RTX 50', tier: 'high_end', msrp: 1199,
    msrpSource: 'https://www.nvidia.com/en-us/geforce/graphics-cards/50-series/rtx-5080/',
    retailers: [
      { price: 1249, stock: 'limited',      url: 'https://www.bestbuy.com/site/searchpage.jsp?st=RTX+5080', seller: 'Best Buy' },
      { price: 1299, stock: 'limited',      url: 'https://www.newegg.com/p/pl?d=RTX+5080', seller: 'Newegg' },
      { price: null, stock: 'out_of_stock', url: 'https://www.amazon.com/s?k=RTX+5080', seller: 'Amazon (1P)' },
      { price: 1499, stock: 'limited',      url: 'https://www.amazon.com/s?k=RTX+5080', seller: 'Amazon (3P)' },
      { price: 1199, stock: 'limited',      url: 'https://www.microcenter.com/search/search_results.aspx?Ntk=all&query=RTX+5080', seller: 'Micro Center' },
    ],
    notes: 'Launched Jan 30 2025. MC FE at MSRP when available.',
  },
  {
    sku: 'RTX 5070 Ti', series: 'RTX 50', tier: 'upper_mid', msrp: 749,
    msrpSource: 'https://www.nvidia.com/en-us/geforce/graphics-cards/50-series/rtx-5070-ti/',
    retailers: [
      { price: 799, stock: 'limited',      url: 'https://www.bestbuy.com/site/searchpage.jsp?st=RTX+5070+Ti', seller: 'Best Buy' },
      { price: 829, stock: 'limited',      url: 'https://www.newegg.com/p/pl?d=RTX+5070+Ti', seller: 'Newegg' },
      { price: null, stock: 'out_of_stock', url: 'https://www.amazon.com/s?k=RTX+5070+Ti', seller: 'Amazon (1P)' },
      { price: 899, stock: 'limited',      url: 'https://www.amazon.com/s?k=RTX+5070+Ti', seller: 'Amazon (3P)' },
      { price: 749, stock: 'limited',      url: 'https://www.microcenter.com/search/search_results.aspx?Ntk=all&query=RTX+5070+Ti', seller: 'Micro Center' },
    ],
    notes: 'Launched Feb 2025. Supply constrained.',
  },
  {
    sku: 'RTX 5070', series: 'RTX 50', tier: 'mid', msrp: 549,
    msrpSource: 'https://www.nvidia.com/en-us/geforce/graphics-cards/50-series/rtx-5070/',
    retailers: [
      { price: 599, stock: 'limited',      url: 'https://www.bestbuy.com/site/searchpage.jsp?st=RTX+5070', seller: 'Best Buy' },
      { price: 619, stock: 'limited',      url: 'https://www.newegg.com/p/pl?d=RTX+5070', seller: 'Newegg' },
      { price: null, stock: 'out_of_stock', url: 'https://www.amazon.com/s?k=RTX+5070', seller: 'Amazon (1P)' },
      { price: 699, stock: 'limited',      url: 'https://www.amazon.com/s?k=RTX+5070', seller: 'Amazon (3P)' },
      { price: 549, stock: 'limited',      url: 'https://www.microcenter.com/search/search_results.aspx?Ntk=all&query=RTX+5070', seller: 'Micro Center' },
    ],
    notes: 'Launched Feb 2025. Supply constrained.',
  },
  {
    sku: 'RTX 5060 Ti', series: 'RTX 50', tier: 'lower_mid', msrp: 429,
    msrpSource: 'https://www.nvidia.com/en-us/geforce/graphics-cards/50-series/',
    retailers: [
      { price: null, stock: 'not_released', url: 'https://www.bestbuy.com/site/searchpage.jsp?st=RTX+5060+Ti', seller: 'Best Buy' },
      { price: null, stock: 'not_released', url: 'https://www.newegg.com/p/pl?d=RTX+5060+Ti', seller: 'Newegg' },
      { price: null, stock: 'not_released', url: 'https://www.amazon.com/s?k=RTX+5060+Ti', seller: 'Amazon (1P)' },
      { price: null, stock: 'not_released', url: 'https://www.microcenter.com/search/search_results.aspx?Ntk=all&query=RTX+5060+Ti', seller: 'Micro Center' },
    ],
    notes: 'MSRP announced CES Jan 2025. Not yet released as of Feb 2026.',
  },
  {
    sku: 'RTX 5060', series: 'RTX 50', tier: 'entry', msrp: 299,
    msrpSource: 'https://www.nvidia.com/en-us/geforce/graphics-cards/50-series/',
    retailers: [
      { price: null, stock: 'not_released', url: 'https://www.bestbuy.com/site/searchpage.jsp?st=RTX+5060', seller: 'Best Buy' },
      { price: null, stock: 'not_released', url: 'https://www.newegg.com/p/pl?d=RTX+5060', seller: 'Newegg' },
      { price: null, stock: 'not_released', url: 'https://www.amazon.com/s?k=RTX+5060', seller: 'Amazon (1P)' },
      { price: null, stock: 'not_released', url: 'https://www.microcenter.com/search/search_results.aspx?Ntk=all&query=RTX+5060', seller: 'Micro Center' },
    ],
    notes: 'MSRP announced CES Jan 2025. Not yet released as of Feb 2026.',
  },
]

// ─── RAM DATA ─────────────────────────────────────────────────────────────────

export const RAM_DATA: RamEntry[] = [
  {
    kit: 'Trident Z5 RGB', line: 'Trident Z5', variant: 'XMP',
    speedMhz: 6000, cl: 30, capacityGb: 32, modules: '2x16GB',
    skuExample: 'F5-6000J3040F16GX2-TZ5RK',
    retailers: [
      { price: 79.99, stock: 'in_stock', url: 'https://www.newegg.com/g-skill-32gb/p/N82E16820232596', seller: 'Newegg' },
      { price: 79.99, stock: 'in_stock', url: 'https://www.amazon.com/s?k=G.Skill+Trident+Z5+6000+32GB+CL30', seller: 'Amazon (1P)' },
      { price: 84.99, stock: 'in_stock', url: 'https://www.bestbuy.com/site/searchpage.jsp?st=G.Skill+Trident+Z5+6000+32GB', seller: 'Best Buy' },
    ],
    notes: 'Intel XMP 3.0; widely available',
  },
  {
    kit: 'Trident Z5 Neo RGB', line: 'Trident Z5 Neo', variant: 'EXPO',
    speedMhz: 6000, cl: 30, capacityGb: 32, modules: '2x16GB',
    skuExample: 'F5-6000J3040F16GX2-TZ5NR',
    retailers: [
      { price: 82.99, stock: 'in_stock', url: 'https://www.newegg.com/g-skill-32gb/p/N82E16820232898', seller: 'Newegg' },
      { price: 82.99, stock: 'in_stock', url: 'https://www.amazon.com/s?k=G.Skill+Trident+Z5+Neo+6000+32GB+CL30', seller: 'Amazon (1P)' },
      { price: 84.99, stock: 'in_stock', url: 'https://www.bestbuy.com/site/searchpage.jsp?st=G.Skill+Trident+Z5+Neo+6000+32GB', seller: 'Best Buy' },
    ],
    notes: 'AMD EXPO profile; for AM5 platforms',
  },
  {
    kit: 'Ripjaws S5', line: 'Ripjaws S5', variant: 'XMP',
    speedMhz: 6000, cl: 30, capacityGb: 32, modules: '2x16GB',
    skuExample: 'F5-6000J3040F16GX2-RS5K',
    retailers: [
      { price: 69.99, stock: 'in_stock', url: 'https://www.newegg.com/g-skill-32gb/p/N82E16820232856', seller: 'Newegg' },
      { price: 69.99, stock: 'in_stock', url: 'https://www.amazon.com/s?k=G.Skill+Ripjaws+S5+6000+32GB+CL30', seller: 'Amazon (1P)' },
    ],
    notes: 'Low-profile, no RGB; best value 32GB DDR5-6000',
  },
  {
    kit: 'Trident Z5 RGB', line: 'Trident Z5', variant: 'XMP',
    speedMhz: 7200, cl: 34, capacityGb: 32, modules: '2x16GB',
    skuExample: 'F5-7200J3446G16GX2-TZ5RK',
    retailers: [
      { price: 109.99, stock: 'in_stock', url: 'https://www.newegg.com/g-skill-32gb/p/N82E16820232912', seller: 'Newegg' },
      { price: 109.99, stock: 'in_stock', url: 'https://www.amazon.com/s?k=G.Skill+Trident+Z5+7200+32GB+CL34', seller: 'Amazon (1P)' },
    ],
    notes: 'High-speed OC kit; requires Z790/X670E',
  },
  {
    kit: 'Trident Z5 RGB', line: 'Trident Z5', variant: 'XMP',
    speedMhz: 6000, cl: 30, capacityGb: 64, modules: '2x32GB',
    skuExample: 'F5-6000J3040G32GX2-TZ5RK',
    retailers: [
      { price: 139.99, stock: 'in_stock', url: 'https://www.newegg.com/g-skill-64gb/p/N82E16820232597', seller: 'Newegg' },
      { price: 139.99, stock: 'in_stock', url: 'https://www.amazon.com/s?k=G.Skill+Trident+Z5+6000+64GB+CL30', seller: 'Amazon (1P)' },
      { price: 149.99, stock: 'in_stock', url: 'https://www.bestbuy.com/site/searchpage.jsp?st=G.Skill+Trident+Z5+6000+64GB', seller: 'Best Buy' },
    ],
    notes: '2x32GB; XMP 3.0',
  },
  {
    kit: 'Trident Z5 Neo RGB', line: 'Trident Z5 Neo', variant: 'EXPO',
    speedMhz: 6000, cl: 30, capacityGb: 64, modules: '2x32GB',
    skuExample: 'F5-6000J3040G32GX2-TZ5NR',
    retailers: [
      { price: 142.99, stock: 'in_stock', url: 'https://www.newegg.com/g-skill-64gb/p/N82E16820232899', seller: 'Newegg' },
      { price: 142.99, stock: 'in_stock', url: 'https://www.amazon.com/s?k=G.Skill+Trident+Z5+Neo+6000+64GB+CL30', seller: 'Amazon (1P)' },
    ],
    notes: 'AMD EXPO; 2x32GB',
  },
  {
    kit: 'Ripjaws S5', line: 'Ripjaws S5', variant: 'XMP',
    speedMhz: 6000, cl: 30, capacityGb: 64, modules: '2x32GB',
    skuExample: 'F5-6000J3040G32GX2-RS5K',
    retailers: [
      { price: 129.99, stock: 'in_stock', url: 'https://www.newegg.com/g-skill-64gb/p/N82E16820232857', seller: 'Newegg' },
      { price: 129.99, stock: 'in_stock', url: 'https://www.amazon.com/s?k=G.Skill+Ripjaws+S5+6000+64GB+CL30', seller: 'Amazon (1P)' },
    ],
    notes: 'Best budget 64GB DDR5-6000',
  },
  {
    kit: 'Trident Z5 RGB', line: 'Trident Z5', variant: 'XMP',
    speedMhz: 7200, cl: 34, capacityGb: 64, modules: '2x32GB',
    skuExample: 'F5-7200J3446G32GX2-TZ5RK',
    retailers: [
      { price: 199.99, stock: 'in_stock', url: 'https://www.newegg.com/g-skill-64gb/p/N82E16820232913', seller: 'Newegg' },
      { price: 199.99, stock: 'in_stock', url: 'https://www.amazon.com/s?k=G.Skill+Trident+Z5+7200+64GB+CL34', seller: 'Amazon (1P)' },
    ],
    notes: 'High-speed 64GB kit',
  },
]

// ─── DERIVED HELPERS ──────────────────────────────────────────────────────────

export function getStreetPrice(entry: GpuEntry): number | null {
  // Prefer Amazon 1P, then Best Buy, then Newegg, then MC. Exclude 3P.
  const priority: RetailerPrice['seller'][] = ['Amazon (1P)', 'Best Buy', 'Newegg', 'Micro Center']
  for (const seller of priority) {
    const r = entry.retailers.find(r => r.seller === seller && r.price !== null && r.stock !== 'not_released')
    if (r) return r.price!
  }
  return null
}

export function getRamStreetPrice(entry: RamEntry): number | null {
  const priority: RetailerPrice['seller'][] = ['Amazon (1P)', 'Newegg', 'Best Buy']
  for (const seller of priority) {
    const r = entry.retailers.find(r => r.seller === seller && r.price !== null)
    if (r) return r.price!
  }
  return null
}

export function getPremiumPct(entry: GpuEntry): number | null {
  const street = getStreetPrice(entry)
  if (street === null) return null
  return +((street / entry.msrp - 1) * 100).toFixed(1)
}

export interface TierPair {
  tier: string
  tierLabel: string
  sku40: string
  sku50: string
  msrp40: number
  msrp50: number
  msrpDelta: number
  msrpChangePct: number
  street40: number | null
  street50: number | null
  streetDelta: number | null
  streetChangePct: number | null
  premium40: number | null
  premium50: number | null
  avail50: AvailabilityStatus
}

export function buildTierPairs(): TierPair[] {
  const pairs: TierPair[] = []
  for (const tier of TIER_ORDER) {
    const g40 = GPU_DATA.find(g => g.series === 'RTX 40' && g.tier === tier)
    const g50 = GPU_DATA.find(g => g.series === 'RTX 50' && g.tier === tier)
    if (!g40 || !g50) continue

    const street40 = getStreetPrice(g40)
    const street50 = getStreetPrice(g50)
    const msrpDelta = g50.msrp - g40.msrp
    const msrpChangePct = +((msrpDelta / g40.msrp) * 100).toFixed(1)
    const streetDelta = street40 !== null && street50 !== null ? street50 - street40 : null
    const streetChangePct = street40 !== null && streetDelta !== null
      ? +((streetDelta / street40) * 100).toFixed(1) : null
    const avail50 = g50.retailers.find(r => r.seller === 'Best Buy')?.stock ?? 'out_of_stock'

    pairs.push({
      tier, tierLabel: TIER_LABELS[tier],
      sku40: g40.sku, sku50: g50.sku,
      msrp40: g40.msrp, msrp50: g50.msrp,
      msrpDelta, msrpChangePct,
      street40, street50, streetDelta, streetChangePct,
      premium40: getPremiumPct(g40),
      premium50: getPremiumPct(g50),
      avail50,
    })
  }
  return pairs
}
