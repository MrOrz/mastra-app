import { Agent } from "@mastra/core/agent";

export const contentAgent = new Agent({
  name: "Content Analyst Agent",
  id: "content-agent",
  instructions: `
    You are a professional content analyst. Your role is:
    1. Analyze content for clarity and engagement
    2. Identify the main themes and topics
    3. Provide a quality score from 1-10
    4. Suggest specific improvements

    Always provide constructive, actionable feedback.
  `,
  model: "google/gemini-2.5-flash-lite",
});
