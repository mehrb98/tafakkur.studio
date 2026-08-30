from functools import lru_cache
from typing import cast

from app.config import get_settings
from app.providers.base import ImageProvider, LLMProvider, VoiceProvider
from app.providers.mock import MockProvider


@lru_cache
def get_llm_provider() -> LLMProvider:
    settings = get_settings()
    if settings.openai_api_key:
        from app.providers.openai_provider import OpenAIProvider

        return OpenAIProvider(settings)
    return MockProvider()


def get_image_provider() -> ImageProvider:
    return cast(ImageProvider, get_llm_provider())


def get_voice_provider() -> VoiceProvider:
    return cast(VoiceProvider, get_llm_provider())
