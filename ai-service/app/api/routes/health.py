from fastapi import APIRouter

from app.providers.factory import get_llm_provider

router = APIRouter(tags=["health"])


@router.get("/health")
def health() -> dict[str, object]:
    return {
        "status": "ok",
        "service": "ai-service",
        "providers": {"llm": get_llm_provider().name},
    }
