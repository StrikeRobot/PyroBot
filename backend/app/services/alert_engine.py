from ..config import settings


def evaluate(temperature_c: float, gas_ppm: float, smoke_density: float) -> list[str]:
    """Return list of alert messages triggered by current sensor values."""
    alerts: list[str] = []
    if temperature_c >= settings.temp_alert_threshold:
        alerts.append(f"HIGH TEMP: {temperature_c:.1f}°C exceeds threshold")
    if gas_ppm >= settings.gas_alert_threshold:
        alerts.append(f"GAS HAZARD: {gas_ppm:.1f} ppm detected")
    if smoke_density >= 45:
        alerts.append(f"DENSE SMOKE: density {smoke_density:.1f}")
    return alerts
