import math
import time
from dataclasses import dataclass, field


@dataclass
class RobotState:
    x: float = 0.0
    y: float = 0.0
    heading_deg: float = 0.0
    speed_ms: float = 0.0
    mode: str = "standby"
    battery_pct: float = 100.0
    _start_time: float = field(default_factory=time.time, repr=False)
    _dx: float = field(default=0.0, repr=False)
    _dy: float = field(default=0.0, repr=False)

    def reset(self) -> None:
        self.x = 0.0
        self.y = 0.0
        self.heading_deg = 0.0
        self.speed_ms = 0.0
        self.mode = "standby"
        self.battery_pct = 100.0
        self._start_time = time.time()
        self._dx = 0.0
        self._dy = 0.0

    def apply_command(self, action: str, value: float | None) -> None:
        speed = value if value is not None else 1.0
        match action:
            case "move_forward":
                self.speed_ms = min(speed, 3.0)
                self.mode = "navigating"
                rad = math.radians(self.heading_deg)
                self._dx = math.cos(rad) * self.speed_ms
                self._dy = math.sin(rad) * self.speed_ms
            case "move_backward":
                self.speed_ms = min(speed, 3.0)
                self.mode = "navigating"
                rad = math.radians(self.heading_deg)
                self._dx = -math.cos(rad) * self.speed_ms
                self._dy = -math.sin(rad) * self.speed_ms
            case "turn_left":
                self.heading_deg = (self.heading_deg - 15) % 360
            case "turn_right":
                self.heading_deg = (self.heading_deg + 15) % 360
            case "stop":
                self.speed_ms = 0.0
                self._dx = 0.0
                self._dy = 0.0
                self.mode = "standby"
            case "deploy_foam":
                self.mode = "suppressing"
            case "extend_arm":
                self.mode = "extending"

    def tick(self, dt: float = 0.5) -> None:
        self.x += self._dx * dt
        self.y += self._dy * dt
        # slow battery drain
        self.battery_pct = max(0.0, self.battery_pct - 0.002)


robot_state = RobotState()
