from pydantic_settings import BaseSettings
from pathlib import Path

# Resolve the .env located in the TicketBridge root (parent of backend/)
_HERE = Path(__file__).resolve().parent          # app/core/
_BACKEND = _HERE.parent.parent                   # backend/
_PROJECT = _BACKEND.parent                       # TicketBridge/
_ENV_FILE = _PROJECT / ".env"

class Settings(BaseSettings):
    PROJECT_NAME: str = "TicketBridge"
    DATABASE_URL: str = "sqlite:///./ticketbridge.db"
    REDIS_URL: str = "redis://localhost:6379/0"
    CELERY_BROKER_URL: str = "redis://localhost:6379/1"
    CELERY_RESULT_BACKEND: str = "redis://localhost:6379/1"
    SECRET_KEY: str = "b7b85592fc6203cf36f2beee63ed9c61266b039dbbc6a22aa2b0eace614caec7"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60

    SMTP_SERVER: str | None = None
    SMTP_PORT: int | None = None
    SMTP_USER: str | None = None
    SMTP_PASSWORD: str | None = None

    model_config = {
        "env_file": [str(_ENV_FILE), str(_BACKEND / ".env"), ".env"],
        "env_file_encoding": "utf-8",
        "extra": "ignore",
    }

settings = Settings()
