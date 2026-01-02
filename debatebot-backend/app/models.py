from sqlalchemy import Column, String, Integer, Text, DateTime, ForeignKey
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship
from datetime import datetime
import uuid
from .database import Base


class Debate(Base):
    __tablename__ = "debates"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    topic = Column(String(200), nullable=False)
    persona_1 = Column(String(50), nullable=False, default="Pragmatist")
    persona_2 = Column(String(50), nullable=False, default="Idealist")
    status = Column(String(20), nullable=False, default="pending")
    winner = Column(String(50))
    summary = Column(Text)
    created_at = Column(DateTime, default=datetime.utcnow)
    completed_at = Column(DateTime)

    arguments = relationship(
        "Argument", back_populates="debate", cascade="all, delete-orphan"
    )
    votes = relationship("Vote", back_populates="debate", cascade="all, delete-orphan")


class Argument(Base):
    __tablename__ = "arguments"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    debate_id = Column(UUID(as_uuid=True), ForeignKey("debates.id", ondelete="CASCADE"))
    persona = Column(String(50), nullable=False)
    content = Column(Text, nullable=False)
    round = Column(Integer, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    debate = relationship("Debate", back_populates="arguments")


class Vote(Base):
    __tablename__ = "votes"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    debate_id = Column(UUID(as_uuid=True), ForeignKey("debates.id", ondelete="CASCADE"))
    persona_voted = Column(String(50), nullable=False)
    voter_ip = Column(String(45), nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    debate = relationship("Debate", back_populates="votes")
