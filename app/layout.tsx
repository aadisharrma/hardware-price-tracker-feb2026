import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Hardware Price Tracker — February 2026',
  description: 'NVIDIA RTX 40 vs 50 Series & G.Skill DDR5 RAM — US street prices vs MSRP',
  openGraph: {
    title: 'Hardware Price Tracker — February 2026',
    description: 'Live GPU and RAM price tracking: RTX 40 vs 50 series, G.Skill DDR5 — USA / USD',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-[#0f1117] text-gray-100 antialiased font-sans">
        {children}
      </body>
    </html>
  )
}
