import os
from pathlib import Path

from dotenv import load_dotenv


PROJECT_ROOT = Path(__file__).resolve().parents[1]
ENV_FILE = PROJECT_ROOT / ".env"

load_dotenv(dotenv_path=ENV_FILE)


def _get_env(name: str, default: str | None = None) -> str | None:
    value = os.getenv(name, default)
    if value is None:
        return None

    value = value.strip()
    return value or None


DATABASE_URL = _get_env("DATABASE_URL")

TAVILY_API_KEY = _get_env("TAVILY_API_KEY")
ANTHROPIC_API_KEY = _get_env("ANTHROPIC_API_KEY")
OPENAI_API_KEY = _get_env("OPENAI_API_KEY")

CLAUDE_MODEL = _get_env("CLAUDE_MODEL", "claude-sonnet-4-6")
