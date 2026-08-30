from __future__ import annotations

from typing import Protocol


class LLMProvider(Protocol):
    """Provider interface used by all text-generating agents."""

    name: str

    def generate(self, prompt: str, *, system_prompt: str | None = None) -> str: ...


class ImageProvider(Protocol):
    def generate_image(self, prompt: str, *, filename_hint: str) -> str: ...


class VoiceProvider(Protocol):
    def generate_voice(self, text: str, *, language: str, filename_hint: str) -> str: ...
