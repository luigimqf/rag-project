"use client";

import { useCallback, useRef, useState } from "react";
import type { AskInput } from "../schemas/chat.schema";
import { ask } from "../services/chat.service";
import type { ChatStatus, Message } from "../types/chat";
import { createAssistantMessage, createUserMessage } from "../utils/create-message";
import { toAskRequest } from "../utils/filters";

export function useChat(initialMessages: Message[] = []) {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [status, setStatus] = useState<ChatStatus>("idle");
  const lastInputRef = useRef<AskInput | null>(null);

  const requestAnswer = useCallback(async (input: AskInput) => {
    lastInputRef.current = input;
    setStatus("loading");

    try {
      const response = await ask(toAskRequest(input));
      setMessages((current) => [...current, createAssistantMessage(response)]);
      setStatus("idle");
    } catch {
      setStatus("error");
    }
  }, []);

  const send = useCallback(
    (input: AskInput) => {
      setMessages((current) => [...current, createUserMessage(input.question)]);
      return requestAnswer(input);
    },
    [requestAnswer],
  );

  const retry = useCallback(() => {
    if (lastInputRef.current) {
      return requestAnswer(lastInputRef.current);
    }
  }, [requestAnswer]);

  return {
    messages,
    status,
    isLoading: status === "loading",
    send,
    retry,
  };
}
