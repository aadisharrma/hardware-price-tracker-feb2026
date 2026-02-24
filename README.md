# 🖥️ Hardware Price Tracker — February 2026

Live dashboard tracking **NVIDIA RTX 40 vs 50 Series** GPU prices and **G.Skill DDR5 RAM** prices in the USA.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/aadisharrma/hardware-price-tracker-feb2026)

## Features

- **RTX 40 vs 50 MSRP comparison** — every tier paired side by side
- **US street price tracking** — Best Buy, Newegg, Amazon (1P), Micro Center
- **Premium over MSRP** — see which GPUs are scalped vs selling at/below MSRP
- **G.Skill DDR5 RAM** — Trident Z5, Z5 Neo, Ripjaws S5 at 6000/7200 MHz in 32GB & 64GB
- **Price/GB analysis** — compare across speed tiers and XMP vs EXPO
- **Auto-refresh** — Vercel Cron updates the KV store daily at 06:00 UTC

## Stack

- **Next.js 14** (App Router, server components)
- **Recharts** for interactive charts
- **Tailwind CSS** for styling
- **Vercel KV** (Redis) for caching/persistence
- **Vercel Cron** for daily refresh

## Local Development

```bash
npm install
cp .env.example .env.local
# fill in KV vars or leave blank (falls back to static data)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy to Vercel

1. Push to GitHub
2. Import repo at [vercel.com/new](https://vercel.com/new)
3. In Vercel dashboard → Storage → Create KV database → link to project
4. Add `CRON_SECRET` env var (any random string)
5. Deploy — cron runs daily at 06:00 UTC automatically

## Adding Live Scrapers

The cron route at `app/api/cron/route.ts` currently re-persists static data to KV (keeping timestamps fresh). To add real live prices:

1. Write a scraper in `lib/scrapers/` for each retailer
2. Import and call it in `app/api/cron/route.ts` before `savePrices()`
3. Update the `GpuEntry.retailers[].price` values with live data

## Data Sources

| Source | Used for |
|--------|----------|
| NVIDIA official pages | Launch MSRP |
| Best Buy US | Street price |
| Newegg US | Street price |
| Amazon US (Sold by Amazon only) | Street price |
| Micro Center US | Street price |

Prices are point-in-time snapshots. Not financial advice.

## Tier Mapping

| RTX 40 | RTX 50 |
|--------|--------|
| RTX 4090 | RTX 5090 |
| RTX 4080 Super | RTX 5080 |
| RTX 4070 Ti Super | RTX 5070 Ti |
| RTX 4070 Super | RTX 5070 |
| RTX 4060 Ti | RTX 5060 Ti |
| RTX 4060 | RTX 5060 |

RTX 4080 Super used as high-end representative ($999 MSRP; superseded RTX 4080 at $1199).
