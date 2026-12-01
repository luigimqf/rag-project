import { FileTextIcon } from "lucide-react";
import { Badge } from "@/ui/badge";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/ui/tooltip";
import type { Source } from "../types/chat";
import { formatSourceLabel } from "../utils/format-source";

type MessageSourcesProps = {
  sources: Source[];
};

export function MessageSources({ sources }: MessageSourcesProps) {
  return (
    <section aria-label="Fontes consultadas" className="flex flex-col gap-2">
      <h3 className="text-xs font-medium text-muted-foreground">Fontes</h3>
      <ul className="flex flex-wrap gap-2">
        {sources.map((source) => (
          <li key={source.chunkId}>
            <Tooltip>
              <TooltipTrigger asChild>
                <Badge asChild variant="outline" className="h-7 gap-1.5 px-2.5 font-normal">
                  <button type="button">
                    <span className="font-mono text-muted-foreground">[{source.n}]</span>
                    <FileTextIcon />
                    {formatSourceLabel(source)}
                  </button>
                </Badge>
              </TooltipTrigger>
              <TooltipContent>
                {source.fileName} · página {source.page}
              </TooltipContent>
            </Tooltip>
          </li>
        ))}
      </ul>
    </section>
  );
}
