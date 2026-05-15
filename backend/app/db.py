import os
from sqlmodel import SQLModel, create_engine, Session
from .config import settings

os.makedirs("/data", exist_ok=True)

engine = create_engine(settings.database_url, echo=False)


def create_tables() -> None:
    SQLModel.metadata.create_all(engine)


def get_session():
    with Session(engine) as session:
        yield session
