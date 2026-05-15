'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '@/lib/store'

const MODE_COLORS: Record<string, string> = {
  standby: 'bg-slate-600 text-slate-200',
  navigating: 'bg-blue-700 text-blue-100',
  suppressing: 'bg-orange-700 text-orange-100',
  extending: 'bg-purple-700 text-purple-100',
}

export default function RobotStatus() {
  const { connected, telemetry } = useStore()
  const mode = telemetry?.mode ?? 'standby'
  const battery = telemetry?.battery_pct ?? 100

  return (
    <div className="flex items-center gap-3 text-xs">
      <AnimatePresence>
        <motion.span
          key={connected ? 'on' : 'off'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className={`flex items-center gap-1 px-2 py-0.5 rounded-full font-mono ${
            connected ? 'bg-green-900/60 text-green-400' : 'bg-red-900/60 text-red-400'
          }`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${connected ? 'bg-green-400' : 'bg-red-400'}`} />
          {connected ? 'ONLINE' : 'OFFLINE'}
        </motion.span>
      </AnimatePresence>

      <span className={`px-2 py-0.5 rounded-full font-mono uppercase ${MODE_COLORS[mode] ?? MODE_COLORS.standby}`}>
        {mode}
      </span>

      <span className="font-mono text-slate-400">
        BAT{' '}
        <span className={battery < 20 ? 'text-red-400' : battery < 50 ? 'text-yellow-400' : 'text-green-400'}>
          {battery.toFixed(0)}%
        </span>
      </span>
    </div>
  )
}
