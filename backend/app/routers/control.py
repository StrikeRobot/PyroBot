from fastapi import APIRouter
from ..schemas import RobotCommand
from ..services.robot_state import robot_state

router = APIRouter()

VALID_ACTIONS = {
    "move_forward", "move_backward", "turn_left",
    "turn_right", "stop", "deploy_foam", "extend_arm",
}


@router.post("/command")
def send_command(cmd: RobotCommand):
    if cmd.action not in VALID_ACTIONS:
        return {"error": f"Unknown action: {cmd.action}"}
    robot_state.apply_command(cmd.action, cmd.value)
    return {"ok": True, "action": cmd.action, "mode": robot_state.mode}


@router.get("/status")
def get_status():
    return {
        "x": round(robot_state.x, 3),
        "y": round(robot_state.y, 3),
        "heading_deg": round(robot_state.heading_deg, 1),
        "speed_ms": round(robot_state.speed_ms, 2),
        "mode": robot_state.mode,
        "battery_pct": round(robot_state.battery_pct, 1),
    }
