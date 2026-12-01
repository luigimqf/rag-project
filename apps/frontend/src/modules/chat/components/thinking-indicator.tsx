import { cn } from "@/lib/utils";
import { AssistantAvatar } from "./assistant-avatar";

const DOT_DELAYS = ["[animation-delay:-0.3s]", "[animation-delay:-0.15s]", ""] as const;

export function ThinkingIndicator() {
  return (
    <div role="status" aria-live="polite" className="flex gap-3">
      <AssistantAvatar />
      <div className="flex items-center gap-2 pt-1 text-sm text-muted-foreground">
        <span>Consultando documentos</span>
        <span aria-hidden="true" className="flex gap-1">
          {DOT_DELAYS.map((delay) => (
            <span
              key={delay || "last"}
              className={cn("size-1.5 animate-bounce rounded-full bg-current", delay)}
            />
          ))}
        </span>
      </div>
    </div>
  );
}
