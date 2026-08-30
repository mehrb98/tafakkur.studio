from typing import Any

from app.agents.base import BaseAgent


class AnimationAgent(BaseAgent):
    name = "animation"

    def run(self, payload: dict[str, Any]) -> dict[str, Any]:
        return {
            "asset_url": f"https://mock-assets.tafakkur.local/video/{payload['job_id']}-animation.mp4",
            "source_images": payload["image"]["assets"],
            "suggested_filename": f"{payload['job_id']}-animation.mp4",
        }
