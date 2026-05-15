'use client'

import { motion } from 'framer-motion'
import { useStore } from '@/lib/store'

interface GaugeProps {
  label: string
  value: number
  max: number
  unit: string
  warnAt: number
  critAt: number
}

function ArcGauge({ label, value, max, unit, warnAt, critAt }: GaugeProps) {
  const pct = Math.min(value / max, 1)
  const R = 36
  const cx = 50
  const cy = 50
  const startAngle = -210
  const sweepAngle = 240
  const angle = startAngle + sweepAngle * pct

  function polarToXY(deg: number, r: number) {
    const rad = (deg * Math.PI) / 180
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) }
  }

  function describeArc(start: number, end: number, r: number) {
    const s = polarToXY(start, r)
    const e = polarToXY(end, r)
    const large = end - start > 180 ? 1 : 0
    return `M ${s.x} ${s.y} A ${r} ${r} 0 ${large} 1 ${e.x} ${e.y}`
  }

  const color = value >= critAt ? '#ef4444' : value >= warnAt ? '#f59e0b' : '#22c55e'

  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 100 70" className="w-24 h-16">
        <path d={describeArc(startAngle, startAngle + sweepAngle, R)} fill="none" stroke="#1e293b" strokeWidth="6" strokeLinecap="round" />
        <motion.path
          d={describeArc(startAngle, angle, R)}
          fill="none"
          stroke={color}
          strokeWidth="6"
          strokeLinecap="round"
          animate={{ d: describeArc(startAngle, angle, R) }}
          transition={{ type: 'spring', stiffness: 60 }}
        />
        <text x={cx} y={cy + 2} textAnchor="middle" fontSize="13" fontWeight="bold" fill={color} fontFamily="monospace">
          {value.toFixed(0)}
        </text>
        <text x={cx} y={cy + 12} textAnchor="middle" fontSize="7" fill="#64748b" fontFamily="monospace">
          {unit}
        </text>
      </svg>
      <span className="text-[10px] font-mono text-slate-400 -mt-1">{label}</span>
    </div>
  )
}

export default function SensorGauges() {
  const { telemetry } = useStore()
  const t = telemetry

  return (
    <div className="flex flex-col h-full">
      <div className="px-3 py-2 border-b border-slate-700">
        <span className="text-xs font-mono text-orange-400 uppercase tracking-wider">Sensors</span>
      </div>
      <div className="flex-1 flex flex-wrap items-center justify-center gap-1 p-2">
        <ArcGauge label="Temp" value={t?.temperature_c ?? 0} max={150} unit="°C" warnAt={60} critAt={80} />
        <ArcGauge label="Gas" value={t?.gas_ppm ?? 0} max={100} unit="ppm" warnAt={40} critAt={60} />
        <ArcGauge label="Smoke" value={t?.smoke_density ?? 0} max={80} unit="dens" warnAt={30} critAt={45} />
        <ArcGauge label="Battery" value={t?.battery_pct ?? 100} max={100} unit="%" warnAt={50} critAt={20} />
      </div>
    </div>
  )
}
