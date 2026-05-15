'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '@/lib/store'

const SEVERITY_STYLE = {
  critical: 'border-red-500 bg-red-950/60 text-red-300',
  warning: 'border-yellow-500 bg-yellow-950/60 text-yellow-300',
  info: 'border-blue-500 bg-blue-950/60 text-blue-300',
}

export default function HazardOverlay() {
  const { telemetry } = useStore()
  const activeAlerts = telemetry?.alerts ?? []

  if (activeAlerts.length === 0) return null

  return (
    <div className="absolute top-2 left-2 right-2 z-10 pointer-events-none flex flex-col gap-1">
      <AnimatePresence>
        {activeAlerts.map((msg, i) => (
          <motion.div
            key={msg}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className={`text-xs font-mono px-2 py-1 border rounded ${SEVERITY_STYLE.critical}`}
          >
            ⚠ {msg}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
