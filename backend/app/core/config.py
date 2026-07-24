from pydantic_settings import BaseSettings


class Settings(BaseSettings):

    PROJECT_NAME: str = "AI Powered Knowledge Assistant"

    DATABASE_URL: str = (
        "postgresql://postgres:root@localhost:5432/forecast_db"
    )

    SECRET_KEY: str = "your_secret_key_here"

    ALGORITHM: str = "HS256"

    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60

    GEMINI_API_KEY: str = ""

    class Config:
        env_file = ".env"


settings = Settings()