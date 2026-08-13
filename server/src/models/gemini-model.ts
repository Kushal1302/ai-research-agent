import "dotenv/config";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { tools } from "../tools/index.js";

export const baseModel = new ChatGoogleGenerativeAI({
  model: process.env.GOOGLE_MODEL || "gemini-3.1-flash-lite",
  temperature: 0,
  maxRetries: 0,
});

export const webSearchModel = baseModel.bindTools(tools);
