"use client";

import { NEW_CHAT_TITLE } from "../constants/chat";
import { useAutoScroll } from "../hooks/use-auto-scroll";
import { useChat } from "../hooks/use-chat";
import type { ChatSession, Message } from "../types/chat";
import { ChatComposer } from "./chat-composer";
import { ChatEmptyState } from "./chat-empty-state";
import { ChatError } from "./chat-error";
import { ChatHeader } from "./chat-header";
import { MessageItem } from "./message-item";
import { ThinkingIndicator } from "./thinking-indicator";

type ChatViewProps = {
  session?: ChatSession;
  initialMessages?: Message[];
};

export function ChatView({ session, initialMessages }: ChatViewProps) {
  const { messages, status, isLoading, send, retry } = useChat(initialMessages);
  const anchorRef = useAutoScroll<HTMLDivElement>(`${messages.length}:${status}`);
  const hasMessages = messages.length > 0;

  return (
    <div className="flex h-svh flex-col">
      <ChatHeader title={session?.title ?? NEW_CHAT_TITLE} />
      <div className="flex-1 overflow-y-auto">
        {hasMessages ? (
          <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 py-8">
            {messages.map((message) => (
              <MessageItem key={message.id} message={message} />
            ))}
            {isLoading && <ThinkingIndicator />}
            {status === "error" && <ChatError onRetry={retry} />}
            <div ref={anchorRef} />
          </div>
        ) : (
          <ChatEmptyState onSelectSuggestion={(question) => send({ question, filters: {} })} />
        )}
      </div>
      <div className="mx-auto w-full max-w-3xl px-4 pb-4">
        <ChatComposer onSubmit={send} isLoading={isLoading} />
        <p className="mt-2 text-center text-xs text-muted-foreground">
          As respostas são geradas a partir dos documentos indexados e podem conter imprecisões.
          Confira sempre as fontes.
        </p>
      </div>
    </div>
  );
}
