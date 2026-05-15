from datetime import datetime
from enum import Enum
from typing import Optional
from sqlmodel import Field, SQLModel


class MissionStatus(str, Enum):
    pending = "pending"
    active = "active"
    completed = "completed"
    aborted = "aborted"


class Mission(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    name: str
    location: str
    status: MissionStatus = MissionStatus.pending
    priority: int = Field(default=1, ge=1, le=5)
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)
    notes: Optional[str] = None


class AlertSeverity(str, Enum):
    info = "info"
    warning = "warning"
    critical = "critical"


class Alert(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    mission_id: Optional[int] = Field(default=None, foreign_key="mission.id")
    severity: AlertSeverity
    source: str
    message: str
    acknowledged: bool = False
    created_at: datetime = Field(default_factory=datetime.utcnow)
