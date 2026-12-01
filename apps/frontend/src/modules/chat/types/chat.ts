export type ChatFilters = {
  company?: string;
  docType?: string;
  fiscalYear?: string;
  fiscalPeriod?: string;
};

export type ChatFilterKey = keyof ChatFilters;

export type FilterOption = {
  value: string;
  label: string;
};

export type Source = {
  n: number;
  chunkId: number;
  fileName: string;
  page: number;
};

export type UserMessage = {
  id: string;
  role: "user";
  content: string;
  createdAt: string;
};

export type AssistantMessage = {
  id: string;
  role: "assistant";
  kind: "answer" | "no_context";
  content: string;
  sources: Source[];
  createdAt: string;
};

export type Message = UserMessage | AssistantMessage;

export type ChatStatus = "idle" | "loading" | "error";

export type ChatSession = {
  id: string;
  title: string;
  updatedAt: string;
};

export type SessionGroupKey = "today" | "yesterday" | "last7Days" | "last30Days" | "older";

export type GroupedChatSession = ChatSession & {
  group: SessionGroupKey;
};

export type AskRequest = {
  question: string;
  filters?: {
    company?: string;
    docType?: string;
    fiscalYear?: number;
    fiscalPeriod?: string;
  };
};

export type AskResponse = {
  answer: string;
  sources: Source[];
} | null;
