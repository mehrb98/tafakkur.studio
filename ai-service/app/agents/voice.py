from typing import Any

from app.agents.base import BaseAgent
from app.providers.factory import get_voice_provider


class VoiceAgent(BaseAgent):
    name = "voice"

    def run(self, payload: dict[str, Any]) -> dict[str, Any]:
        text = " ".join(payload["script"]["paragraphs"])
        return {
            "asset_url": get_voice_provider().generate_voice(
                text, language=payload["language"], filename_hint=f"{payload['job_id']}-voice"
            ),
            "suggested_filename": f"{payload['job_id']}-voice.mp3",
        }
