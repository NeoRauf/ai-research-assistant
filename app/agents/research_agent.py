from app.logs.agent_logger import log_agent_step
from app.tools.search_web import search_web
from app.tools.read_url import read_url
from app.tools.summarize import summarize_text
from app.tools.compare_sources import compare_sources
from app.tools.generate_report import generate_final_report


async def run_research_agent(task_id: int, topic: str) -> str:

    await log_agent_step(
        task_id=task_id,
        step="started",
        message=f"Research agent started for topic: {topic}"
    )


    await log_agent_step(
        task_id=task_id,
        step="searching",
        message="Searching for simple information"
    )

    sources = await search_web(topic)

    summaries = []

    for index, source in enumerate(sources, start=1):
        await log_agent_step(
            task_id=task_id,
            step="reading",
            message=f"Reading source {index}: {source['title']}"
        )

        content = await read_url(source)

        await log_agent_step(
            task_id=task_id,
            step="summarizing",
            message=f"Summarizing source {index}: {source['title']}"
        )

        summary = await summarize_text(source, content)

        summaries.append(summary)

    await log_agent_step(
        task_id=task_id,
        step="comparing",
        message="Comparing source summaries"
    )

    comparison = await compare_sources(summaries)

    await log_agent_step(
        task_id=task_id,
        step="reporting",
        message="Creating final research report"
    )

    final_report = await generate_final_report(
        topic=topic,
        summaries=summaries,
        comparison=comparison
    )

    await log_agent_step(
        task_id=task_id,
        step="completed",
        message=f"Research agent completed successfully for topic: {topic}"
    )

    return final_report




