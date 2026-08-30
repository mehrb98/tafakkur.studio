from typing import Any

from fastapi import APIRouter, HTTPException

from app.agents.storage import StorageAgent
from app.schemas.agents import StorageRunRequest

router = APIRouter(prefix="/v1/agents", tags=["agents"])


@router.post("/{name}/run")
def run_agent(name: str, request: StorageRunRequest) -> dict[str, Any]:
    if name != "storage":
        raise HTTPException(
            status_code=404,
            detail="Only the storage agent is exposed for standalone execution.",
        )
    return StorageAgent().run({"files": request.files})
