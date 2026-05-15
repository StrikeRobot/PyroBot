import asyncio
import time
from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from ..config import settings
from ..services.sensor_hub import sensor_hub
from ..services.robot_state import robot_state
from ..services.alert_engine import evaluate

router = APIRouter()

_connections: set[WebSocket] = set()


@router.websocket("/ws/telemetry")
async def telemetry_ws(websocket: WebSocket):
    await websocket.accept()
    _connections.add(websocket)
    try:
        interval = settings.telemetry_interval_ms / 1000.0
        while True:
            robot_state.tick(interval)
            readings = sensor_hub.read()
            alerts = evaluate(
                readings["temperature_c"],
                readings["gas_ppm"],
                readings["smoke_density"],
            )
            frame = {
                "type": "telemetry",
                "ts": time.time(),
                "temperature_c": readings["temperature_c"],
                "gas_ppm": readings["gas_ppm"],
                "smoke_density": readings["smoke_density"],
                "battery_pct": round(robot_state.battery_pct, 1),
                "x": round(robot_state.x, 3),
                "y": round(robot_state.y, 3),
                "heading_deg": round(robot_state.heading_deg, 1),
                "speed_ms": round(robot_state.speed_ms, 2),
                "mode": robot_state.mode,
                "alerts": alerts,
            }
            await websocket.send_json(frame)
            await asyncio.sleep(interval)
    except WebSocketDisconnect:
        pass
    finally:
        _connections.discard(websocket)
