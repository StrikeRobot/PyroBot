from datetime import datetime
from sqlmodel import Session, select
from ..models import Mission, MissionStatus
from ..schemas import MissionCreate, MissionUpdate


def create_mission(session: Session, data: MissionCreate) -> Mission:
    mission = Mission(**data.model_dump())
    session.add(mission)
    session.commit()
    session.refresh(mission)
    return mission


def list_missions(session: Session) -> list[Mission]:
    return list(session.exec(select(Mission).order_by(Mission.created_at.desc())).all())


def get_mission(session: Session, mission_id: int) -> Mission | None:
    return session.get(Mission, mission_id)


def update_mission(session: Session, mission: Mission, data: MissionUpdate) -> Mission:
    for field, value in data.model_dump(exclude_unset=True).items():
        setattr(mission, field, value)
    mission.updated_at = datetime.utcnow()
    session.add(mission)
    session.commit()
    session.refresh(mission)
    return mission


def delete_mission(session: Session, mission: Mission) -> None:
    session.delete(mission)
    session.commit()


def activate_mission(session: Session, mission: Mission) -> Mission:
    # deactivate any currently active mission first
    active = session.exec(
        select(Mission).where(Mission.status == MissionStatus.active)
    ).first()
    if active and active.id != mission.id:
        active.status = MissionStatus.aborted
        active.updated_at = datetime.utcnow()
        session.add(active)

    mission.status = MissionStatus.active
    mission.updated_at = datetime.utcnow()
    session.add(mission)
    session.commit()
    session.refresh(mission)
    return mission
