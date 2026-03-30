from typing import List, Optional
from fastapi import APIRouter, Depends, Query, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy.sql.expression import func
from pydantic import BaseModel
from datetime import datetime
import uuid

from database import get_db
from models import Article

router = APIRouter(prefix="/api/articles", tags=["articles"])


class ArticleOut(BaseModel):
    id: uuid.UUID
    title: str
    category: str
    tags: List[str]
    content: str
    published_at: datetime
    image_url: Optional[str]

    class Config:
        from_attributes = True


@router.get("", response_model=List[ArticleOut])
def list_articles(
    limit: int = Query(20, ge=1, le=100),
    offset: int = Query(0, ge=0),
    category: Optional[str] = None,
    db: Session = Depends(get_db),
):
    q = db.query(Article)
    if category:
        q = q.filter(Article.category == category)
    q = q.order_by(func.random())
    return q.offset(offset).limit(limit).all()


@router.get("/categories", response_model=List[str])
def list_categories(db: Session = Depends(get_db)):
    rows = db.query(Article.category).distinct().order_by(Article.category).all()
    return [r[0] for r in rows]


@router.get("/{article_id}", response_model=ArticleOut)
def get_article(article_id: str, db: Session = Depends(get_db)):
    article = db.query(Article).filter(Article.id == article_id).first()
    if not article:
        raise HTTPException(status_code=404, detail="Article not found")
    return article
