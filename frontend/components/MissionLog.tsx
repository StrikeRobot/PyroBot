'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '@/lib/store'
import { api } from '@/lib/api'
import type { Mission } from '@/types/firefighter'

const STATUS_COLOR: Record<string, string> = {
  pending: 'text-slate-400',
  active: 'text-green-400',
  completed: 'text-blue-400',
  aborted: 'text-red-400',
}

export default function MissionLog() {
  const { missions, setMissions, setActiveMission } = useStore()
  const [creating, setCreating] = useState(false)
  const [name, setName] = useState('')
  const [location, setLocation] = useState('')

  async function activate(m: Mission) {
    const updated = await api.activateMission(m.id)
    const fresh = await api.listMissions()
    setMissions(fresh)
    setActiveMission(updated)
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!name || !location) return
    await api.createMission({ name, location })
    const fresh = await api.listMissions()
    setMissions(fresh)
    setName('')
    setLocation('')
    setCreating(false)
  }

  return (
    <div className="flex flex-col h-full">
      <div className="px-3 py-2 border-b border-slate-700 flex items-center justify-between">
        <span className="text-xs font-mono text-orange-400 uppercase tracking-wider">Missions</span>
        <button
          onClick={() => setCreating((v) => !v)}
          className="text-xs text-orange-400 hover:text-orange-300 font-mono"
        >
          {creating ? '✕' : '+ NEW'}
        </button>
      </div>

      <AnimatePresence>
        {creating && (
          <motion.form
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            onSubmit={submit}
            className="px-2 py-1.5 border-b border-slate-700 space-y-1"
          >
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Mission name"
              className="w-full text-[10px] font-mono bg-slate-800 border border-slate-600 rounded px-1.5 py-1 text-slate-200 placeholder-slate-500"
            />
            <input
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Location"
              className="w-full text-[10px] font-mono bg-slate-800 border border-slate-600 rounded px-1.5 py-1 text-slate-200 placeholder-slate-500"
            />
            <button
              type="submit"
              className="w-full text-[10px] font-mono bg-orange-800 hover:bg-orange-700 text-orange-100 rounded py-0.5"
            >
              Create
            </button>
          </motion.form>
        )}
      </AnimatePresence>

      <div className="flex-1 overflow-y-auto scrollbar-thin px-2 py-1 space-y-1">
        {missions.length === 0 && (
          <div className="text-[10px] text-slate-600 font-mono text-center pt-4">No missions</div>
        )}
        {missions.map((m) => (
          <div
            key={m.id}
            className="text-[10px] font-mono border border-slate-700 rounded px-2 py-1 hover:border-slate-600"
          >
            <div className="flex items-center justify-between gap-1">
              <span className="text-slate-200 truncate flex-1">{m.name}</span>
              <span className={STATUS_COLOR[m.status]}>{m.status}</span>
            </div>
            <div className="text-slate-500 truncate">{m.location}</div>
            {m.status === 'pending' && (
              <button
                onClick={() => activate(m)}
                className="mt-0.5 text-green-400 hover:text-green-300"
              >
                ▶ activate
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
