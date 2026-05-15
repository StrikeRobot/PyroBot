from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .config import settings
from .events import on_startup, on_shutdown
from .routers import missions, alerts, control, thermal, telemetry


@asynccontextmanager
async def lifespan(app: FastAPI):
    on_startup()
    yield
    on_shutdown()


app = FastAPI(title="PyroBot API", version="1.0.0", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.origins_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(missions.router, prefix="/missions", tags=["missions"])
app.include_router(alerts.router, prefix="/alerts", tags=["alerts"])
app.include_router(control.router, prefix="/robot", tags=["control"])
app.include_router(thermal.router, prefix="/thermal", tags=["thermal"])
app.include_router(telemetry.router, tags=["telemetry"])


@app.get("/health")
def health() -> dict:
    return {"status": "ok"}
