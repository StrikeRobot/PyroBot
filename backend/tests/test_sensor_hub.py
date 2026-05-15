from app.services.sensor_hub import SensorHub
from app.services.alert_engine import evaluate
from app.services.thermal_sim import ThermalSimulator, GRID_SIZE
from app.services.robot_state import RobotState


def test_sensor_hub_returns_expected_keys():
    hub = SensorHub()
    reading = hub.read()
    assert "temperature_c" in reading
    assert "gas_ppm" in reading
    assert "smoke_density" in reading


def test_sensor_values_are_positive():
    hub = SensorHub()
    for _ in range(10):
        r = hub.read()
        assert r["temperature_c"] >= 0
        assert r["gas_ppm"] >= 0
        assert r["smoke_density"] >= 0


def test_alert_engine_fires_on_high_temp():
    alerts = evaluate(temperature_c=90.0, gas_ppm=10.0, smoke_density=5.0)
    assert any("TEMP" in a for a in alerts)


def test_alert_engine_fires_on_high_gas():
    alerts = evaluate(temperature_c=30.0, gas_ppm=70.0, smoke_density=5.0)
    assert any("GAS" in a for a in alerts)


def test_alert_engine_no_alerts_normal():
    alerts = evaluate(temperature_c=30.0, gas_ppm=10.0, smoke_density=10.0)
    assert alerts == []


def test_thermal_grid_dimensions():
    sim = ThermalSimulator()
    snap = sim.snapshot()
    assert len(snap["grid"]) == GRID_SIZE
    assert all(len(row) == GRID_SIZE for row in snap["grid"])


def test_thermal_peak_temp_positive():
    sim = ThermalSimulator()
    snap = sim.snapshot()
    assert snap["peak_temp"] > 0


def test_robot_state_move_forward():
    state = RobotState()
    state.apply_command("move_forward", 2.0)
    assert state.speed_ms == 2.0
    assert state.mode == "navigating"


def test_robot_state_stop():
    state = RobotState()
    state.apply_command("move_forward", 1.0)
    state.apply_command("stop", None)
    assert state.speed_ms == 0.0
    assert state.mode == "standby"


def test_robot_state_turn():
    state = RobotState()
    initial = state.heading_deg
    state.apply_command("turn_right", None)
    assert state.heading_deg == (initial + 15) % 360
