from typing import Any, Protocol


class Agent(Protocol):
    name: str

    def run(self, payload: dict[str, Any]) -> dict[str, Any]: ...


class BaseAgent:
    name = "base"

    def run(self, payload: dict[str, Any]) -> dict[str, Any]:
        raise NotImplementedError
