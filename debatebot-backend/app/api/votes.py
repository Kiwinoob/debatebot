from fastapi import APIRouter, Depends, HTTPException, Request
from sqlalchemy.orm import Session
from sqlalchemy import func
from uuid import UUID

from ..database import get_db
from ..models import Vote, Debate
from ..schemas import VoteCreate, VoteResponse

router = APIRouter(prefix="/api/debates", tags=["votes"])


@router.post("/{debate_id}/vote")
def cast_vote(
    debate_id: UUID, vote: VoteCreate, request: Request, db: Session = Depends(get_db)
):
    """Cast a vote for a debate"""
    # Get voter IP
    voter_ip = request.client.host

    # Check if debate exists
    debate = db.query(Debate).filter(Debate.id == debate_id).first()
    if not debate:
        raise HTTPException(status_code=404, detail="Debate not found")

    # Check if already voted
    existing_vote = (
        db.query(Vote)
        .filter(Vote.debate_id == debate_id, Vote.voter_ip == voter_ip)
        .first()
    )

    if existing_vote:
        raise HTTPException(status_code=400, detail="Already voted on this debate")

    # Validate persona
    if vote.persona_voted not in [debate.persona_1, debate.persona_2]:
        raise HTTPException(status_code=400, detail="Invalid persona")

    # Create vote
    db_vote = Vote(
        debate_id=debate_id, persona_voted=vote.persona_voted, voter_ip=voter_ip
    )
    db.add(db_vote)
    db.commit()

    return {"message": "Vote recorded successfully"}


@router.get("/{debate_id}/votes", response_model=VoteResponse)
def get_votes(debate_id: UUID, db: Session = Depends(get_db)):
    """Get vote counts for a debate"""
    debate = db.query(Debate).filter(Debate.id == debate_id).first()
    if not debate:
        raise HTTPException(status_code=404, detail="Debate not found")

    # Count votes
    persona_1_votes = (
        db.query(func.count(Vote.id))
        .filter(Vote.debate_id == debate_id, Vote.persona_voted == debate.persona_1)
        .scalar()
        or 0
    )

    persona_2_votes = (
        db.query(func.count(Vote.id))
        .filter(Vote.debate_id == debate_id, Vote.persona_voted == debate.persona_2)
        .scalar()
        or 0
    )

    total = persona_1_votes + persona_2_votes

    return {
        "persona_1": debate.persona_1,
        "persona_2": debate.persona_2,
        "persona_1_votes": persona_1_votes,
        "persona_2_votes": persona_2_votes,
        "total_votes": total,
        "persona_1_percentage": (persona_1_votes / total * 100) if total > 0 else 0,
        "persona_2_percentage": (persona_2_votes / total * 100) if total > 0 else 0,
    }
