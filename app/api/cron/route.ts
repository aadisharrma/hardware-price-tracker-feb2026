// app/api/cron/route.ts
// Called by Vercel Cron daily at 06:00 UTC
// Updates prices in KV store from static data (extend with real scrapers later)

import { NextResponse } from 'next/server'
import { savePrices } from '@/lib/store'
import { GPU_DATA, RAM_DATA } from '@/lib/data'

export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  // Verify cron secret
  const authHeader = request.headers.get('authorization')
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    // In production: replace GPU_DATA / RAM_DATA with live scraper results
    // For now: persist static data to KV with a fresh timestamp so the
    // "last updated" timestamp on the dashboard stays current.
    await savePrices(GPU_DATA, RAM_DATA)

    return NextResponse.json({
      ok: true,
      message: 'Prices refreshed',
      timestamp: new Date().toISOString(),
      gpuCount: GPU_DATA.length,
      ramCount: RAM_DATA.length,
    })
  } catch (err) {
    console.error('Cron error:', err)
    return NextResponse.json({ error: 'Refresh failed' }, { status: 500 })
  }
}
