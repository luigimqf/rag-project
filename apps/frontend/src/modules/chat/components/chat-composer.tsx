"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpIcon } from "lucide-react";
import type { KeyboardEvent } from "react";
import { useForm, useWatch } from "react-hook-form";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
  InputGroupTextarea,
} from "@/ui/input-group";
import { Spinner } from "@/ui/spinner";
import { QUESTION_COUNTER_THRESHOLD, QUESTION_MAX_LENGTH } from "../constants/chat";
import { type AskInput, askSchema } from "../schemas/chat.schema";
import type { ChatFilters } from "../types/chat";
import { ActiveFilters } from "./active-filters";
import { ChatFilterMenu } from "./chat-filter-menu";

type ChatComposerProps = {
  onSubmit: (input: AskInput) => void;
  isLoading: boolean;
};

export function ChatComposer({ onSubmit, isLoading }: ChatComposerProps) {
  const {
    register,
    handleSubmit,
    control,
    setValue,
    reset,
    formState: { errors },
  } = useForm<AskInput>({
    resolver: zodResolver(askSchema),
    defaultValues: { question: "", filters: {} },
  });

  const question = useWatch({ control, name: "question" });
  const filters = useWatch({ control, name: "filters" });
  const canSubmit = !isLoading && question.trim().length > 0;
  const showCounter = question.length >= QUESTION_COUNTER_THRESHOLD;

  const submit = handleSubmit((values) => {
    if (isLoading) return;

    onSubmit(values);
    reset({ question: "", filters: values.filters });
  });

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return;

    event.preventDefault();
    submit();
  };

  const updateFilters = (next: ChatFilters) => setValue("filters", next, { shouldDirty: true });

  return (
    <form noValidate onSubmit={submit} className="flex flex-col gap-1.5">
      <InputGroup className="rounded-2xl bg-background shadow-xs dark:bg-input/30">
        <ActiveFilters filters={filters} onChange={updateFilters} />
        <InputGroupTextarea
          {...register("question")}
          rows={1}
          autoFocus
          aria-label="Pergunta"
          aria-invalid={Boolean(errors.question)}
          aria-describedby={errors.question ? "question-error" : undefined}
          placeholder="Pergunte sobre resultados, guidance, endividamento..."
          className="max-h-48 min-h-12 px-4 pt-3"
          onKeyDown={handleKeyDown}
        />
        <InputGroupAddon align="block-end" className="gap-1 px-2">
          <ChatFilterMenu filters={filters} onChange={updateFilters} disabled={isLoading} />
          <div className="ml-auto flex items-center gap-2">
            {showCounter && (
              <InputGroupText className="text-xs tabular-nums">
                {question.length}/{QUESTION_MAX_LENGTH}
              </InputGroupText>
            )}
            <InputGroupButton
              type="submit"
              variant="default"
              size="icon-sm"
              className="rounded-full"
              disabled={!canSubmit}
              aria-label="Enviar pergunta"
            >
              {isLoading ? <Spinner /> : <ArrowUpIcon />}
            </InputGroupButton>
          </div>
        </InputGroupAddon>
      </InputGroup>
      {errors.question && (
        <p id="question-error" role="alert" className="px-3 text-xs text-destructive">
          {errors.question.message}
        </p>
      )}
    </form>
  );
}
