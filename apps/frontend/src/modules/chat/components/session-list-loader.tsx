import { getSessions } from "../services/session.service";
import { SessionList } from "./session-list";

export async function SessionListLoader() {
  const sessions = await getSessions();

  return <SessionList initialSessions={sessions} />;
}
