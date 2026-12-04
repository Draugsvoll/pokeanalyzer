import type { GrokChatOptions } from "../services/xaiService.js";

export const NEWS_GENERATION_GROK_OPTIONS = {
  model: "grok-4.7",
  reasoningEffort: "high",
  useCodeInterpreter: false,
} satisfies Pick<
  GrokChatOptions,
  "model" | "reasoningEffort" | "useCodeInterpreter"
>;
