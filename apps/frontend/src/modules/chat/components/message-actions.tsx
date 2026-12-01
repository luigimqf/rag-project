"use client";

import { CheckIcon, CopyIcon, ThumbsDownIcon, ThumbsUpIcon } from "lucide-react";
import { type ReactNode, useState } from "react";
import { toast } from "sonner";
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard";
import { cn } from "@/lib/utils";
import { Button } from "@/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/ui/tooltip";

type Feedback = "positive" | "negative";

type MessageActionsProps = {
  content: string;
};

export function MessageActions({ content }: MessageActionsProps) {
  const { isCopied, copy } = useCopyToClipboard();
  const [feedback, setFeedback] = useState<Feedback | null>(null);

  const handleCopy = async () => {
    const copied = await copy(content);

    if (!copied) {
      toast.error("Não foi possível copiar a resposta.");
    }
  };

  const toggleFeedback = (value: Feedback) =>
    setFeedback((current) => (current === value ? null : value));

  return (
    <div className="-ml-2 flex items-center gap-0.5">
      <ActionButton label={isCopied ? "Copiado" : "Copiar resposta"} onClick={handleCopy}>
        {isCopied ? <CheckIcon /> : <CopyIcon />}
      </ActionButton>
      <ActionButton
        label="Resposta útil"
        isPressed={feedback === "positive"}
        onClick={() => toggleFeedback("positive")}
      >
        <ThumbsUpIcon />
      </ActionButton>
      <ActionButton
        label="Resposta não útil"
        isPressed={feedback === "negative"}
        onClick={() => toggleFeedback("negative")}
      >
        <ThumbsDownIcon />
      </ActionButton>
    </div>
  );
}

type ActionButtonProps = {
  label: string;
  isPressed?: boolean;
  onClick: () => void;
  children: ReactNode;
};

function ActionButton({ label, isPressed, onClick, children }: ActionButtonProps) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label={label}
          aria-pressed={isPressed}
          className={cn("text-muted-foreground", isPressed && "text-foreground")}
          onClick={onClick}
        >
          {children}
        </Button>
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  );
}
