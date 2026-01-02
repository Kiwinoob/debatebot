from fastapi import APIRouter, Depends, HTTPException, WebSocket, WebSocketDisconnect
from sqlalchemy.orm import Session
from typing import List
from uuid import UUID
from datetime import datetime
import asyncio

from ..database import get_db
from ..models import Debate, Argument
from ..schemas import DebateCreate, DebateResponse, ArgumentResponse
from ..debate_engine import DebateEngine

router = APIRouter(prefix="/api/debates", tags=["debates"])
debate_engine = DebateEngine()


@router.post("/", response_model=DebateResponse, status_code=201)
def create_debate(debate: DebateCreate, db: Session = Depends(get_db)):
    """Create a new debate"""
    db_debate = Debate(
        topic=debate.topic,
        persona_1="Pragmatist",
        persona_2="Idealist",
        status="pending",
    )
    db.add(db_debate)
    db.commit()
    db.refresh(db_debate)
    return db_debate


@router.get("/", response_model=List[DebateResponse])
def list_debates(skip: int = 0, limit: int = 20, db: Session = Depends(get_db)):
    """List all debates"""
    debates = (
        db.query(Debate)
        .order_by(Debate.created_at.desc())
        .offset(skip)
        .limit(limit)
        .all()
    )
    return debates


@router.get("/{debate_id}", response_model=DebateResponse)
def get_debate(debate_id: UUID, db: Session = Depends(get_db)):
    """Get specific debate with arguments"""
    debate = db.query(Debate).filter(Debate.id == debate_id).first()
    if not debate:
        raise HTTPException(status_code=404, detail="Debate not found")
    return debate


@router.websocket("/ws/{debate_id}")
async def debate_websocket(
    websocket: WebSocket, debate_id: UUID, db: Session = Depends(get_db)
):
    """WebSocket endpoint for real-time debate"""
    await websocket.accept()

    try:
        # Get debate
        debate = db.query(Debate).filter(Debate.id == debate_id).first()
        if not debate:
            await websocket.close(code=1008, reason="Debate not found")
            return

        # Update status to active
        debate.status = "active"
        db.commit()

        # Run debate
        conversation_history = []
        total_rounds = 5

        for round_num in range(1, total_rounds + 1):
            # Pragmatist's turn
            argument_1 = debate_engine.generate_argument(
                debate.topic, debate.persona_1, round_num, conversation_history
            )

            # Save to database
            db_arg_1 = Argument(
                debate_id=debate.id,
                persona=debate.persona_1,
                content=argument_1,
                round=round_num,
            )
            db.add(db_arg_1)
            db.commit()
            db.refresh(db_arg_1)

            conversation_history.append(
                {"persona": debate.persona_1, "content": argument_1}
            )

            # Send to frontend
            await websocket.send_json(
                {
                    "type": "argument",
                    "id": str(db_arg_1.id),
                    "persona": debate.persona_1,
                    "content": argument_1,
                    "round": round_num,
                    "created_at": db_arg_1.created_at.isoformat(),
                }
            )

            await asyncio.sleep(2)  # Delay for better UX

            # Idealist's turn
            argument_2 = debate_engine.generate_argument(
                debate.topic, debate.persona_2, round_num, conversation_history
            )

            db_arg_2 = Argument(
                debate_id=debate.id,
                persona=debate.persona_2,
                content=argument_2,
                round=round_num,
            )
            db.add(db_arg_2)
            db.commit()
            db.refresh(db_arg_2)

            conversation_history.append(
                {"persona": debate.persona_2, "content": argument_2}
            )

            await websocket.send_json(
                {
                    "type": "argument",
                    "id": str(db_arg_2.id),
                    "persona": debate.persona_2,
                    "content": argument_2,
                    "round": round_num,
                    "created_at": db_arg_2.created_at.isoformat(),
                }
            )

            await asyncio.sleep(2)

        # Generate summary
        all_args = db.query(Argument).filter(Argument.debate_id == debate.id).all()
        args_dict = [
            {"persona": a.persona, "content": a.content, "round": a.round}
            for a in all_args
        ]
        summary = debate_engine.generate_summary(debate.topic, args_dict)

        # Update debate
        debate.summary = summary
        debate.status = "completed"
        debate.completed_at = datetime.utcnow()
        db.commit()

        # Send summary
        await websocket.send_json({"type": "summary", "content": summary})

        # Send completion
        await websocket.send_json({"type": "complete"})

    except WebSocketDisconnect:
        print(f"WebSocket disconnected for debate {debate_id}")
    except Exception as e:
        print(f"Error in WebSocket: {e}")
        await websocket.send_json({"type": "error", "message": str(e)})
    finally:
        await websocket.close()
