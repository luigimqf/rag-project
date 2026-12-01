import type { GroupedChatSession, SessionGroupKey } from "../types/chat";

const DAY_IN_MS = 24 * 60 * 60 * 1000;

const SESSION_GROUP_ORDER: readonly SessionGroupKey[] = [
  "today",
  "yesterday",
  "last7Days",
  "last30Days",
  "older",
];

export const SESSION_GROUP_LABELS: Record<SessionGroupKey, string> = {
  today: "Hoje",
  yesterday: "Ontem",
  last7Days: "Últimos 7 dias",
  last30Days: "Últimos 30 dias",
  older: "Mais antigas",
};

const startOfDay = (date: Date) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();

export function getSessionGroup(updatedAt: string, now: Date): SessionGroupKey {
  const daysAgo = Math.floor((startOfDay(now) - startOfDay(new Date(updatedAt))) / DAY_IN_MS);

  if (daysAgo <= 0) return "today";
  if (daysAgo === 1) return "yesterday";
  if (daysAgo <= 7) return "last7Days";
  if (daysAgo <= 30) return "last30Days";
  return "older";
}

export function groupSessions(sessions: readonly GroupedChatSession[]) {
  return SESSION_GROUP_ORDER.map((key) => ({
    key,
    label: SESSION_GROUP_LABELS[key],
    sessions: sessions.filter((session) => session.group === key),
  })).filter((group) => group.sessions.length > 0);
}
