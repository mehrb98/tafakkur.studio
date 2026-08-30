from typing import Any
from urllib.parse import urlparse

import httpx

from app.config import get_settings


class RailsClient:
    """Authenticated client for Rails-owned job status and callback endpoints."""

    def __init__(self) -> None:
        self._settings = get_settings()

    def post_callback(self, callback_url: str, payload: dict[str, Any]) -> None:
        self._validate_callback_url(callback_url)
        self._post(callback_url, payload)

    def update_status(self, job_id: str, status: str) -> None:
        url = f"{self._settings.rails_api_url.rstrip('/')}/api/v1/ai/jobs/{job_id}/status"
        self._post(url, {"job_id": job_id, "status": status})

    def _post(self, url: str, payload: dict[str, Any]) -> None:
        with httpx.Client(timeout=10.0) as client:
            response = client.post(
                url,
                json=payload,
                headers={"X-AI-Service-Token": self._settings.ai_service_internal_token},
            )
            
            response.raise_for_status()

    def _validate_callback_url(self, callback_url: str) -> None:
        callback = urlparse(callback_url)
        rails = urlparse(self._settings.rails_api_url)
        
        if callback.scheme not in {"http", "https"} or callback.netloc != rails.netloc:
            raise ValueError("callback_url must target the configured Rails API")
