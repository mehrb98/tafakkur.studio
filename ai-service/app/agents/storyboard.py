from typing import Any

from app.agents.base import BaseAgent


class StoryboardAgent(BaseAgent):
    name = "storyboard"

    def run(self, payload: dict[str, Any]) -> dict[str, Any]:
        script = payload["script"]["paragraphs"][0]
        return {
            "scenes": [
                {"number": 1, "duration_seconds": 12, "visual": f"Question card about {payload['topic']}", "narration": script[:120]},
                {"number": 2, "duration_seconds": 20, "visual": "Minimal illustrative explainer", "narration": script[120:280]},
                {"number": 3, "duration_seconds": 13, "visual": "Practical takeaway card", "narration": script[280:]},
            ]
        }
