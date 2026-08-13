import { START, StateGraph, MemorySaver } from "@langchain/langgraph";
import { researchAgent } from "../agents/research-agent.js";
import type { BaseMessage } from "@langchain/core/messages";
import { ToolNode } from "@langchain/langgraph/prebuilt";
import { tools } from "../tools/index.js";
import { researchRouter } from "./router.js";

const memorySaver = new MemorySaver();

export interface ResearchState {
  query: string;
  answer: string;
  messages: BaseMessage[];
}

const toolNode = new ToolNode(tools);

const graph = new StateGraph<ResearchState>({
  channels: {
    query: {
      value: (x, y) => y ?? x,
    },
    answer: {
      value: (x, y) => y ?? x,
    },
    messages: {
      value: (x = [], y = []) => [...x, ...y],
    },
  },
})
  .addNode("research", researchAgent)
  .addNode("tools", toolNode)
  .addEdge(START, "research")
  .addConditionalEdges("research", researchRouter)
  .addEdge("tools", "research");

export const researchGraph = graph.compile({
  checkpointer: memorySaver,
});
