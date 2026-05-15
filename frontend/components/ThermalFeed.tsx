'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { api } from '@/lib/api'
import type { ThermalSnapshot } from '@/types/firefighter'

const GRID = 16
const CELL = 14 // px

function tempToColor(t: number, min: number, max: number): string {
  const pct = Math.min(1, Math.max(0, (t - min) / (max - min)))
  // map 0→cold blue, 0.5→yellow, 1→hot red
  if (pct < 0.5) {
    const r = Math.round(pct * 2 * 255)
    const g = Math.round(pct * 2 * 200)
    return `rgb(${r},${g},0)`
  } else {
    const p = (pct - 0.5) * 2
    const g = Math.round((1 - p) * 150)
    return `rgb(255,${g},0)`
  }
}

export default function ThermalFeed() {
  const [snap, setSnap] = useState<ThermalSnapshot | null>(null)

  useEffect(() => {
    const fetch = () => api.getThermal().then(setSnap).catch(() => {})
    fetch()
    const id = setInterval(fetch, 800)
    return () => clearInterval(id)
  }, [])

  const flat = snap?.grid.flat() ?? []
  const minT = flat.length ? Math.min(...flat) : 20
  const maxT = flat.length ? Math.max(...flat) : 150

  return (
    <div className="flex flex-col h-full">
      <div className="px-3 py-2 border-b border-slate-700 flex items-center justify-between">
        <span className="text-xs font-mono text-orange-400 uppercase tracking-wider">Thermal Camera</span>
        {snap && (
          <span className="text-xs font-mono text-red-400">
            PEAK {snap.peak_temp.toFixed(0)}°C
          </span>
        )}
      </div>
      <div className="flex-1 flex items-center justify-center p-2">
        {snap ? (
          <div
            className="relative border border-slate-700 rounded overflow-hidden"
            style={{ width: GRID * CELL, height: GRID * CELL }}
          >
            {snap.grid.map((row, ri) =>
              row.map((val, ci) => (
                <div
                  key={`${ri}-${ci}`}
                  style={{
                    position: 'absolute',
                    left: ci * CELL,
                    top: ri * CELL,
                    width: CELL,
                    height: CELL,
                    background: tempToColor(val, minT, maxT),
                  }}
                />
              ))
            )}
            {/* hotspot crosshair */}
            <motion.div
              animate={{ left: snap.hotspot_x * CELL + CELL / 2, top: snap.hotspot_y * CELL + CELL / 2 }}
              transition={{ type: 'spring', stiffness: 80 }}
              style={{ position: 'absolute', transform: 'translate(-50%,-50%)' }}
              className="w-4 h-4 border-2 border-white rounded-full pointer-events-none"
            />
          </div>
        ) : (
          <span className="text-xs text-slate-500 font-mono">Loading thermal…</span>
        )}
      </div>
    </div>
  )
}
