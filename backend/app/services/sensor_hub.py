import math
import random
import time


class SensorHub:
    """Generates simulated sensor readings for the firefighter robot."""

    def __init__(self) -> None:
        self._t0 = time.time()
        self._noise_seed = random.random() * 100

    def read(self) -> dict:
        t = time.time() - self._t0
        # oscillating fire temperature with random spikes
        base_temp = 45 + 30 * abs(math.sin(t / 20)) + random.gauss(0, 2)
        # gas ppm correlates loosely with temperature
        base_gas = 20 + 35 * abs(math.sin(t / 25 + 0.5)) + random.gauss(0, 3)
        # smoke density varies independently
        smoke = max(0.0, 30 + 20 * math.sin(t / 15) + random.gauss(0, 5))
        return {
            "temperature_c": round(max(20.0, base_temp), 2),
            "gas_ppm": round(max(0.0, base_gas), 2),
            "smoke_density": round(smoke, 2),
        }


sensor_hub = SensorHub()
