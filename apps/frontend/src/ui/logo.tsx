import { FileSearchIcon } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  showName?: boolean;
};

export function Logo({ className, showName = true }: LogoProps) {
  return (
    <span className={cn("flex items-center gap-2", className)}>
      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <FileSearchIcon className="size-4" />
      </span>
      {showName && <span className="truncate font-semibold tracking-tight">{siteConfig.name}</span>}
    </span>
  );
}
