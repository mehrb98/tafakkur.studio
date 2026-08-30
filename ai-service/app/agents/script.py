from typing import Any

from app.agents.base import BaseAgent
from app.providers.factory import get_llm_provider


class ScriptAgent(BaseAgent):
    name = "script"

    def run(self, payload: dict[str, Any]) -> dict[str, Any]:
        text = get_llm_provider().generate(
            f"Topic: {payload['topic']}\nStyle: {payload['style']}\n"
            f"Research: {payload['research']['summary']}\nWrite a short video script.",
            system_prompt="You write engaging, clear educational video scripts.",
        )
        return {
            "title": f"Understanding {payload['topic']}",
            "language": payload["language"],
            "paragraphs": [text],
            "estimated_duration_seconds": 45,
        }
