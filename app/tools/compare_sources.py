from app.clients.claude_client import ask_claude


async def compare_sources(summaries: list[dict[str, str]]) -> str:
    summary_text = ""

    for index, summary in enumerate(summaries, start=1):
        summary_text+=f"""
        Source {index}
        Title: {summary["title"]}
        URL: {summary["url"]}
        
        Summary:
        {summary["summary"]}
        
        ---
        """

    system_prompt = """
    You are a careful research comparison assistant.
    Your job is to compare source summaries.
    Do not invent facts.
    Only compare the provided summaries.
    """

    user_prompt = f"""
    Compare the following source summaries.

    Source summaries:
    {summary_text}

    Return the comparison with these sections:
    1. What the sources agree on
    2. What the sources emphasize differently
    3. Possible contradictions or uncertainty
    4. Which source seems most useful and why
    5. What should be included in the final report
    """

    comparison = await ask_claude(
        system_prompt=system_prompt,
        user_prompt=user_prompt,
        max_tokens=900
    )
    return comparison






