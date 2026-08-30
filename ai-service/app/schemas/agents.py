from datetime import datetime

from pydantic import BaseModel, Field


class StorageFileMetadata(BaseModel):
    id: str
    filename: str = Field(min_length=1)
    size_bytes: int = Field(ge=0)
    created_at: datetime


class StorageRunRequest(BaseModel):
    files: list[StorageFileMetadata] = Field(default_factory=list, max_length=1000)
