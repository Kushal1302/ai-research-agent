import { START, StateGraph, MemorySaver } from "@langchain/langgraph";
import { researchAgent } from "../agents/research-agent.js";
import type { BaseMessage } from "@langchain/core/messages";

const memorySaver = new MemorySaver();

export interface ResearchState {
  query: string;
  answer: string;
  messages: BaseMessage[];
}

const graph = new StateGraph<ResearchState>({
  channels: {
    query: {
      value: (x, y) => y ?? x,
    },
    answer: {
      value: (x, y) => y ?? x,
    },
    messages: {
      value: (x, y) => y ?? x,
    },
  },
})
  .addNode("research", researchAgent)

  .addEdge(START, "research");

export const researchGraph = graph.compile({
  checkpointer: memorySaver,
});
