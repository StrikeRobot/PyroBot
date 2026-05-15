from fastapi import APIRouter, Depends, HTTPException
from sqlmodel import Session
from ..db import get_session
from ..schemas import MissionCreate, MissionRead, MissionUpdate
from ..services import mission_manager

router = APIRouter()


@router.get("/", response_model=list[MissionRead])
def list_missions(session: Session = Depends(get_session)):
    return mission_manager.list_missions(session)


@router.post("/", response_model=MissionRead, status_code=201)
def create_mission(data: MissionCreate, session: Session = Depends(get_session)):
    return mission_manager.create_mission(session, data)


@router.get("/{mission_id}", response_model=MissionRead)
def get_mission(mission_id: int, session: Session = Depends(get_session)):
    m = mission_manager.get_mission(session, mission_id)
    if not m:
        raise HTTPException(404, "Mission not found")
    return m


@router.patch("/{mission_id}", response_model=MissionRead)
def update_mission(mission_id: int, data: MissionUpdate, session: Session = Depends(get_session)):
    m = mission_manager.get_mission(session, mission_id)
    if not m:
        raise HTTPException(404, "Mission not found")
    return mission_manager.update_mission(session, m, data)


@router.post("/{mission_id}/activate", response_model=MissionRead)
def activate_mission(mission_id: int, session: Session = Depends(get_session)):
    m = mission_manager.get_mission(session, mission_id)
    if not m:
        raise HTTPException(404, "Mission not found")
    return mission_manager.activate_mission(session, m)


@router.delete("/{mission_id}", status_code=204)
def delete_mission(mission_id: int, session: Session = Depends(get_session)):
    m = mission_manager.get_mission(session, mission_id)
    if not m:
        raise HTTPException(404, "Mission not found")
    mission_manager.delete_mission(session, m)
