import "dotenv/config";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";

export const baseModel = new ChatGoogleGenerativeAI({
  model: process.env.GOOGLE_MODEL || "gemini-3.1-flash-lite",
  temperature: 0,
  maxRetries: 0,
});