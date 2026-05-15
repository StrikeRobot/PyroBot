'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '@/lib/store'
import { api } from '@/lib/api'
import type { Alert } from '@/types/firefighter'

const SEV = {
  critical: 'text-red-400 border-red-800',
  warning: 'text-yellow-400 border-yellow-800',
  info: 'text-blue-400 border-blue-800',
}

const ICON = { critical: '🔴', warning: '🟡', info: '🔵' }

export default function AlertFeed() {
  const { alerts, setAlerts, acknowledgeAlertLocal, telemetry } = useStore()
  const liveAlerts = telemetry?.alerts ?? []

  async function ack(alert: Alert) {
    acknowledgeAlertLocal(alert.id)
    await api.acknowledgeAlert(alert.id)
    const fresh = await api.listAlerts()
    setAlerts(fresh)
  }

  return (
    <div className="flex flex-col h-full">
      <div className="px-3 py-2 border-b border-slate-700 flex items-center justify-between">
        <span className="text-xs font-mono text-orange-400 uppercase tracking-wider">Alerts</span>
        {liveAlerts.length > 0 && (
          <motion.span
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 0.8, repeat: Infinity }}
            className="text-xs text-red-400 font-mono"
          >
            ● LIVE
          </motion.span>
        )}
      </div>

      {/* Live WS alerts */}
      {liveAlerts.length > 0 && (
        <div className="px-2 pt-1 space-y-0.5">
          {liveAlerts.map((msg, i) => (
            <div key={i} className="text-[10px] font-mono text-red-300 bg-red-950/30 px-1.5 py-0.5 rounded border border-red-900/50">
              ⚡ {msg}
            </div>
          ))}
        </div>
      )}

      <div className="flex-1 overflow-y-auto scrollbar-thin px-2 py-1 space-y-1">
        <AnimatePresence initial={false}>
          {alerts.filter((a) => !a.acknowledged).map((alert) => (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className={`text-[10px] font-mono border rounded px-2 py-1 cursor-pointer hover:opacity-70 ${SEV[alert.severity]}`}
              onClick={() => ack(alert)}
            >
              <div className="flex items-start gap-1">
                <span>{ICON[alert.severity]}</span>
                <span className="flex-1 leading-tight">{alert.message}</span>
              </div>
              <div className="text-slate-500 mt-0.5">{alert.source} · tap to ack</div>
            </motion.div>
          ))}
        </AnimatePresence>
        {alerts.filter((a) => !a.acknowledged).length === 0 && liveAlerts.length === 0 && (
          <div className="text-[10px] text-slate-600 font-mono text-center pt-4">No active alerts</div>
        )}
      </div>
    </div>
  )
}
