// lib/store.ts
// Thin wrapper around Vercel KV for price snapshots.
// Falls back to static data if KV env vars are not set.

import { GPU_DATA, RAM_DATA, GpuEntry, RamEntry } from './data'

const KV_GPU_KEY  = 'gpu_prices_v1'
const KV_RAM_KEY  = 'ram_prices_v1'
const KV_META_KEY = 'price_meta_v1'

export interface PriceMeta {
  lastUpdated: string   // ISO timestamp
  source: 'static' | 'live'
  nextUpdate?: string
}

function hasKV(): boolean {
  return !!(process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN)
}

async function kvGet<T>(key: string): Promise<T | null> {
  try {
    const { kv } = await import('@vercel/kv')
    return await kv.get<T>(key)
  } catch {
    return null
  }
}

async function kvSet(key: string, value: unknown): Promise<void> {
  try {
    const { kv } = await import('@vercel/kv')
    await kv.set(key, value)
  } catch {
    // silently fail - static fallback handles it
  }
}

export async function getGpuPrices(): Promise<GpuEntry[]> {
  if (hasKV()) {
    const cached = await kvGet<GpuEntry[]>(KV_GPU_KEY)
    if (cached) return cached
  }
  return GPU_DATA
}

export async function getRamPrices(): Promise<RamEntry[]> {
  if (hasKV()) {
    const cached = await kvGet<RamEntry[]>(KV_RAM_KEY)
    if (cached) return cached
  }
  return RAM_DATA
}

export async function getPriceMeta(): Promise<PriceMeta> {
  if (hasKV()) {
    const meta = await kvGet<PriceMeta>(KV_META_KEY)
    if (meta) return meta
  }
  return {
    lastUpdated: new Date().toISOString(),
    source: 'static',
  }
}

export async function savePrices(gpuData: GpuEntry[], ramData: RamEntry[]): Promise<void> {
  if (!hasKV()) return
  await kvSet(KV_GPU_KEY, gpuData)
  await kvSet(KV_RAM_KEY, ramData)
  await kvSet(KV_META_KEY, {
    lastUpdated: new Date().toISOString(),
    source: 'live',
    nextUpdate: new Date(Date.now() + 24 * 3600 * 1000).toISOString(),
  } satisfies PriceMeta)
}
