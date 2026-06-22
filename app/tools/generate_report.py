from app.clients.claude_client import ask_claude


async def generate_final_report(
    topic: str,
    summaries: list[dict[str, str]],
    comparison: str
) -> str:
    sources_text = ""

    for index, summary in enumerate(summaries, start=1):
        sources_text += f"""
Source {index}
Title: {summary["title"]}
URL: {summary["url"]}

Summary:
{summary["summary"]}

---
"""

    system_prompt = """
You are a professional research assistant.
Your job is to write a clear structured research report.
Use only the provided summaries and comparison.
Do not invent sources, numbers, or claims.
"""

    user_prompt = f"""
Write a structured research report.

Topic:
{topic}

Source summaries:
{sources_text}

Source comparison:
{comparison}

Report structure:
1. Title
2. Short introduction
3. Main findings
4. Benefits or positive aspects
5. Risks, limitations, or concerns
6. Comparison of sources
7. Conclusion
8. Sources list with URLs

Write in clear English.
"""

    final_report = await ask_claude(
        system_prompt=system_prompt,
        user_prompt=user_prompt,
        max_tokens=1400
    )

    return final_report