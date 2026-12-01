import { SparklesIcon } from "lucide-react";

export function AssistantAvatar() {
  return (
    <span
      aria-hidden="true"
      className="flex size-8 shrink-0 items-center justify-center rounded-full border bg-background text-foreground"
    >
      <SparklesIcon className="size-4" />
    </span>
  );
}
