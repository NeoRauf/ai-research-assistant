from app.clients.claude_client import ask_claude
from app.utils.token_utils import trim_text_to_token_limit, count_tokens

async def summarize_text(source: dict[str, str], content: str) -> dict[str, str]:
    safe_content=trim_text_to_token_limit(content, max_tokens=2500)

    system_prompt = """
    You are a careful research assistant.
    Your job is to summarize source material clearly and honestly.
    Do not invent facts.
    Only use the provided source content.
    """

    user_prompt = f"""
    Summarize this source for a research report.

    Source title:
    {source["title"]}
    
    Source URL:
    {source["url"]}
    
    Approximate token count after trimming:
    {count_tokens(safe_content)}
    
    Source content:
    {safe_content}
    
    Return the summary with these sections:
    1. Main idea
    2. Key points
    3. Benefits or positive points
    4. Risks, limits, or concerns
    5. Useful facts for the final report
    """

    summary = await ask_claude(
        system_prompt=system_prompt,
        user_prompt=user_prompt,
        max_tokens=800,
    )

    return {
        "title": source["title"],
        "url": source["url"],
        "summary": summary
    }










