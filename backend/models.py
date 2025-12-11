# models.py
from sqlmodel import SQLModel, Field
from datetime import datetime

class Document(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    filename: str
    filepath: str
    filesize: int
    created_at: datetime = Field(default_factory=datetime.utcnow)
