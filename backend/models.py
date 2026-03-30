import uuid
import json
from datetime import datetime, timezone
from sqlalchemy import Column, String, Text, DateTime, TypeDecorator, VARCHAR
from sqlalchemy.dialects.postgresql import UUID as PG_UUID
from sqlalchemy import types
from database import Base


class JSONList(TypeDecorator):
    """Stores a Python list as a JSON string — works with SQLite and PostgreSQL."""
    impl = Text
    cache_ok = True

    def process_bind_param(self, value, dialect):
        if value is None:
            return "[]"
        return json.dumps(value)

    def process_result_value(self, value, dialect):
        if value is None:
            return []
        return json.loads(value)


class GUID(TypeDecorator):
    """Platform-independent GUID — uses PostgreSQL UUID natively, TEXT for SQLite."""
    impl = VARCHAR(36)
    cache_ok = True

    def process_bind_param(self, value, dialect):
        if value is None:
            return None
        return str(value)

    def process_result_value(self, value, dialect):
        if value is None:
            return None
        import uuid as _uuid
        return _uuid.UUID(str(value))


class Article(Base):
    __tablename__ = "articles"

    id = Column(GUID(), primary_key=True, default=uuid.uuid4)
    title = Column(String(500), nullable=False)
    category = Column(String(100), nullable=False)
    tags = Column(JSONList, nullable=False, default=list)
    content = Column(Text, nullable=False)
    published_at = Column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))
    image_url = Column(String(500), nullable=True)


class UserInteraction(Base):
    __tablename__ = "user_interactions"

    id = Column(GUID(), primary_key=True, default=uuid.uuid4)
    user_id = Column(String(100), nullable=False, index=True)
    article_id = Column(GUID(), nullable=False, index=True)
    interacted_at = Column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))
