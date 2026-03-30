from typing import List, Optional
from datetime import datetime
from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from sqlalchemy import func, desc
import uuid
import random

from database import get_db
from models import Article, UserInteraction
from pydantic import BaseModel

router = APIRouter(prefix="/api/recommendations", tags=["recommendations"])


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
def get_recommendations(
    user_id: str = Query(...),
    limit: int = Query(20, ge=1, le=100),
    db: Session = Depends(get_db),
):
    # Articles the user already read
    read_rows = (
        db.query(UserInteraction.article_id)
        .filter(UserInteraction.user_id == user_id)
        .all()
    )
    read_ids = [str(r[0]) for r in read_rows]

    if not read_ids:
        # No history — return random articles
        all_articles = db.query(Article).all()
        random.shuffle(all_articles)
        return all_articles[:limit]

    # Top categories by interaction count
    top_categories_rows = (
        db.query(Article.category, func.count().label("cnt"))
        .filter(Article.id.in_(read_ids))
        .group_by(Article.category)
        .order_by(desc("cnt"))
        .limit(5)
        .all()
    )
    fav_categories = [row[0] for row in top_categories_rows]

    # Top tags from read articles
    read_articles = db.query(Article).filter(Article.id.in_(read_ids)).all()
    tag_freq: dict = {}
    for a in read_articles:
        for t in a.tags:
            tag_freq[t] = tag_freq.get(t, 0) + 1
    top_tags = sorted(tag_freq, key=tag_freq.get, reverse=True)[:10]

    # Candidates: unread articles in favourite categories
    candidates = (
        db.query(Article)
        .filter(
            Article.id.notin_(read_ids),
            Article.category.in_(fav_categories),
        )
        .all()
    )

    # Score by tag overlap
    def score(article):
        return sum(1 for t in article.tags if t in top_tags)

    candidates.sort(key=score, reverse=True)
    results = candidates[:limit]

    # Pad with random unread if not enough
    if len(results) < limit:
        existing_ids = {str(a.id) for a in results} | set(read_ids)
        padding = [
            a for a in db.query(Article).all()
            if str(a.id) not in existing_ids
        ]
        random.shuffle(padding)
        results.extend(padding[:limit - len(results)])

    return results
