import math
import random
import time


GRID_SIZE = 16


class ThermalSimulator:
    """Generates a fake 16×16 thermal camera grid."""

    def __init__(self) -> None:
        self._t0 = time.time()
        # hotspot wanders slowly around the grid
        self._hx = GRID_SIZE // 2
        self._hy = GRID_SIZE // 2

    def snapshot(self) -> dict:
        t = time.time() - self._t0
        # drift hotspot
        self._hx = int((GRID_SIZE / 2) + (GRID_SIZE / 3) * math.sin(t / 8)) % GRID_SIZE
        self._hy = int((GRID_SIZE / 2) + (GRID_SIZE / 3) * math.cos(t / 11)) % GRID_SIZE

        peak = 120 + 60 * abs(math.sin(t / 20))
        ambient = 25.0
        grid: list[list[float]] = []
        for row in range(GRID_SIZE):
            row_data: list[float] = []
            for col in range(GRID_SIZE):
                dist = math.sqrt((row - self._hy) ** 2 + (col - self._hx) ** 2)
                val = ambient + (peak - ambient) * math.exp(-0.3 * dist)
                val += random.gauss(0, 1.5)
                row_data.append(round(val, 1))
            grid.append(row_data)

        return {
            "ts": time.time(),
            "grid": grid,
            "hotspot_x": self._hx,
            "hotspot_y": self._hy,
            "peak_temp": round(peak, 1),
        }


thermal_sim = ThermalSimulator()
