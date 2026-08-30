from typing import Any

from app.agents.base import BaseAgent


class SeoAgent(BaseAgent):
    name = "seo"

    def run(self, payload: dict[str, Any]) -> dict[str, Any]:
        topic = payload["topic"]
        return {
            "title": payload["script"]["title"],
            "description": f"An accessible {payload['style']} video explaining {topic}.",
            "keywords": [topic.lower(), payload["style"], "learning", "explainer"],
            "hashtags": ["#TafakkurStudio", "#Learning", "#Explainer"],
        }
