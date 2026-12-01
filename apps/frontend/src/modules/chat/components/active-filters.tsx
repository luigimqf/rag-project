import { XIcon } from "lucide-react";
import { Badge } from "@/ui/badge";
import { InputGroupAddon } from "@/ui/input-group";
import type { ChatFilters } from "../types/chat";
import { getActiveFilters } from "../utils/filters";

type ActiveFiltersProps = {
  filters: ChatFilters;
  onChange: (filters: ChatFilters) => void;
};

export function ActiveFilters({ filters, onChange }: ActiveFiltersProps) {
  const activeFilters = getActiveFilters(filters);

  if (activeFilters.length === 0) {
    return null;
  }

  return (
    <InputGroupAddon align="block-start" className="flex-wrap gap-1.5 px-3 pt-3">
      {activeFilters.map(({ key, label, valueLabel }) => (
        <Badge key={key} variant="secondary" className="h-6 gap-1 pr-1 font-normal">
          <span className="text-muted-foreground">{label}:</span>
          {valueLabel}
          <button
            type="button"
            aria-label={`Remover filtro ${label}`}
            className="rounded-full p-0.5 transition-colors hover:bg-foreground/10"
            onClick={() => onChange({ ...filters, [key]: undefined })}
          >
            <XIcon className="size-3" />
          </button>
        </Badge>
      ))}
    </InputGroupAddon>
  );
}
