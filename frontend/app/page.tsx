'use client'

import { useEffect } from 'react'
import { useTelemetryWS } from '@/lib/ws'
import { useStore } from '@/lib/store'
import { api } from '@/lib/api'
import RobotStatus from '@/components/RobotStatus'
import MissionMap from '@/components/MissionMap'
import ThermalFeed from '@/components/ThermalFeed'
import AlertFeed from '@/components/AlertFeed'
import SensorGauges from '@/components/SensorGauges'
import ControlPanel from '@/components/ControlPanel'
import MissionLog from '@/components/MissionLog'

export default function Home() {
  useTelemetryWS()
  const { setAlerts, setMissions, setActiveMission, missions } = useStore()

  useEffect(() => {
    api.listAlerts(50).then(setAlerts).catch(() => {})
    api.listMissions().then((ms) => {
      setMissions(ms)
      const active = ms.find((m) => m.status === 'active') ?? null
      setActiveMission(active)
    }).catch(() => {})
  }, [setAlerts, setMissions, setActiveMission])

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      {/* Top bar */}
      <header className="flex items-center justify-between px-4 py-2 border-b border-orange-900/40 bg-slate-950/80">
        <div className="flex items-center gap-3">
          <span className="text-2xl">🔥</span>
          <span className="font-bold text-orange-400 tracking-widest text-sm uppercase">
            PyroBot Command Center
          </span>
        </div>
        <RobotStatus />
      </header>

      {/* Main grid */}
      <main className="flex-1 grid grid-cols-12 grid-rows-2 gap-2 p-2 overflow-hidden">
        {/* Mission map — large */}
        <div className="col-span-5 row-span-2 bg-slate-900 rounded-lg border border-slate-700 overflow-hidden">
          <MissionMap />
        </div>

        {/* Sensor gauges */}
        <div className="col-span-3 row-span-1 bg-slate-900 rounded-lg border border-slate-700 overflow-hidden">
          <SensorGauges />
        </div>

        {/* Thermal feed */}
        <div className="col-span-4 row-span-1 bg-slate-900 rounded-lg border border-slate-700 overflow-hidden">
          <ThermalFeed />
        </div>

        {/* Control panel */}
        <div className="col-span-3 row-span-1 bg-slate-900 rounded-lg border border-slate-700 overflow-hidden">
          <ControlPanel />
        </div>

        {/* Alert feed */}
        <div className="col-span-2 row-span-1 bg-slate-900 rounded-lg border border-slate-700 overflow-hidden">
          <AlertFeed />
        </div>

        {/* Mission log */}
        <div className="col-span-2 row-span-1 bg-slate-900 rounded-lg border border-slate-700 overflow-hidden">
          <MissionLog />
        </div>
      </main>
    </div>
  )
}
