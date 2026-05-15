export type RobotMode = 'standby' | 'navigating' | 'suppressing' | 'extending'

export type AlertSeverity = 'info' | 'warning' | 'critical'

export type MissionStatus = 'pending' | 'active' | 'completed' | 'aborted'

export interface TelemetryFrame {
  type: 'telemetry'
  ts: number
  temperature_c: number
  gas_ppm: number
  smoke_density: number
  battery_pct: number
  x: number
  y: number
  heading_deg: number
  speed_ms: number
  mode: RobotMode
  alerts: string[]
}

export interface Mission {
  id: number
  name: string
  location: string
  status: MissionStatus
  priority: number
  created_at: string
  updated_at: string
  notes: string | null
}

export interface Alert {
  id: number
  mission_id: number | null
  severity: AlertSeverity
  source: string
  message: string
  acknowledged: boolean
  created_at: string
}

export interface ThermalSnapshot {
  ts: number
  grid: number[][]
  hotspot_x: number
  hotspot_y: number
  peak_temp: number
}
