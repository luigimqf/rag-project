import { MOCK_ANSWER } from "../mocks/chat.mock";
import type { AskRequest, AskResponse } from "../types/chat";

const MOCK_LATENCY_IN_MS = 1500;

export async function ask(_request: AskRequest): Promise<AskResponse> {
  await new Promise((resolve) => setTimeout(resolve, MOCK_LATENCY_IN_MS));

  return MOCK_ANSWER;
}
