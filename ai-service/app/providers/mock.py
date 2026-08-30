from __future__ import annotations

import re
from hashlib import sha256


class MockProvider:
    """Deterministic offline provider for demos, tests, and missing credentials."""

    name = "mock"

    def generate(self, prompt: str, *, system_prompt: str | None = None) -> str:
        topic = self._topic_from(prompt)
        return (
            f"{topic} opens with a relatable question that invites the audience to "
            "think differently. The lesson then explains the core idea using one "
            "clear example and a practical takeaway. It closes by encouraging "
            "viewers to apply the insight in their next decision."
        )

    def generate_image(self, prompt: str, *, filename_hint: str) -> str:
        return self._asset_url("images", filename_hint, prompt, "png")

    def generate_voice(self, text: str, *, language: str, filename_hint: str) -> str:
        return self._asset_url("audio", filename_hint, f"{language}:{text}", "mp3")

    @staticmethod
    def _topic_from(prompt: str) -> str:
        match = re.search(r"(?:topic|about):\s*([^\n.]+)", prompt, re.IGNORECASE)
        return match.group(1).strip() if match else "This topic"

    @staticmethod
    def _asset_url(kind: str, filename_hint: str, source: str, extension: str) -> str:
        safe_name = re.sub(r"[^a-z0-9]+", "-", filename_hint.lower()).strip("-")
        digest = sha256(source.encode()).hexdigest()[:10]
        
        return f"https://mock-assets.tafakkur.local/{kind}/{safe_name}-{digest}.{extension}"
