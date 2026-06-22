from app.clients.tavily_client import get_tavily_client

async def read_url(source: dict[str, str]) -> str:
    client = get_tavily_client()

    url = source["url"]

    if not url:
        return source.get("content", "")

    response = await client.extract(
        urls=url,
        extract_depth="basic",
        format="markdown"
    )

    results = response.get("results", [])

    if not results:
        return source.get("content", "")

    extracted_content = results[0].get("raw_content", "")

    if not extracted_content:
        return source.get("content", "")

    print(extracted_content)
    return extracted_content








