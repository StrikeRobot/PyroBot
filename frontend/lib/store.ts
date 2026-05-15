import { create } from 'zustand'
import type { Alert, Mission, TelemetryFrame } from '@/types/firefighter'

interface PyrobotState {
  connected: boolean
  setConnected: (v: boolean) => void

  telemetry: TelemetryFrame | null
  telemetryHistory: TelemetryFrame[]
  setTelemetry: (frame: TelemetryFrame) => void

  alerts: Alert[]
  setAlerts: (alerts: Alert[]) => void
  acknowledgeAlertLocal: (id: number) => void

  missions: Mission[]
  setMissions: (missions: Mission[]) => void
  activeMission: Mission | null
  setActiveMission: (m: Mission | null) => void

  showControlPanel: boolean
  toggleControlPanel: () => void
}

export const useStore = create<PyrobotState>((set) => ({
  connected: false,
  setConnected: (connected) => set({ connected }),

  telemetry: null,
  telemetryHistory: [],
  setTelemetry: (frame) =>
    set((s) => ({
      telemetry: frame,
      telemetryHistory: [...s.telemetryHistory.slice(-119), frame],
    })),

  alerts: [],
  setAlerts: (alerts) => set({ alerts }),
  acknowledgeAlertLocal: (id) =>
    set((s) => ({
      alerts: s.alerts.map((a) => (a.id === id ? { ...a, acknowledged: true } : a)),
    })),

  missions: [],
  setMissions: (missions) => set({ missions }),
  activeMission: null,
  setActiveMission: (activeMission) => set({ activeMission }),

  showControlPanel: true,
  toggleControlPanel: () => set((s) => ({ showControlPanel: !s.showControlPanel })),
}))
