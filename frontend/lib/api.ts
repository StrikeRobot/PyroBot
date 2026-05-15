import type { Alert, Mission, ThermalSnapshot } from '@/types/firefighter'

const BASE = process.env.NEXT_PUBLIC_API_BASE ?? 'http://localhost:8000'

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...init,
  })
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`)
  if (res.status === 204) return undefined as T
  return res.json() as Promise<T>
}

export const api = {
  // missions
  listMissions: () => request<Mission[]>('/missions/'),
  createMission: (data: { name: string; location: string; priority?: number; notes?: string }) =>
    request<Mission>('/missions/', { method: 'POST', body: JSON.stringify(data) }),
  activateMission: (id: number) =>
    request<Mission>(`/missions/${id}/activate`, { method: 'POST' }),
  updateMission: (id: number, data: Partial<{ status: string; notes: string; priority: number }>) =>
    request<Mission>(`/missions/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
  deleteMission: (id: number) =>
    request<void>(`/missions/${id}`, { method: 'DELETE' }),

  // alerts
  listAlerts: (limit = 50) => request<Alert[]>(`/alerts/?limit=${limit}`),
  acknowledgeAlert: (id: number) =>
    request<Alert>(`/alerts/${id}/acknowledge`, { method: 'POST' }),

  // robot control
  sendCommand: (action: string, value?: number) =>
    request<{ ok: boolean; mode: string }>('/robot/command', {
      method: 'POST',
      body: JSON.stringify({ action, value }),
    }),

  // thermal
  getThermal: () => request<ThermalSnapshot>('/thermal/snapshot'),
}
