import { connection } from "next/server";
import { buildMockMessages, buildMockSessions } from "../mocks/chat.mock";
import type { ChatSession, GroupedChatSession, Message } from "../types/chat";
import { getSessionGroup } from "../utils/session-groups";

async function listSessions(): Promise<ChatSession[]> {
  await connection();

  return buildMockSessions(new Date());
}

export async function getSessions(): Promise<GroupedChatSession[]> {
  const sessions = await listSessions();
  const now = new Date();

  return sessions.map((session) => ({
    ...session,
    group: getSessionGroup(session.updatedAt, now),
  }));
}

export async function getSessionById(sessionId: string): Promise<ChatSession | null> {
  const sessions = await listSessions();

  return sessions.find((session) => session.id === sessionId) ?? null;
}

export async function getSessionMessages(session: ChatSession): Promise<Message[]> {
  return buildMockMessages(session);
}
