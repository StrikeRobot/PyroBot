from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    database_url: str = "sqlite:////data/pyrobot.db"
    cors_origins: str = "http://localhost:3000"
    telemetry_interval_ms: int = 500
    temp_alert_threshold: float = 80.0
    gas_alert_threshold: float = 60.0

    @property
    def origins_list(self) -> list[str]:
        return [o.strip() for o in self.cors_origins.split(",")]


settings = Settings()
