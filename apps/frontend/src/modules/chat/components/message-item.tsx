import { SearchXIcon } from "lucide-react";
import type { AssistantMessage, Message, UserMessage } from "../types/chat";
import { AssistantAvatar } from "./assistant-avatar";
import { MessageActions } from "./message-actions";
import { MessageSources } from "./message-sources";

type MessageItemProps = {
  message: Message;
};

export function MessageItem({ message }: MessageItemProps) {
  return message.role === "user" ? (
    <UserMessageItem message={message} />
  ) : (
    <AssistantMessageItem message={message} />
  );
}

function UserMessageItem({ message }: { message: UserMessage }) {
  return (
    <article aria-label="Sua pergunta" className="flex justify-end">
      <p className="max-w-[85%] rounded-2xl rounded-br-md bg-muted px-4 py-2.5 whitespace-pre-wrap">
        {message.content}
      </p>
    </article>
  );
}

function AssistantMessageItem({ message }: { message: AssistantMessage }) {
  return (
    <article aria-label="Resposta do assistente" className="flex gap-3">
      <AssistantAvatar />
      <div className="flex min-w-0 flex-1 flex-col gap-4 pt-1">
        {message.kind === "answer" ? (
          <p className="leading-7 whitespace-pre-wrap">{message.content}</p>
        ) : (
          <NoContextNotice />
        )}
        {message.sources.length > 0 && <MessageSources sources={message.sources} />}
        {message.kind === "answer" && <MessageActions content={message.content} />}
      </div>
    </article>
  );
}

function NoContextNotice() {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-dashed p-4 text-sm text-muted-foreground">
      <SearchXIcon className="mt-0.5 size-4 shrink-0" />
      <p>
        Não encontrei trechos relevantes nos documentos indexados para responder a essa pergunta.
        Tente reformular ou ajustar os filtros.
      </p>
    </div>
  );
}
