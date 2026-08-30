from typing import Any, TypedDict


class ContentPipelineState(TypedDict, total=False):
    job_id: str
    organization_id: int
    topic: str
    style: str
    language: str
    research: dict[str, Any]
    script: dict[str, Any]
    storyboard: dict[str, Any]
    character: dict[str, Any]
    image: dict[str, Any]
    animation: dict[str, Any]
    voice: dict[str, Any]
    subtitle: dict[str, Any]
    seo: dict[str, Any]
