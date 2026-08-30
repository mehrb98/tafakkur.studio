from __future__ import annotations

from openai import OpenAI

from app.config import Settings
from app.providers.mock import MockProvider


class OpenAIProvider:
    """OpenAI text provider with mock image and voice fallbacks."""

    name = "openai"

    def __init__(self, settings: Settings) -> None:
        if not settings.openai_api_key:
            raise ValueError("OPENAI_API_KEY is required for OpenAIProvider")
        self._client = OpenAI(api_key=settings.openai_api_key)
        self._model = settings.openai_model
        self._mock = MockProvider()

    def generate(self, prompt: str, *, system_prompt: str | None = None) -> str:
        messages = []
        if system_prompt:
            messages.append({"role": "system", "content": system_prompt})
        messages.append({"role": "user", "content": prompt})
        response = self._client.chat.completions.create(
            model=self._model, messages=messages, temperature=0.7
        )
        return response.choices[0].message.content or ""

    def generate_image(self, prompt: str, *, filename_hint: str) -> str:
        return self._mock.generate_image(prompt, filename_hint=filename_hint)

    def generate_voice(self, text: str, *, language: str, filename_hint: str) -> str:
        return self._mock.generate_voice(text, language=language, filename_hint=filename_hint)
