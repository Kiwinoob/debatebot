from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime
from uuid import UUID


class DebateCreate(BaseModel):
    topic: str = Field(..., min_length=10, max_length=200)


class ArgumentResponse(BaseModel):
    id: UUID
    persona: str
    content: str
    round: int
    created_at: datetime

    class Config:
        from_attributes = True


class VoteCreate(BaseModel):
    persona_voted: str


class VoteResponse(BaseModel):
    persona_1: str
    persona_2: str
    persona_1_votes: int
    persona_2_votes: int
    total_votes: int
    persona_1_percentage: float
    persona_2_percentage: float


class DebateResponse(BaseModel):
    id: UUID
    topic: str
    persona_1: str
    persona_2: str
    status: str
    winner: Optional[str] = None
    summary: Optional[str] = None
    created_at: datetime
    completed_at: Optional[datetime] = None
    arguments: List[ArgumentResponse] = []

    class Config:
        from_attributes = True
