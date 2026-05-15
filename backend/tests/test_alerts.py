import pytest
from fastapi.testclient import TestClient
from sqlmodel import SQLModel, create_engine, Session
from sqlmodel.pool import StaticPool

from app.main import app
from app.db import get_session


@pytest.fixture(name="session")
def session_fixture():
    engine = create_engine(
        "sqlite://",
        connect_args={"check_same_thread": False},
        poolclass=StaticPool,
    )
    SQLModel.metadata.create_all(engine)
    with Session(engine) as session:
        yield session


@pytest.fixture(name="client")
def client_fixture(session: Session):
    app.dependency_overrides[get_session] = lambda: session
    with TestClient(app) as client:
        yield client
    app.dependency_overrides.clear()


def test_create_alert(client: TestClient):
    resp = client.post(
        "/alerts/",
        json={"severity": "critical", "source": "thermal", "message": "Temp 95°C"},
    )
    assert resp.status_code == 201
    assert resp.json()["severity"] == "critical"


def test_list_alerts(client: TestClient):
    client.post("/alerts/", json={"severity": "warning", "source": "gas", "message": "Gas 65 ppm"})
    resp = client.get("/alerts/")
    assert resp.status_code == 200
    assert len(resp.json()) >= 1


def test_acknowledge_alert(client: TestClient):
    create = client.post(
        "/alerts/",
        json={"severity": "info", "source": "smoke", "message": "Smoke clearing"},
    )
    aid = create.json()["id"]
    resp = client.post(f"/alerts/{aid}/acknowledge")
    assert resp.status_code == 200
    assert resp.json()["acknowledged"] is True
