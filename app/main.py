from contextlib import asynccontextmanager

from fastapi import FastAPI, Depends, HTTPException, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database.db import create_tables, get_db
from app.database.models import ResearchTask
from app.schemas.research import ResearchRequest, ResearchResponse
from app.logs.agent_logger import get_logs_for_task
from app.services.research_service import process_research_task

@asynccontextmanager
async def lifespan(app: FastAPI):
    print("app is starting")
    await create_tables()
    yield
    print("app is ending")
app = FastAPI(
    title="AI Research Agent",
    description="Simple asynchronous AI research assistant",
    version="1.0.0",
    lifespan=lifespan
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173","http://127.0.0.1:8000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"message": "AI Research Agent is running"}


@app.post("/research", response_model=ResearchResponse)
async def create_research_task(
    request: ResearchRequest,
    background_tasks: BackgroundTasks,
    db: AsyncSession = Depends(get_db)
):
    new_task = ResearchTask(
        topic=request.topic,
        status="queued",
        final_report=None
    )

    db.add(new_task)
    await db.commit()
    await db.refresh(new_task)

    background_tasks.add_task(
        process_research_task,
        new_task.id
    )

    return new_task


@app.get("/research")
async def get_research_tasks(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(ResearchTask).order_by(ResearchTask.id.desc()))

    tasks=result.scalars().all()

    return tasks


@app.get("/research/ids/{task_id}", response_model=ResearchResponse)
async def get_research_by_id(
        task_id: int,
        db: AsyncSession = Depends(get_db)
):
    result = await db.execute(
        select(ResearchTask).where(ResearchTask.id==task_id)
    )

    task = result.scalar_one_or_none()

    if task is None:
        raise HTTPException(
            status_code=404,
            detail="Research task not found"
        )

    return task


@app.get("/research/topics/{task_topic}")
async def get_research_by_topic(task_topic: str, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(ResearchTask).where(ResearchTask.topic==task_topic))

    tasks = result.scalars().all()
    return [
        {
        "id": task.id,
        "topic": task.topic
        }
        for task in tasks
    ]


@app.get("/research/ids/{task_id}/logs")
async def get_research_logs(
        task_id: int
):
    logs = await get_logs_for_task(task_id)

    return {
        "task_id": task_id,
        "logs": logs
    }







