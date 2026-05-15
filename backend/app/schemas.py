from datetime import datetime
from typing import Optional
from pydantic import BaseModel
from .models import AlertSeverity, MissionStatus


class MissionCreate(BaseModel):
    name: str
    location: str
    priority: int = 1
    notes: Optional[str] = None


class MissionUpdate(BaseModel):
    status: Optional[MissionStatus] = None
    notes: Optional[str] = None
    priority: Optional[int] = None


class MissionRead(BaseModel):
    id: int
    name: str
    location: str
    status: MissionStatus
    priority: int
    created_at: datetime
    updated_at: datetime
    notes: Optional[str]

    model_config = {"from_attributes": True}


class AlertCreate(BaseModel):
    mission_id: Optional[int] = None
    severity: AlertSeverity
    source: str
    message: str


class AlertRead(BaseModel):
    id: int
    mission_id: Optional[int]
    severity: AlertSeverity
    source: str
    message: str
    acknowledged: bool
    created_at: datetime

    model_config = {"from_attributes": True}


class RobotCommand(BaseModel):
    action: str  # move_forward, move_backward, turn_left, turn_right, stop, deploy_foam, extend_arm
    value: Optional[float] = None  # speed or angle magnitude


class TelemetryFrame(BaseModel):
    ts: float
    temperature_c: float
    gas_ppm: float
    battery_pct: float
    smoke_density: float
    x: float
    y: float
    heading_deg: float
    speed_ms: float
    mode: str
    alerts: list[str]


class ThermalSnapshot(BaseModel):
    ts: float
    grid: list[list[float]]  # 16x16 temperature grid
    hotspot_x: int
    hotspot_y: int
    peak_temp: float
