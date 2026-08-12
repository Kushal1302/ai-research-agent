import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import type { ResearchState } from "../graph/workflow.js";
import { baseModel } from "../models/gemini-model.js";

export const researchAgent = async (
  state: ResearchState,
): Promise<Partial<ResearchState>> => {
  console.log("Calling research agent...", state.query);

  const humanMessage = new HumanMessage(`
QUESTION:
${state.query}
`);

  const response = await baseModel.invoke([
    new SystemMessage("You are a helpful research assistant."),
    ...(state.messages || []),
    humanMessage,
  ]);
  return {
    query: state.query,
    answer: response.content.toString(),
    messages: [humanMessage, response],
  };
};
