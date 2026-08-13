import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import type { ResearchState } from "../graph/workflow.js";
import { webSearchModel } from "../models/gemini-model.js";

export const researchAgent = async (
  state: ResearchState,
): Promise<Partial<ResearchState>> => {
  console.log("Calling research agent...", state.query);

  const humanMessage = new HumanMessage(`
QUESTION:
${state.query}
`);

  const response = await webSearchModel.invoke([
    new SystemMessage(`You are a research agent.

You have access to a web search tool.

Use web_search when:
- The user asks for current information.
- The information may have changed recently.
- You need to verify factual information.
- The question requires external research.

After receiving search results, analyze them and provide
a clear and accurate answer.

Do not use web search when you can answer confidently
without external information.`),
    ...(state.messages || []),
    humanMessage,
  ]);
  return {
    query: state.query,
    answer: response.content.toString(),
    messages: [humanMessage, response],
  };
};
