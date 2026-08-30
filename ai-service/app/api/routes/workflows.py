from threading import Lock
from typing import Any, Optional

import httpx
from fastapi import APIRouter, HTTPException

from app.clients.rails_client import RailsClient
from app.graphs.content_pipeline import content_pipeline
from app.schemas.workflow import WorkflowGenerateRequest, WorkflowResponse

router = APIRouter(prefix="/v1/workflows", tags=["workflows"])
_workflows: dict[str, dict[str, Any]] = {}
_workflows_lock = Lock()


@router.post("/generate", response_model=WorkflowResponse)
def generate_workflow(request: WorkflowGenerateRequest) -> WorkflowResponse:
    job_id = str(request.job_id)
    with _workflows_lock:
        _workflows[job_id] = {"job_id": job_id, "status": "processing"}
    initial_state = {
        "job_id": job_id,
        "organization_id": request.organization_id,
        "topic": request.topic,
        "style": request.style,
        "language": request.language,
    }
    result: dict[str, Any] = dict(content_pipeline.invoke(initial_state))
    public_result = _public_result(result)
    callback_payload = {
        "job_id": str(request.job_id),
        "organization_id": request.organization_id,
        "status": "completed",
        "result": public_result,
    }
    callback_error: Optional[str] = None
    try:
        RailsClient().post_callback(str(request.callback_url), callback_payload)
    except (ValueError, httpx.HTTPError) as exc:
        callback_error = str(exc)

    status = "completed" if callback_error is None else "completed_callback_failed"
    with _workflows_lock:
        _workflows[job_id] = {
            "job_id": job_id,
            "status": status,
            "result": public_result,
            **({"callback_error": callback_error} if callback_error else {}),
        }
    return WorkflowResponse(job_id=str(request.job_id), status="completed", result=public_result)


@router.get("/{job_id}")
def get_workflow(job_id: str) -> dict[str, Any]:
    with _workflows_lock:
        workflow = _workflows.get(job_id)
    if workflow is None:
        raise HTTPException(status_code=404, detail="Workflow not found in this service instance")
    return workflow


def _public_result(state: dict[str, Any]) -> dict[str, Any]:
    return {
        key: state[key]
        for key in ("research", "script", "storyboard", "character", "image", "animation", "voice", "subtitle", "seo")
        if key in state
    }
