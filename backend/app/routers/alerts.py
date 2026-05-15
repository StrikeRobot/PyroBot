from fastapi import APIRouter, Depends, HTTPException
from sqlmodel import Session, select
from ..db import get_session
from ..models import Alert
from ..schemas import AlertCreate, AlertRead

router = APIRouter()


@router.get("/", response_model=list[AlertRead])
def list_alerts(limit: int = 50, session: Session = Depends(get_session)):
    alerts = session.exec(
        select(Alert).order_by(Alert.created_at.desc()).limit(limit)
    ).all()
    return list(alerts)


@router.post("/", response_model=AlertRead, status_code=201)
def create_alert(data: AlertCreate, session: Session = Depends(get_session)):
    alert = Alert(**data.model_dump())
    session.add(alert)
    session.commit()
    session.refresh(alert)
    return alert


@router.post("/{alert_id}/acknowledge", response_model=AlertRead)
def acknowledge_alert(alert_id: int, session: Session = Depends(get_session)):
    alert = session.get(Alert, alert_id)
    if not alert:
        raise HTTPException(404, "Alert not found")
    alert.acknowledged = True
    session.add(alert)
    session.commit()
    session.refresh(alert)
    return alert


@router.delete("/{alert_id}", status_code=204)
def delete_alert(alert_id: int, session: Session = Depends(get_session)):
    alert = session.get(Alert, alert_id)
    if not alert:
        raise HTTPException(404, "Alert not found")
    session.delete(alert)
    session.commit()
