from datetime import datetime, timezone
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from pydantic import BaseModel
import uuid

from database import get_db
from models import UserInteraction

router = APIRouter(prefix="/api/interactions", tags=["interactions"])


class InteractionIn(BaseModel):
    user_id: str
    article_id: str
    interacted_at: datetime | None = None


class InteractionOut(BaseModel):
    id: uuid.UUID
    user_id: str
    article_id: uuid.UUID
    interacted_at: datetime

    class Config:
        from_attributes = True


@router.post("", response_model=InteractionOut, status_code=201)
def log_interaction(body: InteractionIn, db: Session = Depends(get_db)):
    interaction = UserInteraction(
        user_id=body.user_id,
        article_id=body.article_id,
        interacted_at=body.interacted_at or datetime.now(timezone.utc),
    )
    db.add(interaction)
    db.commit()
    db.refresh(interaction)
    return interaction
