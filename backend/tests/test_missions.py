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
    def override():
        yield session

    app.dependency_overrides[get_session] = override
    with TestClient(app) as client:
        yield client
    app.dependency_overrides.clear()


def test_create_mission(client: TestClient):
    resp = client.post(
        "/missions/",
        json={"name": "Sector 7 Fire", "location": "Building A", "priority": 3},
    )
    assert resp.status_code == 201
    data = resp.json()
    assert data["name"] == "Sector 7 Fire"
    assert data["status"] == "pending"


def test_list_missions_empty(client: TestClient):
    resp = client.get("/missions/")
    assert resp.status_code == 200
    assert resp.json() == []


def test_activate_mission(client: TestClient):
    create = client.post(
        "/missions/",
        json={"name": "Fire Alpha", "location": "Zone 1"},
    )
    mid = create.json()["id"]
    resp = client.post(f"/missions/{mid}/activate")
    assert resp.status_code == 200
    assert resp.json()["status"] == "active"


def test_update_mission_notes(client: TestClient):
    create = client.post(
        "/missions/",
        json={"name": "Recon", "location": "Roof"},
    )
    mid = create.json()["id"]
    resp = client.patch(f"/missions/{mid}", json={"notes": "Thermal spike detected"})
    assert resp.status_code == 200
    assert resp.json()["notes"] == "Thermal spike detected"


def test_delete_mission(client: TestClient):
    create = client.post("/missions/", json={"name": "Del Test", "location": "X"})
    mid = create.json()["id"]
    resp = client.delete(f"/missions/{mid}")
    assert resp.status_code == 204
    assert client.get(f"/missions/{mid}").status_code == 404
