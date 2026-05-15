'use client'

import { useCallback } from 'react'
import { motion } from 'framer-motion'
import { api } from '@/lib/api'
import { useStore } from '@/lib/store'

interface BtnProps {
  label: string
  action: string
  className?: string
  value?: number
}

function CmdBtn({ label, action, className = '', value }: BtnProps) {
  const { telemetry } = useStore()
  const disabled = !telemetry

  async function fire() {
    await api.sendCommand(action, value).catch(() => {})
  }

  return (
    <motion.button
      whileTap={{ scale: 0.92 }}
      onClick={fire}
      disabled={disabled}
      className={`text-xs font-mono px-2 py-1.5 rounded border disabled:opacity-30 active:brightness-75 ${className}`}
    >
      {label}
    </motion.button>
  )
}

export default function ControlPanel() {
  return (
    <div className="flex flex-col h-full">
      <div className="px-3 py-2 border-b border-slate-700">
        <span className="text-xs font-mono text-orange-400 uppercase tracking-wider">Controls</span>
      </div>
      <div className="flex-1 flex flex-col items-center justify-center gap-2 p-3">
        {/* Movement */}
        <div className="grid grid-cols-3 gap-1">
          <div />
          <CmdBtn label="▲ FWD" action="move_forward" value={1.5}
            className="border-slate-600 text-slate-200 bg-slate-800 hover:bg-slate-700" />
          <div />
          <CmdBtn label="◄ LEFT" action="turn_left"
            className="border-slate-600 text-slate-200 bg-slate-800 hover:bg-slate-700" />
          <CmdBtn label="■ STOP" action="stop"
            className="border-red-800 text-red-300 bg-red-950/40 hover:bg-red-900/40" />
          <CmdBtn label="RIGHT ►" action="turn_right"
            className="border-slate-600 text-slate-200 bg-slate-800 hover:bg-slate-700" />
          <div />
          <CmdBtn label="▼ BACK" action="move_backward" value={1.5}
            className="border-slate-600 text-slate-200 bg-slate-800 hover:bg-slate-700" />
          <div />
        </div>

        {/* Equipment */}
        <div className="flex gap-1 w-full mt-1">
          <CmdBtn label="💧 FOAM" action="deploy_foam"
            className="flex-1 border-blue-700 text-blue-300 bg-blue-950/40 hover:bg-blue-900/40" />
          <CmdBtn label="🦾 ARM" action="extend_arm"
            className="flex-1 border-purple-700 text-purple-300 bg-purple-950/40 hover:bg-purple-900/40" />
        </div>
      </div>
    </div>
  )
}
