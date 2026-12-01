"use client";

import { SlidersHorizontalIcon, XIcon } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/ui/dropdown-menu";
import { InputGroupButton } from "@/ui/input-group";
import { CHAT_FILTERS } from "../constants/filters";
import type { ChatFilterKey, ChatFilters } from "../types/chat";
import { getActiveFilters, getFilterOptionLabel } from "../utils/filters";

const ALL_OPTION = "all";

type ChatFilterMenuProps = {
  filters: ChatFilters;
  onChange: (filters: ChatFilters) => void;
  disabled?: boolean;
};

export function ChatFilterMenu({ filters, onChange, disabled = false }: ChatFilterMenuProps) {
  const activeCount = getActiveFilters(filters).length;

  const updateFilter = (key: ChatFilterKey, value: string) =>
    onChange({ ...filters, [key]: value === ALL_OPTION ? undefined : value });

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <InputGroupButton size="sm" className="rounded-full" disabled={disabled}>
          <SlidersHorizontalIcon />
          Filtros
          {activeCount > 0 && (
            <span className="flex size-4 items-center justify-center rounded-full bg-primary text-[0.625rem] text-primary-foreground tabular-nums">
              {activeCount}
            </span>
          )}
        </InputGroupButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent side="top" align="start" className="w-64">
        <DropdownMenuLabel>Filtrar documentos</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {CHAT_FILTERS.map(({ key, label, icon: Icon, options }) => {
          const value = filters[key];

          return (
            <DropdownMenuSub key={key}>
              <DropdownMenuSubTrigger>
                <Icon />
                <span className="flex-1">{label}</span>
                <span className="truncate text-xs text-muted-foreground">
                  {value ? getFilterOptionLabel(key, value) : "Todos"}
                </span>
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuRadioGroup
                  value={value ?? ALL_OPTION}
                  onValueChange={(next) => updateFilter(key, next)}
                >
                  <DropdownMenuRadioItem value={ALL_OPTION}>Todos</DropdownMenuRadioItem>
                  <DropdownMenuSeparator />
                  {options.map((option) => (
                    <DropdownMenuRadioItem key={option.value} value={option.value}>
                      {option.label}
                    </DropdownMenuRadioItem>
                  ))}
                </DropdownMenuRadioGroup>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          );
        })}
        {activeCount > 0 && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={() => onChange({})}>
              <XIcon />
              Limpar filtros
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
