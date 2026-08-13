import { tool } from "@langchain/core/tools";
import z from "zod";
import { tavily } from "@tavily/core";

const client = tavily({
  apiKey: process.env.TAVILY_API_KEY!,
});

export const webSearchTool = tool(
  async ({ query }) => {
    console.log("🔎 Searching web for:", query);

    const response = await client.search(query, {
      searchDepth: "advanced",
      maxResults: 5,
    });
    // result from tavily
    return JSON.stringify(
      response.results.map((result) => ({
        title: result.title,
        url: result.url,
        content: result.content,
      })),
    );
  },
  {
    name: "web-search",
    description:
      "Search the web for current, factual, or up-to-date information. Use this tool when external information is required.",
    schema: z.object({
      query: z.string().describe("The search query to use for web search"),
    }),
  },
);
