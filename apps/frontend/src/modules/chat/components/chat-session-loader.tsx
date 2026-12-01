import { notFound } from "next/navigation";
import { getSessionById, getSessionMessages } from "../services/session.service";
import { ChatView } from "./chat-view";

type ChatSessionLoaderProps = {
  params: Promise<{ sessionId: string }>;
};

export async function ChatSessionLoader({ params }: ChatSessionLoaderProps) {
  const { sessionId } = await params;
  const session = await getSessionById(sessionId);

  if (!session) {
    notFound();
  }

  const messages = await getSessionMessages(session);

  return <ChatView key={session.id} session={session} initialMessages={messages} />;
}
