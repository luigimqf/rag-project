import type { AskResponse, AssistantMessage, UserMessage } from "../types/chat";

export function createUserMessage(content: string): UserMessage {
  return {
    id: crypto.randomUUID(),
    role: "user",
    content,
    createdAt: new Date().toISOString(),
  };
}

export function createAssistantMessage(response: AskResponse): AssistantMessage {
  return {
    id: crypto.randomUUID(),
    role: "assistant",
    kind: response ? "answer" : "no_context",
    content: response?.answer ?? "",
    sources: response?.sources ?? [],
    createdAt: new Date().toISOString(),
  };
}
