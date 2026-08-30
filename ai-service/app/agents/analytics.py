from typing import Any

from app.agents.base import BaseAgent


class AnalyticsAgent(BaseAgent):
    name = "analytics"

    def run(self, payload: dict[str, Any]) -> dict[str, Any]:
        return {
            "audience_fit": "general learners",
            "suggested_metrics": ["completion_rate", "average_watch_time", "shares"],
        }
