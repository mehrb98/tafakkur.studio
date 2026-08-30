from typing import Any

from app.agents.base import BaseAgent
from app.providers.factory import get_image_provider


class ImageAgent(BaseAgent):
    name = "image"

    def run(self, payload: dict[str, Any]) -> dict[str, Any]:
        provider = get_image_provider()
        assets = [
            provider.generate_image(
                f"{scene['visual']}; {payload['character']['visual_style']}",
                filename_hint=f"{payload['job_id']}-scene-{scene['number']}",
            )
            for scene in payload["storyboard"]["scenes"]
        ]
        return {"assets": assets}
