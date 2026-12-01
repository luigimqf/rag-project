import type { Metadata } from "next";
import { ChatView } from "@/modules/chat/components/chat-view";
import { NEW_CHAT_TITLE } from "@/modules/chat/constants/chat";

export const metadata: Metadata = {
  title: NEW_CHAT_TITLE,
};

export default function HomePage() {
  return <ChatView />;
}
