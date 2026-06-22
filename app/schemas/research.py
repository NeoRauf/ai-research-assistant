from pydantic import BaseModel, ConfigDict

class ResearchRequest(BaseModel):
    topic: str

class ResearchResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    topic: str
    status: str
    final_report: str | None


















