from __future__ import annotations

from typing import Any, Optional, Union
from uuid import UUID

from pydantic import AnyHttpUrl, BaseModel, ConfigDict, Field


class WorkflowGenerateRequest(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    job_id: str = Field(min_length=1, max_length=64)
    organization_id: int = Field(gt=0)
    topic: str = Field(min_length=3, max_length=500)
    style: str = Field(default="educational", min_length=2, max_length=100)
    language: str = Field(default="en", min_length=2, max_length=12)
    callback_url: AnyHttpUrl


class WorkflowResponse(BaseModel):
    job_id: str
    status: str
    result: Optional[dict[str, Any]] = None
