from sqlalchemy import select

from app.agents.research_agent import run_research_agent
from app.database.db import AsyncSessionLocal
from app.database.models import ResearchTask
from app.logs.agent_logger import log_agent_step



async def process_research_task(task_id: int):
    async with AsyncSessionLocal() as db:
        result = await db.execute(
            select(ResearchTask).where(ResearchTask.id==task_id)
        )

        task = result.scalar_one_or_none()

        if task is None:
            await log_agent_step(
                task_id=task_id,
                step="failed",
                message="Research task not found in database"
            )
            return

        try:
            task.status = "running"
            await db.commit()
            await db.refresh(task)

            final_report = await run_research_agent(
                task_id=task_id,
                topic=task.topic
            )

            task.status = "completed"
            task.final_report = final_report

            await db.commit()
            await db.refresh(task)

        except Exception as error:
            await db.rollback()

            result = await db.execute(
                select(ResearchTask).where(ResearchTask.id==task_id)
            )
            failed_task = result.scalar_one_or_none()

            if failed_task is not None:
                failed_task.status = "failed"
                failed_task.final_report = f"Research failed: {str(error)}"

                await db.commit()

            await log_agent_step(
                task_id=task_id,
                step="failed",
                message=f"Research task failed: {str(error)}"
            )





