from tavily import AsyncTavilyClient
from app.config import TAVILY_API_KEY


def get_tavily_client() -> AsyncTavilyClient:
    if not TAVILY_API_KEY:
        raise ValueError("TAVILY_API_KEY is missing. Check your .env file.")

    return AsyncTavilyClient(api_key=TAVILY_API_KEY)














