from typing import Any

from app.agents.base import BaseAgent


class SubtitleAgent(BaseAgent):
    name = "subtitle"

    def run(self, payload: dict[str, Any]) -> dict[str, Any]:
        captions = [
            {"start": 0, "end": 15, "text": payload["script"]["paragraphs"][0][:110]},
            {"start": 15, "end": 45, "text": payload["script"]["paragraphs"][0][110:]},
        ]
        
        return {
            "language": payload["language"],
            "captions": captions,
            "asset_url": f"https://mock-assets.tafakkur.local/subtitles/{payload['job_id']}.vtt",
        }
