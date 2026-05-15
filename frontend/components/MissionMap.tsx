'use client'

import { motion } from 'framer-motion'
import { useStore } from '@/lib/store'

const MAP_SIZE = 300
const SCALE = 10 // pixels per meter

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v))
}

export default function MissionMap() {
  const { telemetry, activeMission } = useStore()

  const rx = clamp((telemetry?.x ?? 0) * SCALE + MAP_SIZE / 2, 8, MAP_SIZE - 8)
  const ry = clamp((telemetry?.y ?? 0) * SCALE + MAP_SIZE / 2, 8, MAP_SIZE - 8)
  const heading = telemetry?.heading_deg ?? 0

  // static fire zones for visual impact
  const fireZones = [
    { x: 80, y: 70, r: 30, label: 'Zone A' },
    { x: 200, y: 180, r: 22, label: 'Zone B' },
    { x: 240, y: 80, r: 18, label: 'Zone C' },
  ]

  return (
    <div className="flex flex-col h-full">
      <div className="px-3 py-2 border-b border-slate-700 flex items-center justify-between">
        <span className="text-xs font-mono text-orange-400 uppercase tracking-wider">Mission Map</span>
        {activeMission && (
          <span className="text-xs text-green-400 font-mono truncate max-w-[150px]">
            ▶ {activeMission.name}
          </span>
        )}
      </div>
      <div className="flex-1 flex items-center justify-center p-2">
        <svg
          width={MAP_SIZE}
          height={MAP_SIZE}
          className="rounded border border-slate-700"
          style={{ background: '#0d1117' }}
        >
          {/* Grid */}
          {Array.from({ length: 7 }, (_, i) => (
            <g key={i}>
              <line x1={i * 50} y1={0} x2={i * 50} y2={MAP_SIZE} stroke="#1e293b" strokeWidth="1" />
              <line x1={0} y1={i * 50} x2={MAP_SIZE} y2={i * 50} stroke="#1e293b" strokeWidth="1" />
            </g>
          ))}

          {/* Fire zones */}
          {fireZones.map((zone) => (
            <g key={zone.label}>
              <circle cx={zone.x} cy={zone.y} r={zone.r} fill="#f97316" fillOpacity="0.15" stroke="#f97316" strokeWidth="1" strokeDasharray="4 2" />
              <text x={zone.x} y={zone.y + 4} textAnchor="middle" fontSize="8" fill="#fb923c">{zone.label}</text>
            </g>
          ))}

          {/* Waypoints */}
          {[{x:80,y:70},{x:200,y:180},{x:240,y:80}].map((pt, i) => (
            <circle key={i} cx={pt.x} cy={pt.y} r={3} fill="#fbbf24" />
          ))}

          {/* Robot */}
          <motion.g
            animate={{ x: rx, y: ry }}
            transition={{ type: 'spring', stiffness: 120, damping: 20 }}
          >
            <motion.g animate={{ rotate: heading }} style={{ transformOrigin: '0px 0px' }}>
              {/* Robot body */}
              <circle r={8} fill="#0ea5e9" stroke="#38bdf8" strokeWidth="1.5" />
              {/* Heading arrow */}
              <line x1={0} y1={0} x2={0} y2={-12} stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
              <polygon points="0,-14 -3,-10 3,-10" fill="#38bdf8" />
            </motion.g>
            {/* Pulse ring */}
            <motion.circle
              r={8}
              fill="none"
              stroke="#0ea5e9"
              strokeWidth="1"
              animate={{ r: [8, 18], opacity: [0.8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </motion.g>
        </svg>
      </div>
      <div className="px-3 py-1.5 border-t border-slate-700 flex gap-4 text-xs font-mono text-slate-400">
        <span>X: {(telemetry?.x ?? 0).toFixed(1)}m</span>
        <span>Y: {(telemetry?.y ?? 0).toFixed(1)}m</span>
        <span>HDG: {(telemetry?.heading_deg ?? 0).toFixed(0)}°</span>
        <span>SPD: {(telemetry?.speed_ms ?? 0).toFixed(1)} m/s</span>
      </div>
    </div>
  )
}
