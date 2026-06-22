import asyncio
import json
from datetime import datetime, timezone
from pathlib import Path

LOG_DIR = Path("agent_logs")
LOG_FILE = LOG_DIR / "research_logs.jsonl"

def write_log_line(line: str):
    LOG_DIR.mkdir(exist_ok=True)

    with LOG_FILE.open("a", encoding="utf-8") as file:
        file.write(line)

async def log_agent_step(task_id: int, step: str, message: str):
    log_data = {
        "task_id": task_id,
        "step": step,
        "message": message,
        "created_at": datetime.now(timezone.utc).isoformat()
    }

    line = json.dumps(log_data, ensure_ascii=False) + "\n"

    await asyncio.to_thread(write_log_line, line)


def read_logs_for_task_sync(task_id: int):
    if not LOG_FILE.exists():
        return []

    logs = []

    with LOG_FILE.open("r", encoding="utf-8") as file:
        for line in file:
            log_data = json.loads(line)

            if log_data["task_id"] == task_id:
                logs.append(log_data)

    return logs

async def get_logs_for_task(task_id:int):
    return await asyncio.to_thread(read_logs_for_task_sync, task_id)




















