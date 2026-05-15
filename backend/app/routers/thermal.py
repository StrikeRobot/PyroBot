from fastapi import APIRouter
from ..schemas import ThermalSnapshot
from ..services.thermal_sim import thermal_sim

router = APIRouter()


@router.get("/snapshot", response_model=ThermalSnapshot)
def get_thermal_snapshot():
    return thermal_sim.snapshot()
