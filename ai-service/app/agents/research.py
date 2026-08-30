from typing import Any

from app.agents.base import BaseAgent
from app.providers.factory import get_llm_provider


class ResearchAgent(BaseAgent):
    name = "research"

    def run(self, payload: dict[str, Any]) -> dict[str, Any]:
        topic = payload["topic"]
        
        summary = get_llm_provider().generate(
            f"Topic: {topic}\nCreate concise research notes for an educational video.",
            system_prompt="You are a careful research assistant. Avoid unsupported facts.",
        )
        
        return {
            "summary": summary,
            "key_points": [
                f"Define {topic} in plain language",
                "Show one memorable real-world application",
                "End with an actionable reflection",
            ],
        }
