from pydantic import BaseModel


class AnalyticsResponse(BaseModel):
    total_documents: int
    total_questions: int