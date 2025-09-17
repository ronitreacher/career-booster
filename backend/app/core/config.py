from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding='utf-8')

    OPENAI_API_KEY: str = "default_key_if_not_set"

settings = Settings()
