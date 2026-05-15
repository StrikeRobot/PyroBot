from .db import create_tables
from .services.robot_state import robot_state


def on_startup() -> None:
    create_tables()
    robot_state.reset()


def on_shutdown() -> None:
    pass
