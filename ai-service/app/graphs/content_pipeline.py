from collections.abc import Callable
from typing import Any

from langgraph.graph import END, START, StateGraph

from app.agents.animation import AnimationAgent
from app.agents.character import CharacterAgent
from app.agents.image import ImageAgent
from app.agents.research import ResearchAgent
from app.agents.script import ScriptAgent
from app.agents.seo import SeoAgent
from app.agents.storyboard import StoryboardAgent
from app.agents.subtitle import SubtitleAgent
from app.agents.voice import VoiceAgent
from app.graphs.state import ContentPipelineState


def _node(agent: Any) -> Callable[[ContentPipelineState], dict[str, Any]]:
    def run(state: ContentPipelineState) -> dict[str, Any]:
        return {agent.name: agent.run(dict(state))}

    return run


def build_content_pipeline():
    graph = StateGraph(ContentPipelineState)
    
    steps = [
        ResearchAgent(),
        ScriptAgent(),
        StoryboardAgent(),
        CharacterAgent(),
        ImageAgent(),
        AnimationAgent(),
        VoiceAgent(),
        SubtitleAgent(),
        SeoAgent(),
    ]
    
    for agent in steps:
        graph.add_node(agent.name, _node(agent))

    graph.add_edge(START, steps[0].name)
    
    for current, following in zip(steps, steps[1:]):
        graph.add_edge(current.name, following.name)
        
    graph.add_edge(steps[-1].name, END)
    
    return graph.compile()


content_pipeline = build_content_pipeline()
