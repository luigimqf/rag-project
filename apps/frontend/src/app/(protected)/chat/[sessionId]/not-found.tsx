import { MessageSquareOffIcon } from "lucide-react";
import Link from "next/link";
import { ROUTES } from "@/config/routes";
import { ChatHeader } from "@/modules/chat/components/chat-header";
import { NEW_CHAT_TITLE } from "@/modules/chat/constants/chat";
import { Button } from "@/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/ui/empty";

export default function ChatSessionNotFound() {
  return (
    <div className="flex h-svh flex-col">
      <ChatHeader title="Conversa não encontrada" />
      <Empty className="flex-1">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <MessageSquareOffIcon />
          </EmptyMedia>
          <EmptyTitle>Conversa não encontrada</EmptyTitle>
          <EmptyDescription>Ela pode ter sido excluída ou o link está incorreto.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button asChild>
            <Link href={ROUTES.home}>{NEW_CHAT_TITLE}</Link>
          </Button>
        </EmptyContent>
      </Empty>
    </div>
  );
}
