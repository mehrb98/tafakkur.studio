from datetime import datetime, timezone
from typing import Any

from app.agents.base import BaseAgent


class StorageAgent(BaseAgent):
    """Suggest cleanup priorities only; Rails remains the storage authority."""

    name = "storage"

    def run(self, payload: dict[str, Any]) -> dict[str, Any]:
        now = datetime.now(timezone.utc)
        suggestions = []
        
        for file in payload["files"]:
            age_days = max(0, (now - file.created_at).days)
            score = min(100, round(age_days * 0.7 + file.size_bytes / 10_000_000 * 25))
            
            reason = (
                f"{age_days} days old and {file.size_bytes / 1_000_000:.1f} MB; "
                "review before deletion."
            )
            
            suggestions.append(
                {
                    "file_id": file.id,
                    "suggested_filename": file.filename,
                    "cleanup_score": score,
                    "reason": reason,
                }
            )
            
        return {"suggestions": sorted(suggestions, key=lambda item: item["cleanup_score"], reverse=True)}
