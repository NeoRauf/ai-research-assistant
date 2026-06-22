from app.clients.tavily_client import get_tavily_client

async def search_web(topic: str) -> list[dict[str,str]]:
    client = get_tavily_client()

    response = await client.search(
        query=topic,
        search_depth='basic',
        max_results=3,
        include_answer=False,
        include_raw_content=False
    )

    results = response.get("results", [])

    sources = []

    for result in results:

        source = {
            "title": result.get("title", "No title"),
            "url": result.get("url", ""),
            "content": result.get("content", "")
        }

        sources.append(source)

    return sources











