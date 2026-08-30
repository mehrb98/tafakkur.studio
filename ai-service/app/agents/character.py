from typing import Any

from app.agents.base import BaseAgent


class CharacterAgent(BaseAgent):
    name = "character"

    def run(self, payload: dict[str, Any]) -> dict[str, Any]:
        return {
            "name": "Tafakkur Guide",
            "description": f"A warm, approachable guide suited to {payload['style']} content.",
            "visual_style": "clean editorial illustration",
        }
