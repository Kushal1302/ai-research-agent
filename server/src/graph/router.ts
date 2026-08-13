import { END } from "@langchain/langgraph";
import type { ResearchState } from "../graph/workflow.js";
function hasToolCall(state: ResearchState) {
  const lastMessage = state.messages?.[state.messages.length - 1] as any;

  return Boolean(lastMessage?.tool_calls?.length);
}

export const researchRouter = (state: ResearchState) => {
  if (hasToolCall(state)) {
    return "tools";
  }
  return END;
};
