import type { Metadata } from "next";
import { Suspense } from "react";
import { ChatSessionLoader } from "@/modules/chat/components/chat-session-loader";
import { ChatSkeleton } from "@/modules/chat/components/chat-skeleton";

export const metadata: Metadata = {
  title: "Conversa",
};

export default function ChatSessionPage({ params }: PageProps<"/chat/[sessionId]">) {
  return (
    <Suspense fallback={<ChatSkeleton />}>
      <ChatSessionLoader params={params} />
    </Suspense>
  );
}
