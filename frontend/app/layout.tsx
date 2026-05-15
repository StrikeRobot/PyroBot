import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'PyroBot — Autonomous Firefighter Robot',
  description: 'Real-time command center for autonomous firefighter robot operations',
  icons: { icon: '/favicon.svg' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#0a0f1a] text-slate-200 antialiased">{children}</body>
    </html>
  )
}
